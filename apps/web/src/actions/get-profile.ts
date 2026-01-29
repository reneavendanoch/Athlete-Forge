"use server";

import { createClient } from "@/lib/supabase/server";

export async function getAthleteProfile(username: string) {
    const supabase = await createClient();

    try {
        // 1. Fetch Profile + Metrics
        // Note: Joining with filters on related tables can be tricky in one go if RLS/schema isn't perfect.
        // We'll fetch the profile first, then parallel fetch the rest.
        const { data: profile, error: pError } = await supabase
            .from("profiles")
            .select(`
                id,
                username,
                full_name,
                sport,
                location,
                avatar_url,
                role,
                bio
            `)
            .eq("username", username)
            .single();

        if (pError || !profile) {
            console.error("Fetch Profile Error:", pError);
            return null;
        }

        const athleteId = profile.id;

        // 2. Parallel Fetch: Metrics, Milestones, Achievements
        const [
            { data: metrics },
            { data: milestones },
            { data: achievements }
        ] = await Promise.all([
            supabase.from("athlete_metrics").select("*").eq("athlete_id", athleteId).single(),
            supabase.from("career_milestones").select("*").eq("athlete_id", athleteId),
            supabase.from("achievements").select("*").eq("athlete_id", athleteId)
        ]);

        return {
            ...profile,
            metrics: metrics || null,
            milestones: milestones || [],
            achievements: achievements || []
        };

    } catch (error) {
        console.error("Critical Profile Fetch Error:", error);
        return null;
    }
}
