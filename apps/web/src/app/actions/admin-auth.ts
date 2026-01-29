'use server'

import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'

export type AdminAuthState = {
    error?: string
    success?: boolean
}

export async function loginAdmin(prevState: AdminAuthState, formData: FormData): Promise<AdminAuthState> {
    const supabase = await createClient()

    const email = formData.get('email') as string
    const password = formData.get('password') as string

    // 1. Authenticate with Supabase Auth
    const { data: { user }, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (authError || !user) {
        return { error: 'Invalid credentials. Please check details and try again.' }
    }

    // 2. Verify Admin Role
    const { data: profile, error: profileError } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    if (profileError || !profile) {
        // Logged in but no profile? suspicious.
        await supabase.auth.signOut()
        return { error: 'Profile not found. Contact support.' }
    }

    if (profile.role !== 'admin') {
        // Not an admin
        await supabase.auth.signOut()
        return { error: 'Access Denied. You do not have administrator privileges.' }
    }

    // 3. Success - Redirect
    redirect('/admin/dashboard')
}
