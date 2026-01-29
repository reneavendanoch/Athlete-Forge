'use server';

import { createAdminClient } from '@/lib/supabase/admin';

export async function ensureFanUser() {
    console.log("ensureFanUser: Starting check...");
    try {
        const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

        // If we have the Service Role Key, use Admin API for auto-confirmation
        if (serviceRoleKey) {
            console.log("ensureFanUser: Using Admin Client");
            const supabase = createAdminClient();
            const { error } = await supabase.auth.admin.createUser({
                email: 'fan@athleteforge.com',
                password: 'password123',
                email_confirm: true,
                user_metadata: {
                    role: 'fan',
                    full_name: 'Super Fan'
                }
            });

            if (error) {
                console.error("Fan seed error (Admin):", error.message);
                // Ignore "User already registered" errors, return success so frontend proceeds
                return { success: true, method: 'admin', message: error.message };
            }
            return { success: true, created: true, method: 'admin' };
        }

        // Fallback: Public Client
        console.warn("ensureFanUser: Missing SUPABASE_SERVICE_ROLE_KEY, falling back to public signup.");
        const { createClient } = await import('@/lib/supabase/server');
        const supabase = await createClient();
        const { error } = await supabase.auth.signUp({
            email: 'fan@athleteforge.com',
            password: 'password123',
            options: {
                data: {
                    role: 'fan',
                    full_name: 'Super Fan'
                }
            }
        });

        if (error) {
            console.error("Fan seed error (Public):", error.message);
            return { success: true, method: 'public', message: error.message };
        }

        return { success: true, method: 'public', created: true };

    } catch (err: any) {
        console.error("ensureFanUser CRASHED:", err.message);
        // Return a success=false but don't crash the frontend
        return { success: false, error: err.message };
    }
}
