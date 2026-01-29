'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface ExternalRevenue {
    id: string;
    platform: string;
    platform_name: string;
    monthly_revenue: number;
    subscriber_count: number;
    last_synced_at: string;
    status: string;
}

export async function getExternalRevenue(): Promise<ExternalRevenue[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
        .from('external_revenue')
        .select('*')
        .order('monthly_revenue', { ascending: false });

    if (error) console.error('External revenue fetch error:', error);
    return (data || []) as ExternalRevenue[];
}

export async function addExternalRevenue(entry: Partial<ExternalRevenue>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase
        .from('external_revenue')
        .insert({
            ...entry,
            athlete_id: user.id,
            platform: entry.platform || 'custom',
            last_synced_at: new Date().toISOString()
        });

    if (error) throw new Error('Failed to add external revenue');
    revalidatePath('/dashboard/finance');
    return { success: true };
}

export async function deleteExternalRevenue(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase
        .from('external_revenue')
        .delete()
        .eq('id', id)
        .eq('athlete_id', user.id);

    if (error) throw new Error('Failed to delete external revenue');
    revalidatePath('/dashboard/finance');
    return { success: true };
}
