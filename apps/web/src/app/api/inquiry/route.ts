import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {
    try {
        const json = await request.json()
        const { athlete_id, brand_name, contact_email, offer_amount, message } = json

        if (!athlete_id || !brand_name || !contact_email) {
            return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
        }

        const supabase = await createClient()

        const { data, error } = await supabase
            .from('collaboration_inquiries')
            .insert({
                athlete_id,
                brand_name,
                contact_email,
                offer_amount,
                message,
                status: 'pending'
            })
            .select()

        if (error) {
            return NextResponse.json({ error: error.message }, { status: 500 })
        }

        return NextResponse.json({ success: true, data })
    } catch (e) {
        return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
    }
}
