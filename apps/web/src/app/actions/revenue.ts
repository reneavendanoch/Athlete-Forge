'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface Tier {
    id: string;
    name: string;
    price: number;
    perks: string[];
    color: string;
    active: boolean;
}

export async function getTiers(): Promise<Tier[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
        .from('subscription_tiers')
        .select('*')
        .order('price', { ascending: true });

    if (error) console.error('Tiers fetch error:', error);
    return (data || []) as Tier[];
}

export async function upsertTier(tier: Partial<Tier>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const payload = { ...tier, athlete_id: user.id };

    // If id is generic/temp (like 'new'), remove it to let DB generate UUID
    if (payload.id && payload.id.length < 10) {
        delete payload.id;
    }

    const { error } = await supabase
        .from('subscription_tiers')
        .upsert(payload)
        .select();

    if (error) throw new Error('Failed to save tier');
    revalidatePath('/dashboard/finance'); // or wherever this is used
    return { success: true };
}

export async function deleteTier(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase
        .from('subscription_tiers')
        .delete()
        .eq('id', id)
        .eq('athlete_id', user.id);

    if (error) throw new Error('Failed to delete tier');
    revalidatePath('/dashboard/finance');
    return { success: true };
}
