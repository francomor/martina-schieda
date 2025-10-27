import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase-server"
import { AdminDashboard } from "@/components/admin-dashboard"

export default async function AdminPage() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser()

  if (userError || !user) {
    redirect("/admin/login")
  }

  const { data: adminData, error: adminError } = await supabase
    .from("admin_users")
    .select("email")
    .eq("email", user.email)
    .single()

  if (adminError || !adminData) {
    redirect("/admin/login")
  }

  return <AdminDashboard />
}
