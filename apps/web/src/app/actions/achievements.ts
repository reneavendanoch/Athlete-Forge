'use server';

import { createClient } from '@/lib/supabase/server';
import { CareerMilestone } from '@/features/athlete/data/achievement-data';
import { revalidatePath } from 'next/cache';

export async function getAchievements(): Promise<CareerMilestone[]> {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return [];
    }

    const { data, error } = await supabase
        .from('career_milestones')
        .select('*')
        .order('year', { ascending: false })
        .order('created_at', { ascending: false });

    if (error) {
        console.error('Error fetching achievements:', error);
        return [];
    }

    return (data as any[]).map(item => ({
        ...item,
        // Ensure flat structure matches, though DB has them flat
        // The type definition expects Stats as Record<string, string|number>
        // DB stores JSONB
        stats: item.stats || undefined
    }));
}

export async function createAchievement(data: Partial<CareerMilestone>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Unauthorized');
    }

    // Prepare data for DB
    const dbData = {
        athlete_id: user.id,
        type: data.type,
        level: data.level,
        year: data.year,
        month: data.month,
        title: data.title,
        event: data.event,
        description: data.description,
        location: data.location,
        rank: data.rank,
        points: data.points,
        stats: data.stats || {},
        url: data.url,
        organization: data.organization,
        is_top_ten: false,
        verified: false
    };

    const { error } = await supabase
        .from('career_milestones')
        .insert(dbData);

    if (error) {
        console.error('Error creating achievement:', error);
        throw new Error('Failed to create achievement');
    }

    revalidatePath('/dashboard/achievements');
    return { success: true };
}

export async function updateAchievement(id: string, data: Partial<CareerMilestone>) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Unauthorized');
    }

    const dbData = {
        type: data.type,
        level: data.level,
        year: data.year,
        month: data.month,
        title: data.title,
        event: data.event,
        description: data.description,
        location: data.location,
        rank: data.rank,
        points: data.points,
        stats: data.stats || {},
        url: data.url,
        organization: data.organization,
    };

    const { error } = await supabase
        .from('career_milestones')
        .update(dbData)
        .eq('id', id)
        .eq('athlete_id', user.id); // Security check

    if (error) {
        console.error('Error updating achievement:', error);
        throw new Error('Failed to update achievement');
    }

    revalidatePath('/dashboard/achievements');
    return { success: true };
}

export async function deleteAchievement(id: string) {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        throw new Error('Unauthorized');
    }

    const { error } = await supabase
        .from('career_milestones')
        .delete()
        .eq('id', id)
        .eq('athlete_id', user.id);

    if (error) {
        console.error('Error deleting achievement:', error);
        throw new Error('Failed to delete achievement');
    }

    revalidatePath('/dashboard/achievements');
    return { success: true };
}
