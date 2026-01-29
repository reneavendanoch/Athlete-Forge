'use server'

import { createClient } from '@/lib/supabase/server'
import { NexusItem } from '@/lib/fan/nexus-engine'

export async function getScoutDiscoveryFeed(sport: string = 'all'): Promise<NexusItem[]> {
    const supabase = await createClient()

    // 1. Fetch athletes with their metrics
    // We filter by role 'athlete' to get only players
    let query = supabase
        .from('profiles')
        .select(`
            id,
            full_name,
            sport,
            avatar_url,
            athlete_metrics (
                ranking_score,
                match_improvement,
                marketing_value,
                total_score
            )
        `)
        .eq('role', 'athlete')
        .order('created_at', { ascending: false })
        .limit(12) // Initial batch

    if (sport !== 'all') {
        query = query.eq('sport', sport)
    }

    const { data: athletes, error } = await query

    if (error) {
        console.error('Error fetching scout feed:', error)
        return []
    }

    // 2. Map to NexusItem format for the BentoGrid
    // We'll calculate a "Scout Grade" or similar based on metrics
    return athletes.map((athlete: any) => {
        const metrics = athlete.athlete_metrics?.[0] || {}
        const totalScore = metrics.total_score || 0
        const ranking = metrics.ranking_score || 0

        // Determine "Type" based on score for visual variety
        let type: 'transfer' | 'stat' | 'news' = 'stat'
        if (totalScore > 80) type = 'transfer' // High impact
        else if (ranking > 90) type = 'news' // Trending

        return {
            id: athlete.id,
            type: type,
            sport: (athlete.sport || 'general').toLowerCase(),
            size: totalScore > 85 ? 'large' : 'medium', // Highlight top talent
            title: athlete.full_name || 'Unknown Athlete',
            subtitle: `Scout Score: ${Number(totalScore).toFixed(1)}/100`,
            image: athlete.avatar_url || `https://ui-avatars.com/api/?name=${encodeURIComponent(athlete.full_name || 'A')}&background=random`,
            meta: {
                rank: `#${Math.floor(100 - (ranking / 2)) || 'Unranked'}`, // Mock rank derivation
                stats: [
                    { label: "OVR", value: Number(totalScore).toFixed(0) },
                    { label: "MKT", value: `${metrics.marketing_value || 0}/100` },
                    { label: "IMP", value: `+${metrics.match_improvement || 0}%` }
                ]
            }
        } as NexusItem
    })
}
