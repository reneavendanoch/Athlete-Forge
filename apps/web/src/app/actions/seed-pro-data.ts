"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function seedProCareer() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { error: 'Unauthorized' };

    const userId = user.id;

    // 1. Create High Value Professional Contract
    const proContract = {
        athlete_id: userId,
        title: "Senior Squad Agreement 2024-2028",
        organization: "Apex FC", // Generic top club
        type: "professional",
        start_date: "2024-07-01",
        end_date: "2028-06-30",
        value_amount: 12500000, // 12.5M
        currency: "EUR",
        status: "active",
        file_url: null // No real file yet
    };

    console.log("Seeding Contracts...");
    const { data: contractData, error: contractError } = await supabase
        .from('contracts')
        .insert(proContract)
        .select()
        .single();

    if (contractError) {
        console.error("Seed Contract Error", contractError);
        return { error: `Failed to create contract: ${contractError.message}` };
    }

    // 2. Create Top Sponsorship
    const sponsorContract = {
        athlete_id: userId,
        title: "Global Brand Ambassador",
        organization: "Velocity Sportswear",
        type: "sponsorship",
        start_date: "2024-01-01",
        end_date: "2026-12-31",
        value_amount: 1200000, // 1.2M
        currency: "EUR",
        status: "active"
    };

    const { error: sponsorError } = await supabase.from('contracts').insert(sponsorContract);
    if (sponsorError) console.error("Sponsor Insert Error:", sponsorError);

    // 3. Create Earnings Data (Monthly Salary Recurrence)
    // Generate payments for last 6 months
    const earnings = [];
    const monthlySalary = 12500000 / 12; // ~1.04M
    const monthlySponsor = 1200000 / 12; // 100k

    // ... (loop code unchanged)

    for (let i = 0; i < 6; i++) {
        const date = new Date();
        date.setMonth(date.getMonth() - i);
        date.setDate(25); // Paid on 25th

        // Ensure date is valid for insert
        const dateStr = date.toISOString().split('T')[0];

        earnings.push({
            athlete_id: userId,
            amount: monthlySalary,
            category: 'salary',
            source: 'Apex FC',
            date: dateStr,
            status: 'paid',
            currency: 'EUR'
        });

        earnings.push({
            athlete_id: userId,
            amount: monthlySponsor,
            category: 'sponsorship',
            source: 'Velocity Sportswear',
            date: dateStr,
            status: 'paid',
            currency: 'EUR'
        });
    }

    try {
        console.log("Seeding Earnings...");
        const { error: earningsError } = await supabase.from('earnings').insert(earnings);
        if (earningsError) console.error("Earnings Insert Error:", earningsError);
    } catch (e) {
        console.error("Seed Earnings Error (Likely missing 'earnings' table)", e);
    }

    // 4. Create "Data Around It" - Schedule
    const nextMatch = {
        athlete_id: userId,
        title: "Apex FC vs. Real Madrid",
        type: "match",
        start_time: new Date(Date.now() + 86400000 * 3).toISOString(), // 3 days from now
        end_time: new Date(Date.now() + 86400000 * 3 + 7200000).toISOString(),
        location: "Apex Stadium",
        status: "upcoming"
    };

    try {
        console.log("Seeding Schedule...");
        const { error: scheduleError } = await supabase.from('schedule_events').insert(nextMatch);
        if (scheduleError) console.error("Schedule Insert Error:", scheduleError);
    } catch (e) {
        console.error("Seed Schedule Error (Likely missing table)", e);
    }

    // 5. Seed Expenses
    const expenses = [
        { athlete_id: userId, name: "Whoop Membership", amount: 30.00, currency: 'USD', frequency: 'monthly', category: 'Training' },
        { athlete_id: userId, name: "Spotify Premium", amount: 12.99, currency: 'USD', frequency: 'monthly', category: 'Software' },
        { athlete_id: userId, name: "Nutritionist Retainer", amount: 500.00, currency: 'USD', frequency: 'monthly', category: 'Health' }
    ];
    await supabase.from('expenses').insert(expenses);

    // 6. Seed External Revenue
    const externalRevenue = [
        { athlete_id: userId, platform: 'patreon', platform_name: 'Patreon', monthly_revenue: 1250.00, subscriber_count: 245, status: 'active' },
        { athlete_id: userId, platform: 'youtube', platform_name: 'YouTube Members', monthly_revenue: 450.00, subscriber_count: 8900, status: 'active' }
    ];
    await supabase.from('external_revenue').insert(externalRevenue);

    // 7. Seed Merch
    const merch = [
        { athlete_id: userId, name: 'Signature Training Tee', type: 'physical_product', store_name: 'Shopify', monthly_revenue: 850.00, sales_count: 24 },
        { athlete_id: userId, name: 'Whoop Strap 4.0', type: 'affiliate_link', store_name: 'Whoop', monthly_revenue: 120.00, clicks: 450, commission_rate: 10 }
    ];
    await supabase.from('merch_products').insert(merch);

    revalidatePath('/dashboard');
    revalidatePath('/dashboard/contracts');
    revalidatePath('/dashboard/finances');
    revalidatePath('/admin/dashboard/financials');

    console.log("Seed Completed Successfully");
    return { success: true };
}
