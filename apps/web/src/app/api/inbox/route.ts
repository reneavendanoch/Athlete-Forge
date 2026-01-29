import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
    const supabase = await createClient()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Fetch conversations where user is a participant
    const { data: conversations, error } = await supabase
        .from('conversations')
        .select(`
      id,
      updated_at,
      conversation_participants!inner(user_id),
      messages(
        content,
        created_at,
        is_read
      )
    `)
        .eq('conversation_participants.user_id', user.id)
        .order('updated_at', { ascending: false })

    if (error) {
        return NextResponse.json({ error: error.message }, { status: 500 })
    }

    return NextResponse.json(conversations)
}

export async function POST(request: Request) {
    const supabase = await createClient()
    const { recipientId, content } = await request.json()

    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // 1. Create Conversation
    const { data: conversation, error: convError } = await supabase
        .from('conversations')
        .insert({})
        .select()
        .single()

    if (convError) return NextResponse.json({ error: convError.message }, { status: 500 })

    // 2. Add Participants
    await supabase
        .from('conversation_participants')
        .insert([
            { conversation_id: conversation.id, user_id: user.id },
            { conversation_id: conversation.id, user_id: recipientId }
        ])

    // 3. Add Message
    const { data: message, error: msgError } = await supabase
        .from('messages')
        .insert({
            conversation_id: conversation.id,
            sender_id: user.id,
            content
        })
        .select()
        .single()

    return NextResponse.json({ conversation, message })
}
