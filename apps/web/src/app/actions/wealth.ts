'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';

// --- Types ---
export interface Asset {
    id: string;
    name: string;
    type: 'real_estate' | 'equity' | 'crypto' | 'cash' | 'private_equity' | 'vehicle' | 'other';
    value: number;
    cost_basis?: number;
    currency: string;
    apy?: number;
    liquidity?: 'high' | 'medium' | 'low';
}

export interface Liability {
    id: string;
    name: string;
    type: 'mortgage' | 'car_loan' | 'personal_loan' | 'credit_card' | 'business_loan' | 'other';
    amount: number;
    interest_rate?: number;
    monthly_payment?: number;
    due_date?: string;
    currency: string;
}

// --- Getter Actions ---

export async function getAssets(): Promise<Asset[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase.from('assets').select('*').order('value', { ascending: false });
    if (error) console.error('Assets fetch error:', error);
    return (data || []) as Asset[];
}

export async function getLiabilities(): Promise<Liability[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase.from('liabilities').select('*').order('amount', { ascending: false });
    if (error) console.error('Liabilities fetch error:', error);
    return (data || []) as Liability[];
}

// --- CRUD Actions ---

export async function addAsset(asset: Omit<Asset, 'id'>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase.from('assets').insert({ ...asset, athlete_id: user.id });
    if (error) throw new Error('Failed to add asset');

    revalidatePath('/dashboard/finance');
    return { success: true };
}

export async function deleteAsset(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase.from('assets').delete().eq('id', id).eq('athlete_id', user.id);
    if (error) throw new Error('Failed to delete asset');

    revalidatePath('/dashboard/finance');
    return { success: true };
}

export async function addLiability(liability: Omit<Liability, 'id'>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase.from('liabilities').insert({ ...liability, athlete_id: user.id });
    if (error) throw new Error('Failed to add liability');

    revalidatePath('/dashboard/finance');
    return { success: true };
}

export async function deleteLiability(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase.from('liabilities').delete().eq('id', id).eq('athlete_id', user.id);
    if (error) throw new Error('Failed to delete liability');

    revalidatePath('/dashboard/finance');
    return { success: true };
}

// --- Wealth Summary (Net Worth) ---

export async function getWealthSummary() {
    const assets = await getAssets();
    const liabilities = await getLiabilities();

    const totalAssets = assets.reduce((acc, a) => acc + Number(a.value), 0);
    const totalLiabilities = liabilities.reduce((acc, l) => acc + Number(l.amount), 0);
    const netWorth = totalAssets - totalLiabilities;

    // Calculate Asset Allocation
    const allocation = assets.reduce((acc, a) => {
        acc[a.type] = (acc[a.type] || 0) + Number(a.value);
        return acc;
    }, {} as Record<string, number>);

    return {
        totalAssets,
        totalLiabilities,
        netWorth,
        allocation,
        assetCount: assets.length,
        liabilityCount: liabilities.length
    };
}
