"use server"

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation"
import { cookies } from "next/headers"
import { createServerClient } from "@supabase/ssr"

export async function login(formData: FormData) {
  const email = formData.get("email") as string
  const password = formData.get("password") as string

  // Use createServerClient for login to ensure cookies are set properly
  const cookieStore = await cookies()
  
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll()
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options)
          })
        },
      },
    }
  )

  const { data: authData, error: authError } = await supabase.auth.signInWithPassword({
    email,
    password,
  })

  if (authError) {
    return { error: authError.message }
  }

  const { data: adminData, error: adminError } = await supabase
    .from("admin_users")
    .select("email")
    .eq("email", email)
    .single()

  if (adminError || !adminData) {
    await supabase.auth.signOut()
    return { error: "No tienes permisos de administrador" }
  }

  // Verify the session is properly established before redirecting
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) {
    return { error: "Error al establecer la sesión. Por favor, intenta de nuevo." }
  }

  revalidatePath("/admin", "layout")
  redirect("/admin")
}
