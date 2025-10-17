"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { motion } from "framer-motion"
import {
  getVisitsByPeriod,
  getDailyVisits,
  getHourlyStats,
  getWeeklyStats,
  getMonthlyStats,
  getYearlyStats,
  getAdmins,
  addAdmin,
  removeAdmin,
} from "@/lib/analytics"
import { Users, Calendar, TrendingUp, LogOut, UserPlus, Trash2 } from "lucide-react"
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts"
import { LiveClock } from "@/components/live-clock"

export default function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState({ today: 0, week: 0, month: 0, total: 0 })
  const [dailyData, setDailyData] = useState<Array<{ date: string; visits: number }>>([])
  const [hourlyData, setHourlyData] = useState<Array<{ hour: string; visits: number }>>([])
  const [weeklyData, setWeeklyData] = useState<Array<{ week: string; visits: number }>>([])
  const [monthlyData, setMonthlyData] = useState<Array<{ month: string; visits: number }>>([])
  const [yearlyData, setYearlyData] = useState<Array<{ year: string; visits: number }>>([])
  const [admins, setAdmins] = useState<Array<{ id?: string; email: string }>>([])
  const [newEmail, setNewEmail] = useState("")
  const [newPassword, setNewPassword] = useState("")
  const [message, setMessage] = useState("")
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const isLoggedIn = sessionStorage.getItem("icolor_admin_logged_in")
      if (isLoggedIn !== "true") {
        router.push("/admin")
        return
      }
    }

    loadData()
    const interval = setInterval(loadData, 60000)
    return () => clearInterval(interval)
  }, [router])

  const loadData = async () => {
    setLoading(true)
    try {
      const [
        statsData,
        dailyVisitsData,
        hourlyStatsData,
        weeklyStatsData,
        monthlyStatsData,
        yearlyStatsData,
        adminsData,
      ] = await Promise.all([
        getVisitsByPeriod(),
        getDailyVisits(30),
        getHourlyStats(24),
        getWeeklyStats(12),
        getMonthlyStats(12),
        getYearlyStats(),
        getAdmins(),
      ])

      setStats(statsData)
      setDailyData(dailyVisitsData)
      setHourlyData(hourlyStatsData)
      setWeeklyData(weeklyStatsData)
      setMonthlyData(monthlyStatsData)
      setYearlyData(yearlyStatsData)
      setAdmins(adminsData)
    } catch (error) {
      console.error("[v0] Error loading dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    sessionStorage.removeItem("icolor_admin_logged_in")
    router.push("/admin")
  }

  const handleAddAdmin = async (e: React.FormEvent) => {
    e.preventDefault()
    const success = await addAdmin(newEmail, newPassword)
    if (success) {
      setMessage("Admin adicionado com sucesso!")
      setNewEmail("")
      setNewPassword("")
      loadData()
      setTimeout(() => setMessage(""), 3000)
    } else {
      setMessage("Erro ao adicionar admin. Email já pode estar cadastrado.")
      setTimeout(() => setMessage(""), 3000)
    }
  }

  const handleRemoveAdmin = async (email: string) => {
    if (admins.length === 1) {
      setMessage("Não é possível remover o último admin")
      setTimeout(() => setMessage(""), 3000)
      return
    }

    if (confirm(`Remover admin ${email}?`)) {
      const success = await removeAdmin(email)
      if (success) {
        setMessage("Admin removido com sucesso!")
        loadData()
        setTimeout(() => setMessage(""), 3000)
      }
    }
  }

  const statCards = [
    { label: "Hoje", value: stats.today, icon: Calendar, color: "from-cyan-500 to-blue-500" },
    { label: "Esta Semana", value: stats.week, icon: TrendingUp, color: "from-purple-500 to-pink-500" },
    { label: "Este Mês", value: stats.month, icon: Users, color: "from-pink-500 to-rose-500" },
    { label: "Total", value: stats.total, icon: Users, color: "from-violet-500 to-purple-500" },
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-cyan-500 via-purple-600 to-pink-600 flex items-center justify-center">
        <div className="text-white text-xl">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-500 via-purple-600 to-pink-600 p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div>
            <h1 className="font-pixel text-3xl md:text-4xl text-white mb-2">ICOLOR</h1>
            <p className="text-white/80">Painel Administrativo</p>
          </div>
          <div className="flex items-center gap-4">
            <LiveClock />
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 backdrop-blur-xl rounded-xl text-white transition-colors border border-white/20"
            >
              <LogOut className="w-4 h-4" />
              Sair
            </button>
          </div>
        </div>

        {message && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl p-4 text-white"
          >
            {message}
          </motion.div>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {statCards.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/70 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Hourly Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 mb-8"
        >
          <h2 className="text-xl font-bold text-white mb-4">Visitas por Hora (Últimas 24h)</h2>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={hourlyData}>
              <defs>
                <linearGradient id="hourlyGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis
                dataKey="hour"
                stroke="rgba(255,255,255,0.5)"
                tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }}
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return `${date.getHours()}h`
                }}
              />
              <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: "rgba(0,0,0,0.8)",
                  border: "1px solid rgba(255,255,255,0.2)",
                  borderRadius: "8px",
                  color: "white",
                }}
                labelFormatter={(value) => {
                  const date = new Date(value)
                  return date.toLocaleString("pt-BR", {
                    hour: "2-digit",
                    minute: "2-digit",
                    day: "2-digit",
                    month: "short",
                  })
                }}
              />
              <Area type="monotone" dataKey="visits" stroke="#06b6d4" fillOpacity={1} fill="url(#hourlyGradient)" />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Line Chart - Daily */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <h2 className="text-xl font-bold text-white mb-4">Visitas Diárias (Últimos 30 Dias)</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={dailyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="date"
                  stroke="rgba(255,255,255,0.5)"
                  tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }}
                  tickFormatter={(value) => {
                    const date = new Date(value)
                    return `${date.getDate()}/${date.getMonth() + 1}`
                  }}
                />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.8)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "8px",
                    color: "white",
                  }}
                  labelFormatter={(value) => {
                    const date = new Date(value)
                    return date.toLocaleDateString("pt-BR")
                  }}
                />
                <Line type="monotone" dataKey="visits" stroke="#06b6d4" strokeWidth={3} dot={{ fill: "#06b6d4" }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart - Weekly */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <h2 className="text-xl font-bold text-white mb-4">Visitas Semanais (Últimas 12 Semanas)</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="week"
                  stroke="rgba(255,255,255,0.5)"
                  tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }}
                  tickFormatter={(value) => {
                    const date = new Date(value)
                    return `${date.getDate()}/${date.getMonth() + 1}`
                  }}
                />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.8)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "8px",
                    color: "white",
                  }}
                  labelFormatter={(value) => {
                    const date = new Date(value)
                    return `Semana de ${date.toLocaleDateString("pt-BR")}`
                  }}
                />
                <Bar dataKey="visits" fill="url(#colorGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Line Chart - Monthly */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <h2 className="text-xl font-bold text-white mb-4">Visitas Mensais (Últimos 12 Meses)</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="month"
                  stroke="rgba(255,255,255,0.5)"
                  tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }}
                  tickFormatter={(value) => {
                    const [year, month] = value.split("-")
                    return `${month}/${year.slice(2)}`
                  }}
                />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.8)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "8px",
                    color: "white",
                  }}
                  labelFormatter={(value) => {
                    const [year, month] = value.split("-")
                    const date = new Date(Number.parseInt(year), Number.parseInt(month) - 1)
                    return date.toLocaleDateString("pt-BR", { month: "long", year: "numeric" })
                  }}
                />
                <Line type="monotone" dataKey="visits" stroke="#ec4899" strokeWidth={3} dot={{ fill: "#ec4899" }} />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Bar Chart - Yearly */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <h2 className="text-xl font-bold text-white mb-4">Visitas Anuais</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={yearlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <XAxis
                  dataKey="year"
                  stroke="rgba(255,255,255,0.5)"
                  tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }}
                />
                <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fill: "rgba(255,255,255,0.7)", fontSize: 12 }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "rgba(0,0,0,0.8)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    borderRadius: "8px",
                    color: "white",
                  }}
                />
                <Bar dataKey="visits" fill="url(#yearlyGradient)" radius={[8, 8, 0, 0]} />
                <defs>
                  <linearGradient id="yearlyGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8b5cf6" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Admin Management */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Add Admin */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <UserPlus className="w-5 h-5" />
              Adicionar Admin
            </h2>
            <form onSubmit={handleAddAdmin} className="space-y-4">
              <div>
                <label className="block text-white/90 text-sm font-medium mb-2">Email</label>
                <input
                  type="email"
                  value={newEmail}
                  onChange={(e) => setNewEmail(e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="novo@admin.com"
                  required
                />
              </div>
              <div>
                <label className="block text-white/90 text-sm font-medium mb-2">Senha</label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-white/30"
                  placeholder="••••••••"
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-white text-purple-600 rounded-xl font-semibold hover:bg-white/90 transition-colors"
              >
                Adicionar
              </button>
            </form>
          </motion.div>

          {/* Admin List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20"
          >
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Users className="w-5 h-5" />
              Admins Cadastrados ({admins.length})
            </h2>
            <div className="space-y-3">
              {admins.map((admin, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10"
                >
                  <div className="text-white text-sm">{admin.email}</div>
                  <button
                    onClick={() => handleRemoveAdmin(admin.email)}
                    className="p-2 hover:bg-red-500/20 rounded-lg transition-colors text-red-300 hover:text-red-200"
                    title="Remover admin"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
