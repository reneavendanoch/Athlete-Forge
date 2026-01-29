'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

export interface MerchProduct {
    id: string;
    name: string;
    type: 'physical_product' | 'digital_product' | 'affiliate_link';
    store_name: string;
    url?: string;
    monthly_revenue: number;
    clicks?: number;
    sales?: number;
    commission_rate?: number;
    image_url?: string;
}

export async function getMerchProducts(): Promise<MerchProduct[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data } = await supabase
        .from('merch_products')
        .select('*')
        .order('monthly_revenue', { ascending: false });

    return (data || []) as MerchProduct[];
}

export async function upsertMerchProduct(product: Partial<MerchProduct>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase
        .from('merch_products')
        .upsert({
            ...product,
            athlete_id: user.id
        });

    if (error) throw new Error('Failed to save merch product');
    revalidatePath('/dashboard/finance');
    return { success: true };
}

export async function deleteMerchProduct(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase
        .from('merch_products')
        .delete()
        .eq('id', id);

    revalidatePath('/dashboard/finance');
    return { success: true };
}
