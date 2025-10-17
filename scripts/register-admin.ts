import { createClient } from "@supabase/supabase-js"
import bcrypt from "bcryptjs"

const supabaseUrl = process.env.SUPABASE_URL!
const supabaseKey = process.env.SUPABASE_ANON_KEY!

const supabase = createClient(supabaseUrl, supabaseKey)

async function registerAdmin() {
  const email = "valentimcmbamu@gmail.com"
  const password = "iamadminalright"

  console.log("[v0] Hashing password...")
  const hashedPassword = await bcrypt.hash(password, 10)

  console.log("[v0] Inserting admin into database...")
  const { data, error } = await supabase
    .from("admins")
    .insert([
      {
        email,
        password: hashedPassword,
        created_at: new Date().toISOString(),
      },
    ])
    .select()

  if (error) {
    console.error("[v0] Error registering admin:", error)
    return
  }

  console.log("[v0] Admin registered successfully:", data)
}

registerAdmin()
