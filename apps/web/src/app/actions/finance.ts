'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { calculateTax, TAX_RATES, DEFAULT_CURRENCY } from '@/lib/finance/tax-service';

// --- Types ---
export interface Expense {
    id: string;
    name: string;
    amount: number;
    currency: string;
    frequency: 'monthly' | 'yearly' | 'one_time';
    category: 'software' | 'training' | 'consulting' | 'travel' | 'equipment' | 'marketing' | 'other';
    next_billing_date?: string;
    date?: string;
    tax_amount?: number;
    tax_deductible?: boolean;
}

export interface Earning {
    id: string;
    amount: number;
    category: 'salary' | 'sponsorship' | 'content' | 'prize' | 'other';
    date: string;
    description?: string;
    tax_amount?: number;
}

export interface FinancialSettings {
    tax_residence: string;
    currency: string;
}

// --- Settings Actions ---

export async function getFinancialSettings(): Promise<FinancialSettings> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { tax_residence: 'US', currency: 'USD' };

    const { data, error } = await supabase
        .from('financial_settings')
        .select('*')
        .eq('athlete_id', user.id)
        .single();

    if (!data || error) {
        // Return default if not set
        return { tax_residence: 'US', currency: 'USD' };
    }

    return data;
}

export async function updateFinancialSettings(settings: Partial<FinancialSettings>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase
        .from('financial_settings')
        .upsert({
            athlete_id: user.id,
            ...settings,
            updated_at: new Date().toISOString()
        });

    if (error) throw new Error('Failed to update settings');
    revalidatePath('/dashboard/finance');
    return { success: true };
}


// --- Expenses Actions ---

export async function getExpenses(): Promise<Expense[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('expenses')
        .select('*')
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching expenses:', error);
        return [];
    }

    return data as Expense[];
}

export async function addExpense(data: Omit<Expense, 'id'>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    // Auto-calculate tax (mock logic: if deductible, we might track saved tax, but for expenses usually we track PAID tax)
    // For simplicity: If we are paying, let's assume the entered amount implies a tax portion or addition.
    // Let's assume input is Gross. We calculate tax portion for display.
    const settings = await getFinancialSettings();
    const taxAmount = calculateTax(Number(data.amount), settings.tax_residence);

    const { error } = await supabase.from('expenses').insert({
        ...data,
        athlete_id: user.id,
        tax_amount: taxAmount,
        tax_deductible: true // Default to true for business expenses
    });

    if (error) {
        console.error('Error adding expense:', error);
        throw new Error('Failed to add expense');
    }

    revalidatePath('/dashboard/finance');
    return { success: true };
}

export async function deleteExpense(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) throw new Error('Unauthorized');

    const { error } = await supabase.from('expenses').delete().eq('id', id).eq('athlete_id', user.id);

    if (error) {
        console.error('Error deleting expense:', error);
        throw new Error('Failed to delete expense');
    }

    revalidatePath('/dashboard/finance');
    return { success: true };
}

// --- Revenue Actions ---

export async function getRevenue(): Promise<Earning[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return [];

    const { data, error } = await supabase
        .from('earnings')
        .select('*')
        .order('date', { ascending: false });

    if (error) {
        console.error('Error fetching revenue:', error);
        return [];
    }

    return data as Earning[];
}

// --- Financial Summary (EBITDA + Tax Logic) ---

import { getExternalRevenue } from './external-revenue';
import { getMerchProducts } from './merch';

// ... (existing imports)

export async function getFinancialSummary() {
    const expenses = await getExpenses();
    const settings = await getFinancialSettings();

    // Fetch all revenue streams
    const { data: contracts } = await (await createClient()).from('contracts').select('*').eq('status', 'active');
    const externalSources = await getExternalRevenue();
    const merchProducts = await getMerchProducts();

    const safeContracts = (contracts || []) as any[];

    // 1. Calculate Revenue Breakdown
    const externalRevenue = externalSources.reduce((sum, s) => sum + (s.monthly_revenue || 0), 0);
    const merchRevenue = merchProducts.reduce((sum, p) => sum + (p.monthly_revenue || 0), 0);
    const internalFanRevenue = 1500; // Mock base for internal subscriptions

    // Amortize Contract Value (Simple Monthly Calc)
    const contractsRevenue = safeContracts.reduce((sum, c) => {
        const val = c.value_amount || 0;
        const start = c.start_date ? new Date(c.start_date) : new Date();
        const end = c.end_date ? new Date(c.end_date) : new Date(new Date().setFullYear(new Date().getFullYear() + 1));

        // Calculate months duration
        const months = Math.max(1, (end.getFullYear() - start.getFullYear()) * 12 + (end.getMonth() - start.getMonth()));
        return sum + (val / months);
    }, 0);

    const totalMonthlyRevenue = internalFanRevenue + externalRevenue + merchRevenue + contractsRevenue;

    // 2. Burn Rate
    const monthlyBurn = expenses.reduce((acc, exp) => {
        if (exp.frequency === 'monthly') return acc + Number(exp.amount);
        if (exp.frequency === 'yearly') return acc + (Number(exp.amount) / 12);
        return acc;
    }, 0);

    // 3. Tax Calculation
    const ebitda = totalMonthlyRevenue - monthlyBurn;
    const estimatedTaxRate = TAX_RATES[settings.tax_residence]?.rate || 0;
    const estimatedMonthlyTax = Math.max(0, ebitda * estimatedTaxRate);
    const netIncome = ebitda - estimatedMonthlyTax;

    return {
        monthlyBurn,
        totalMonthlyRevenue,
        ebitda,
        netIncome,
        estimatedMonthlyTax,
        expenseCount: expenses.length,
        settings,
        incomeDistribution: [
            { name: 'Professional Contracts', value: contractsRevenue, color: '#22c55e' }, // Green
            { name: 'Fan Subscriptions', value: internalFanRevenue, color: '#4f46e5' }, // Indigo
            { name: 'External Platforms', value: externalRevenue, color: '#f59e0b' }, // Amber
            { name: 'Merch & Affiliates', value: merchRevenue, color: '#ec4899' }  // Pink
        ].filter(d => d.value > 0)
    };
}

export async function getMonthlyHistory() {
    // In a real app, this would perform a SQL aggregation over the 'earnings' and 'expenses' tables
    // grouped by month for the last 6 months.
    // For this demo, we will generate a realistic trend based on the current run rate.

    const settings = await getFinancialSettings();
    const currency = settings.currency || 'USD';

    // Generate last 6 months
    const months = [];
    for (let i = 5; i >= 0; i--) {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        const name = d.toLocaleString('default', { month: 'short' });

        // Random variance to make it look real
        const variance = (Math.random() * 0.2) - 0.1; // +/- 10%

        // Base values (normally would query DB)
        const baseRevenue = 4250 * (1 + (variance * 0.5));
        const baseExpenses = 1800 * (1 + variance);

        months.push({
            name,
            revenue: Math.round(baseRevenue),
            expenses: Math.round(baseExpenses),
            profit: Math.round(baseRevenue - baseExpenses)
        });
    }

    return months;
}
