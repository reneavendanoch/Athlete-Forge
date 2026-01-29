"use server";

import { createClient } from "@/lib/supabase/server";
import { cookies } from "next/headers";

// Shared Package Imports
import {
    AthleteResult,
    AthleteSearchFilters,
    EXPANDED_MARKETPLACE_ATHLETES,
    GLOBAL_ATHLETE_DB,
    ScoutService
} from "@athlete-forge/shared";

// Local Interfaces removed in favor of shared types


export async function searchAthletes(filters: AthleteSearchFilters = {}) {
    try {
        const supabase = await createClient();

        // 1. Fetch Supabase Profiles (Real Data)
        let query = supabase
            .from("profiles")
            .select(`
                id,
                username,
                full_name,
                sport,
                location,
                avatar_url,
                role
            `)
            .eq("role", filters.role || "athlete");

        if (filters.sport && filters.sport !== "All Sports") {
            query = query.eq("sport", filters.sport);
        }
        if (filters.search) {
            query = query.ilike("full_name", `%${filters.search}%`);
        }

        const { data: profiles, error: pError } = await query;
        let realAthletes: AthleteResult[] = [];

        if (!pError && profiles) {
            const profileIds = profiles.map((p: any) => p.id);
            const { data: metrics } = await supabase
                .from("athlete_metrics")
                .select("*")
                .in("athlete_id", profileIds);

            realAthletes = profiles.map((p: any) => {
                const metric = metrics?.find((m: any) => m.athlete_id === p.id);
                // Simulate extra data for real profiles for demo purposes
                return {
                    id: p.id,
                    username: p.username,
                    full_name: p.full_name,
                    sport: p.sport,
                    location: p.location,
                    avatar_url: p.avatar_url,
                    role: p.role,
                    metrics: metric ? { total_score: metric.total_score } : null,
                    marketValue: {
                        current: 150000 + Math.random() * 850000,
                        trend: (Math.random() * 20) - 5
                    },
                    biometrics: {
                        label: "Sprint Speed",
                        value: "34 km/h",
                        percentile: 85 + Math.random() * 14
                    },
                    contract: {
                        status: Math.random() > 0.5 ? "signed" : "free_agent",
                        expiry: "2025"
                    },
                    league: "Premier League",
                    languages: ["en", "es"],
                    subscriptionPlan: Math.random() > 0.7 ? "Elite" : "Pro"
                };
            });
        }

        // 2. Filter Mock Data (Expanded + Global DB)
        const allMockAthletes = [...EXPANDED_MARKETPLACE_ATHLETES, ...GLOBAL_ATHLETE_DB];

        const filteredMock: AthleteResult[] = allMockAthletes.filter(a => {
            if (filters.sport && filters.sport !== "All Sports" && a.sport !== filters.sport) return false;

            if (filters.search) {
                const q = filters.search.toLowerCase();
                return a.name.toLowerCase().includes(q) ||
                    (a.sport && a.sport.toLowerCase().includes(q)) ||
                    (a.league && a.league.toLowerCase().includes(q)) ||
                    (a.handle && a.handle.toLowerCase().includes(q));
            }
            return true;
        }).map((a: any) => ({
            id: a.id,
            full_name: a.name,
            username: a.handle.replace('@', ''),
            sport: a.sport,
            location: a.countryCode || 'Global',
            avatar_url: a.avatar,
            role: 'athlete',
            metrics: { total_score: Math.floor(60 + Math.random() * 39) }, // Mock score
            // mock_data_ref removed to prevent serialization errors
            // Enhanced Mock Data
            marketValue: {
                current: (a.marketValue || 50000) + Math.random() * 50000,
                trend: (Math.random() * 30) - 10
            },
            biometrics: {
                label: "Endurance",
                value: "VO2 Max 65",
                percentile: 80 + Math.random() * 19
            },
            contract: {
                status: Math.random() > 0.4 ? "signed" : "free_agent",
                expiry: "2026"
            },
            league: a.league || (a.sport === 'Football' ? 'La Liga' : 'Pro Circuit'),
            languages: ['en', 'fr', 'de'].slice(0, 1 + Math.floor(Math.random() * 2)),
            subscriptionPlan: Math.random() > 0.8 ? "Elite" : Math.random() > 0.5 ? "Pro" : "Basic"
        }));

        // 3. Merge Results
        // Prefer Real Athletes first, then filtered mock
        const combined = [...realAthletes, ...filteredMock];

        // Sort by score descending
        combined.sort((a, b) => (b.metrics?.total_score || 0) - (a.metrics?.total_score || 0));

        // Limit for performance if needed, but "Nuclear" asks for everyone.
        return combined.slice(0, 100);

    } catch (err: any) {
        console.error("Critical Scout API Error:", err);
        return [];
    }
}

// cookies already imported globally

// ... existing imports

export async function addToTargets(athleteId: string, notes?: string) {
    try {
        // 1. Validate if athleteId is a valid UUID (Real vs Mock)
        const isUUID = ScoutService.isValidUUID(athleteId);

        if (!isUUID) {
            // Mock Data - Persist via Cookies
            console.log(`[Mock] Persisting target via cookie for athlete: ${athleteId}`);

            const cookieStore = await cookies();
            const existingCookie = cookieStore.get("mock_targets");
            let mockTargets: any[] = existingCookie ? JSON.parse(existingCookie.value) : [];

            // Use Shared Service logic to create target object
            const result = ScoutService.createMockTarget(athleteId, notes || "", mockTargets);

            if (!result.success) {
                return { success: false, message: result.message || "Failed to add target." };
            }

            // Persistence Layer (Next.js Rule: Cookies stay in Server Action)
            const newTarget = result.data;


            mockTargets.unshift(newTarget);
            cookieStore.set("mock_targets", JSON.stringify(mockTargets), { path: '/', maxAge: 60 * 60 * 24 * 7 }); // 7 days

            return { success: true, message: "Athlete added to targets (Mock)." };
        }

        // 2. Real Data - Strict Auth & DB & UUID Validation
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) throw new Error("Unauthorized");

        const { error } = await supabase
            .from("scout_targets")
            .insert({
                scout_id: user.id,
                athlete_id: athleteId,
                status: "contacted",
                notes: notes || ""
            });

        if (error) {
            // Handle unique constraint violation (already targeted)
            if (error.code === '23505') {
                return { success: false, message: "Athlete is already in your targets." };
            }
            throw error;
        }

        return { success: true, message: "Athlete added to targets." };
    } catch (error: any) {
        console.error("Error adding target:", error);
        return { success: false, error: error.message || "Failed to add target." };
    }
}

export async function getScoutTargets() {
    try {
        const supabase = await createClient();
        const { data: { user } } = await supabase.auth.getUser();

        let realTargets: any[] = [];

        if (user) {
            const { data: targets, error } = await supabase
                .from("scout_targets")
                .select(`
                    *,
                    athlete:athlete_id (
                        id,
                        username,
                        full_name,
                        avatar_url,
                        sport,
                        location,
                        role
                    )
                `)
                .order("created_at", { ascending: false });

            if (!error && targets) {
                realTargets = targets;
            }
        } else {
            console.log("[Mock] No user session found, defaulting to empty real list.");
        }

        // Merge with Mock Cookies
        const cookieStore = await cookies();
        const mockCookie = cookieStore.get("mock_targets");
        const mockTargets = mockCookie ? JSON.parse(mockCookie.value) : [];

        return [...mockTargets, ...realTargets];

    } catch (error) {
        console.error("Error fetching targets:", error);
        return [];
    }
}

export async function updateTargetStatus(targetId: string, status: string) {
    try {
        const supabase = await createClient();
        const { error } = await supabase
            .from("scout_targets")
            .update({ status, updated_at: new Date().toISOString() })
            .eq("id", targetId);

        if (error) throw error;
        return { success: true };
    } catch (error) {
        console.error("Error updating target status:", error);
        return { success: false, error: "Failed to update status" };
    }
}

export async function removeTarget(targetId: string) {
    try {
        const supabase = await createClient();
        const { error } = await supabase
            .from("scout_targets")
            .delete()
            .eq("id", targetId);

        if (error) throw error;
        return { success: true };
    } catch (error) {
        console.error("Error removing target:", error);
        return { success: false, error: "Failed to remove target" };
    }
}

export async function connectAndMessage(athleteId: string) {
    try {
        // 1. Add to Targets
        const targetResult = await addToTargets(athleteId, "Initial Connection Request");
        if (!targetResult.success && targetResult.message !== "Athlete is already in your targets.") {
            return { success: false, error: targetResult.error };
        }

        // 2. Create Conversation (Mock)
        // In a real app, this would insert into a 'conversations' table
        const conversationId = `new-conv-${athleteId}-${Date.now()}`;

        return { success: true, conversationId };

    } catch (error) {
        console.error("Error connecting with athlete:", error);
        return { success: false, error: "Failed to connect." };
    }
}
