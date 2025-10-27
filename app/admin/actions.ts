"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { getSupabaseServerClient } from "@/lib/supabase-server"

export async function logout() {
  const supabase = await getSupabaseServerClient()

  await supabase.auth.signOut()

  revalidatePath("/admin", "layout")
  redirect("/admin/login")
}
