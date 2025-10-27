import { getSupabaseServerClient } from "./supabase-server"

export async function checkIsAdmin(): Promise<{
  isAdmin: boolean
  user: any
  error?: string
}> {
  const supabase = await getSupabaseServerClient()

  console.log("[v0] Checking admin status...")

  // Check if user is authenticated
  const { data: userData, error: userError } = await supabase.auth.getUser()

  console.log("[v0] User data:", userData?.user?.email)
  console.log("[v0] User error:", userError)

  if (userError || !userData?.user) {
    console.log("[v0] User not authenticated")
    return { isAdmin: false, user: null, error: "Not authenticated" }
  }

  // Check if user email is in admin_users table
  const { data: adminData, error: adminError } = await supabase
    .from("admin_users")
    .select("email")
    .eq("email", userData.user.email)
    .single()

  console.log("[v0] Admin data:", adminData)
  console.log("[v0] Admin error:", adminError)

  if (adminError || !adminData) {
    console.log("[v0] User is not admin")
    return {
      isAdmin: false,
      user: userData.user,
      error: "Not authorized as admin",
    }
  }

  console.log("[v0] User is admin!")
  return { isAdmin: true, user: userData.user }
}
