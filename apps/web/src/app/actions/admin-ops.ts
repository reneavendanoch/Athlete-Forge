"use server";

import { createClient } from "@/lib/supabase/server";

export interface OpsItem {
    id: string;
    type: 'verification' | 'marketplace' | 'event';
    title: string;
    subtitle: string;
    description: string;
    image?: string;
    status: 'pending' | 'approved' | 'rejected';
    submittedAt: string;
    riskScore: number;
    metadata?: Record<string, any>;
}

export async function getOpsQueue(filter: 'all' | 'verification' | 'marketplace' | 'event' = 'all'): Promise<OpsItem[]> {
    const supabase = await createClient();
    const queue: OpsItem[] = [];

    // 1. Fetch Verifications (Real Data)
    if (filter === 'all' || filter === 'verification') {
        const { data: verifications } = await supabase
            .from('profiles')
            .select('*')
            .eq('verification_status', 'pending')
            .order('created_at', { ascending: false });

        if (verifications) {
            verifications.forEach((p: any) => {
                queue.push({
                    id: p.id,
                    type: 'verification',
                    title: p.full_name || p.username,
                    subtitle: p.role,
                    description: `Requesting verification for role: ${p.role}. Location: ${p.location || 'N/A'}.`,
                    image: p.avatar_url || "https://images.unsplash.com/photo-1511367461989-f85a21fda167?w=200", // Fallback avatar
                    status: 'pending',
                    submittedAt: new Date(p.created_at).toLocaleDateString(),
                    riskScore: 10, // Placeholder logic
                    metadata: { bio: p.bio, sport: p.sport }
                });
            });
        }
    }

    // 2. Fetch Marketplace (Mock for now, until Product table is live)
    if (filter === 'all' || filter === 'marketplace') {
        queue.push({
            id: "mkt_1",
            type: "marketplace",
            title: "Signed Match Jersey 2024",
            subtitle: "$150.00",
            description: "Authentic match worn jersey from the finals.",
            image: "https://images.unsplash.com/photo-1577471488278-16eec37ffcc2?q=80&w=200",
            status: "pending",
            submittedAt: "Yesterday",
            riskScore: 65,
            metadata: { seller: "Mike Ross", category: "Memorabilia" }
        });
    }

    // 3. Fetch Events (Mock for now)
    if (filter === 'all' || filter === 'event') {
        queue.push({
            id: "evt_1",
            type: "event",
            title: "Summer Training Camp",
            subtitle: "July 15-20 • Miami, FL",
            description: "Intensive 5-day camp for junior athletes. $500 entry.",
            image: "https://images.unsplash.com/photo-1526676037777-05a232554f77?q=80&w=200",
            status: "pending",
            submittedAt: "3 days ago",
            riskScore: 20,
            metadata: { organizer: "Miami Heat Wave", capacity: 50 }
        });
    }

    return queue;
}

export async function reviewOpsItem(id: string, action: 'approve' | 'reject', reason?: string) {
    const supabase = await createClient();

    console.log(`[Ops] ${action.toUpperCase()} item ${id}`);

    // Determine type by ID prefix (Hack for MVP) or lookup
    // Since we only really have Real Data for verifications (UUIDs), we assume UUID = profile
    // Mocks have prefixes like 'mkt_'

    const isMock = id.startsWith('mkt_') || id.startsWith('evt_');

    if (!isMock) {
        // It's a real user verification
        const status = action === 'approve' ? 'verified' : 'rejected';

        const { error } = await supabase
            .from('profiles')
            .update({ verification_status: status })
            .eq('id', id);

        if (error) {
            console.error("Failed to update profile:", error);
            return { success: false, error: error.message };
        }
    }

    await new Promise(resolve => setTimeout(resolve, 500)); // UI delay
    return { success: true };
}
