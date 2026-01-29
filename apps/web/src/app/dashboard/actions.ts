'use server';

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export type ActionState = {
    error?: string;
    success?: boolean;
    message?: string;
}

export async function addEarning(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Unauthorized" };
    }

    const amount = parseFloat(formData.get('amount') as string);
    const category = formData.get('category') as string;
    const date = formData.get('date') as string;
    const description = formData.get('description') as string;

    if (!amount || !category || !date) {
        return { error: "Missing required fields" };
    }

    const { error } = await supabase.from('earnings').insert({
        athlete_id: user.id,
        amount,
        category,
        date,
        description
    });

    if (error) {
        console.error('Add Earning Error:', error);
        return { error: "Failed to add earning record." };
    }

    revalidatePath('/dashboard');
    return { success: true, message: "Earning record added." };
}

export async function addEvent(prevState: ActionState, formData: FormData): Promise<ActionState> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return { error: "Unauthorized" };
    }

    const title = formData.get('title') as string;
    const type = formData.get('type') as string;
    const start_time = formData.get('start_time') as string;
    const location = formData.get('location') as string;

    // Validate
    if (!title || !start_time || !type) {
        return { error: "Missing required fields" };
    }

    const { error } = await supabase.from('schedule_events').insert({
        athlete_id: user.id,
        title,
        type,
        start_time,
        location
    });

    if (error) {
        console.error('Add Event Error:', error);
        return { error: "Failed to add event." };
    }

    revalidatePath('/dashboard');
    return { success: true, message: "Event scheduled." };
}
