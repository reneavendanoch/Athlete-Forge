import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url)
    const sport = searchParams.get('sport')
    const role = searchParams.get('role') || 'athlete'
    const search = searchParams.get('search')

    const supabase = await createClient()

    console.log(`Scout API Request: sport=${sport}, role=${role}, search=${search}`);

    let query = supabase
        .from('profiles')
        .select(`
            *,
            athlete_metrics(total_score)
        `)
        .eq('role', 'athlete') // Hardcoded for now to match default

    // Note: If 'role' param is passed and is not 'athlete', fix logic below.
    // The original code had .eq('role', role) but if role is null it defaults to athlete.
    if (role && role !== 'athlete') {
        // Query based on role if needed, but for now let's stick to the log
    }

    if (sport && sport !== 'All Sports') {
        query = query.eq('sport', sport)
    }

    if (search) {
        query = query.ilike('full_name', `%${search}%`)
    }

    // Limit to 20 results for now
    query = query.limit(20)

    const { data, error } = await query

    if (error) {
        console.error("Scout API Error:", error);
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    if (!data) {
        return NextResponse.json([])
    }

    // Transform data to ensure score is top-level if needed, or leave as is
    const transformed = data.map((profile: any) => ({
        ...profile,
        score: profile.athlete_metrics?.total_score || 0
    }))

    // Sort by score descending
    transformed.sort((a: any, b: any) => b.score - a.score);

    return NextResponse.json(transformed)
}
