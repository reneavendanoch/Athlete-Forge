'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export type AdminUser = {
    id: string
    name: string
    username: string
    email: string
    role: 'athlete' | 'club' | 'scout' | 'admin'
    status: 'active' | 'suspended' | 'banned'
    avatar: string
    reportsReceived: number
    joinedDate: string
}

async function verifyAdmin() {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) return false

    const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', user.id)
        .single()

    return profile?.role === 'admin'
}

export async function getAdminUsers(): Promise<AdminUser[]> {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) return []

    const supabase = await createClient()

    const { data: profiles, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) {
        console.error('Error fetching users:', error)
        return []
    }

    return profiles.map((p: any) => ({
        id: p.id,
        name: p.full_name || 'Unknown',
        username: p.username || 'unknown',
        email: p.email || 'No Email',
        role: p.role,
        status: p.status || 'active',
        avatar: p.avatar_url || '/placeholder-user.jpg',
        reportsReceived: 0, // Placeholder until we have reports table
        joinedDate: new Date(p.created_at).toLocaleDateString()
    }))
}

export async function updateUserStatus(userId: string, status: 'active' | 'suspended' | 'banned') {
    const isAdmin = await verifyAdmin()
    if (!isAdmin) throw new Error('Unauthorized')

    const supabase = await createClient()

    const { error } = await supabase
        .from('profiles')
        .update({ status })
        .eq('id', userId)

    if (error) throw new Error(error.message)

    revalidatePath('/admin/dashboard')
    return { success: true }
}
