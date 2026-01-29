import { createClient } from "@/lib/supabase/server";
import { CalendarView } from "./calendar-view";

export default async function CalendarPage() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return <div>Unauthorized</div>;

    const { data: events } = await supabase
        .from('schedule_events')
        .select('*')
        .eq('athlete_id', user.id)
        .order('start_time', { ascending: true });

    return (
        <CalendarView events={events || []} />
    );
}
