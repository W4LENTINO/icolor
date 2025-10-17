import { createClient } from "@/lib/supabase/client"
import bcrypt from "bcryptjs"

export interface Visit {
  id?: string
  visited_at: string
  user_agent?: string
}

export interface Admin {
  id?: string
  email: string
  password_hash?: string
}

// Track a visit using Supabase
export async function trackVisit() {
  if (typeof window === "undefined") return

  try {
    const supabase = createClient()
    const userAgent = navigator.userAgent

    const { error } = await supabase.from("visits").insert({
      user_agent: userAgent,
    })

    if (error) {
      console.error("[v0] Error tracking visit:", error)
    }
  } catch (error) {
    console.error("[v0] Error tracking visit:", error)
  }
}

// Get visits by time period from Supabase
export async function getVisitsByPeriod() {
  try {
    const supabase = createClient()
    const now = new Date()
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate())
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000)
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000)

    // Get all visits
    const { data: allVisits, error: allError } = await supabase
      .from("visits")
      .select("visited_at")
      .order("visited_at", { ascending: false })

    if (allError) throw allError

    const visits = allVisits || []

    // Calculate stats
    const todayCount = visits.filter((v) => new Date(v.visited_at) >= today).length
    const weekCount = visits.filter((v) => new Date(v.visited_at) >= weekAgo).length
    const monthCount = visits.filter((v) => new Date(v.visited_at) >= monthAgo).length

    return {
      today: todayCount,
      week: weekCount,
      month: monthCount,
      total: visits.length,
    }
  } catch (error) {
    console.error("[v0] Error getting visits:", error)
    return { today: 0, week: 0, month: 0, total: 0 }
  }
}

// Get daily visit counts for charts
export async function getDailyVisits(days = 30) {
  try {
    const supabase = createClient()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - days)

    const { data: visits, error } = await supabase
      .from("visits")
      .select("visited_at")
      .gte("visited_at", startDate.toISOString())
      .order("visited_at", { ascending: true })

    if (error) throw error

    // Group by day
    const dailyCounts: Record<string, number> = {}
    visits?.forEach((visit) => {
      const date = new Date(visit.visited_at).toISOString().split("T")[0]
      dailyCounts[date] = (dailyCounts[date] || 0) + 1
    })

    // Fill in missing days with 0
    const result = []
    for (let i = days - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i)
      const dateStr = date.toISOString().split("T")[0]
      result.push({
        date: dateStr,
        visits: dailyCounts[dateStr] || 0,
      })
    }

    return result
  } catch (error) {
    console.error("[v0] Error getting daily visits:", error)
    return []
  }
}

// Admin management with Supabase
export async function getAdmins(): Promise<Admin[]> {
  try {
    const supabase = createClient()
    const { data, error } = await supabase.from("admins").select("id, email").order("email")

    if (error) throw error
    return data || []
  } catch (error) {
    console.error("[v0] Error getting admins:", error)
    return []
  }
}

export async function addAdmin(email: string, password: string): Promise<boolean> {
  try {
    const supabase = createClient()

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10)

    const { error } = await supabase.from("admins").insert({
      email,
      password_hash: passwordHash,
    })

    if (error) {
      console.error("[v0] Error adding admin:", error)
      return false
    }

    return true
  } catch (error) {
    console.error("[v0] Error adding admin:", error)
    return false
  }
}

export async function validateAdmin(email: string, password: string): Promise<boolean> {
  try {
    const supabase = createClient()

    const { data, error } = await supabase.from("admins").select("password_hash").eq("email", email).single()

    if (error || !data) return false

    // Compare password with hash
    return await bcrypt.compare(password, data.password_hash)
  } catch (error) {
    console.error("[v0] Error validating admin:", error)
    return false
  }
}

export async function removeAdmin(email: string): Promise<boolean> {
  try {
    const supabase = createClient()

    const { error } = await supabase.from("admins").delete().eq("email", email)

    if (error) {
      console.error("[v0] Error removing admin:", error)
      return false
    }

    return true
  } catch (error) {
    console.error("[v0] Error removing admin:", error)
    return false
  }
}

export async function getHourlyStats(hours = 24) {
  try {
    const supabase = createClient()
    const startTime = new Date()
    startTime.setHours(startTime.getHours() - hours)

    const { data: visits, error } = await supabase
      .from("visits")
      .select("visited_at")
      .gte("visited_at", startTime.toISOString())
      .order("visited_at", { ascending: true })

    if (error) throw error

    // Group by hour
    const hourlyCounts: Record<string, number> = {}
    visits?.forEach((visit) => {
      const hour = new Date(visit.visited_at).toISOString().slice(0, 13) + ":00:00"
      hourlyCounts[hour] = (hourlyCounts[hour] || 0) + 1
    })

    // Fill in missing hours with 0
    const result = []
    for (let i = hours - 1; i >= 0; i--) {
      const date = new Date()
      date.setHours(date.getHours() - i, 0, 0, 0)
      const hourStr = date.toISOString().slice(0, 13) + ":00:00"
      result.push({
        hour: hourStr,
        visits: hourlyCounts[hourStr] || 0,
      })
    }

    return result
  } catch (error) {
    console.error("[v0] Error getting hourly stats:", error)
    return []
  }
}

export async function getWeeklyStats(weeks = 12) {
  try {
    const supabase = createClient()
    const startDate = new Date()
    startDate.setDate(startDate.getDate() - weeks * 7)

    const { data: visits, error } = await supabase
      .from("visits")
      .select("visited_at")
      .gte("visited_at", startDate.toISOString())
      .order("visited_at", { ascending: true })

    if (error) throw error

    // Group by week
    const weeklyCounts: Record<string, number> = {}
    visits?.forEach((visit) => {
      const date = new Date(visit.visited_at)
      const weekStart = new Date(date)
      weekStart.setDate(date.getDate() - date.getDay())
      const weekKey = weekStart.toISOString().split("T")[0]
      weeklyCounts[weekKey] = (weeklyCounts[weekKey] || 0) + 1
    })

    // Fill in missing weeks with 0
    const result = []
    for (let i = weeks - 1; i >= 0; i--) {
      const date = new Date()
      date.setDate(date.getDate() - i * 7)
      const weekStart = new Date(date)
      weekStart.setDate(date.getDate() - date.getDay())
      const weekKey = weekStart.toISOString().split("T")[0]
      result.push({
        week: weekKey,
        visits: weeklyCounts[weekKey] || 0,
      })
    }

    return result
  } catch (error) {
    console.error("[v0] Error getting weekly stats:", error)
    return []
  }
}

export async function getMonthlyStats(months = 12) {
  try {
    const supabase = createClient()
    const startDate = new Date()
    startDate.setMonth(startDate.getMonth() - months)

    const { data: visits, error } = await supabase
      .from("visits")
      .select("visited_at")
      .gte("visited_at", startDate.toISOString())
      .order("visited_at", { ascending: true })

    if (error) throw error

    // Group by month
    const monthlyCounts: Record<string, number> = {}
    visits?.forEach((visit) => {
      const date = new Date(visit.visited_at)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      monthlyCounts[monthKey] = (monthlyCounts[monthKey] || 0) + 1
    })

    // Fill in missing months with 0
    const result = []
    for (let i = months - 1; i >= 0; i--) {
      const date = new Date()
      date.setMonth(date.getMonth() - i)
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}`
      result.push({
        month: monthKey,
        visits: monthlyCounts[monthKey] || 0,
      })
    }

    return result
  } catch (error) {
    console.error("[v0] Error getting monthly stats:", error)
    return []
  }
}

export async function getYearlyStats() {
  try {
    const supabase = createClient()

    const { data: visits, error } = await supabase
      .from("visits")
      .select("visited_at")
      .order("visited_at", { ascending: true })

    if (error) throw error

    // Group by year
    const yearlyCounts: Record<string, number> = {}
    visits?.forEach((visit) => {
      const year = new Date(visit.visited_at).getFullYear().toString()
      yearlyCounts[year] = (yearlyCounts[year] || 0) + 1
    })

    return Object.entries(yearlyCounts).map(([year, visits]) => ({
      year,
      visits,
    }))
  } catch (error) {
    console.error("[v0] Error getting yearly stats:", error)
    return []
  }
}
