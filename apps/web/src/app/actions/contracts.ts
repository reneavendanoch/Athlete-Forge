"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type Contract = {
    id: string;
    athlete_id: string;
    title: string;
    type: 'professional' | 'sponsorship' | 'endorsement' | 'collaboration' | 'other';
    organization: string;
    start_date: string;
    end_date: string | null;
    value_amount: number;
    currency: string;
    status: 'active' | 'expired' | 'pending' | 'terminated' | 'completed';
    file_url: string | null;
    created_at: string;
};

export async function getContracts() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        console.log('getContracts: No user found');
        return [];
    }

    console.log('getContracts: Fetching for user', user.id);

    const { data, error } = await supabase
        .from('contracts')
        .select('*')
        .eq('athlete_id', user.id)
        .order('start_date', { ascending: false });

    if (error) {
        console.error('getContracts: DB Error', error);
        return [];
    }

    console.log('getContracts: Found records:', data?.length);
    return data as Contract[];
}

export async function addContract(formData: FormData) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return { error: 'Unauthorized' };

    const title = formData.get('title') as string;
    const organization = formData.get('organization') as string;
    const type = formData.get('type') as string;
    const start_date = formData.get('start_date') as string;
    const end_date = formData.get('end_date') as string || null;
    const value_amount = parseFloat(formData.get('value_amount') as string) || 0;
    const currency = formData.get('currency') as string;
    const status = formData.get('status') as string;

    // 2. Mock File Upload Handling 
    const file = formData.get('file');
    let file_url = null;
    if (file && file instanceof File && file.size > 0) {
        // In a real app, upload to storage bucket here
        console.log(`Processing contract PDF: ${file.name}`);
        file_url = `https://vault.athlete-forge.com/contracts/${file.name}`;
    }

    const { error } = await supabase
        .from('contracts')
        .insert({
            athlete_id: user.id,
            title,
            organization,
            type,
            start_date,
            end_date,
            value_amount,
            currency,
            status,
            file_url
        });

    if (error) {
        console.error('Error adding contract:', error);
        return { error: 'Failed to add contract' };
    }

    // 3. Sync to Calendar (Smart Extraction Result)
    const eventsToSync = [];

    // Start Date Event
    if (start_date) {
        eventsToSync.push({
            athlete_id: user.id,
            title: `Contract Start: ${organization}`,
            type: "milestone",
            start_time: new Date(start_date).toISOString(),
            end_time: new Date(new Date(start_date).setHours(23, 59, 0)).toISOString(),
            location: "Office",
            status: "confirmed"
        });
    }

    // Renewal/Expiry Event
    if (end_date) {
        eventsToSync.push({
            athlete_id: user.id,
            title: `Contract Renewal: ${organization}`,
            type: "deadline",
            start_time: new Date(end_date).toISOString(),
            end_time: new Date(new Date(end_date).setHours(23, 59, 0)).toISOString(),
            location: "Office",
            status: "upcoming"
        });
    }

    if (eventsToSync.length > 0) {
        try {
            await supabase.from('schedule_events').insert(eventsToSync);
            console.log(`Synced ${eventsToSync.length} events to calendar`);
        } catch (e) {
            console.error("Failed to sync calendar events", e);
        }
    }

    revalidatePath('/dashboard/contracts');
    revalidatePath('/dashboard/calendar');
    revalidatePath('/dashboard/subscriptions'); // Financials Page
    return { success: true };
}

export async function deleteContract(id: string) {
    const supabase = await createClient();
    const { error } = await supabase
        .from('contracts')
        .delete()
        .eq('id', id);

    if (error) {
        return { error: 'Failed to delete' };
    }

    revalidatePath('/dashboard/contracts');
    return { success: true };
}
