import { createClient } from "@/lib/supabase/server";
import { Activity, Users, DollarSign, ArrowUpRight, Plus, Settings, MessageSquare } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { formatCurrency } from "@/lib/currency";
import { CareerEarningsChart, EarningsData } from "@/features/athlete/components/career-earnings-chart";
import { SeasonCalendar, Event } from "@/features/athlete/components/season-calendar";
import { PlatformUpdates, PlatformUpdate } from "@/features/athlete/components/platform-updates";
import { DashboardHeader } from "@/features/athlete/components/dashboard-header";
import { InquiryRow } from "@/features/athlete/components/inquiry-row";
import { SidebarProfileWidget } from "@/features/athlete/components/sidebar-profile-widget";
import { ClubHistoryWidget } from "@/features/athlete/components/club-history-widget";
import { TrainingForge } from "@/features/athlete/components/training-forge";
import { BiometricHub } from "@/features/athlete/components/biometric-hub";



export default async function DashboardPage() {
    const supabase = await createClient();

    // 1. Get Authenticated User
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        redirect('/login');
    }

    // 2. Fetch Athlete Metrics
    const { data: metrics } = await supabase
        .from('athlete_metrics')
        .select('*')
        .eq('athlete_id', user.id)
        .single();

    // 3. Fetch Recent Inquiries (Conversations)
    // First, get conversation IDs for the user
    const { data: myConvs } = await supabase
        .from('conversation_participants')
        .select('conversation_id')
        .eq('user_id', user.id);

    const conversationIds = myConvs?.map((c: { conversation_id: string }) => c.conversation_id) || [];

    let inquiries: any[] = [];

    if (conversationIds.length > 0) {
        const { data: conversations } = await supabase
            .from('conversations')
            .select(`
                id,
                updated_at,
                conversation_participants (
                    user_id,
                    profiles (
                        full_name,
                        role
                    )
                ),
                messages (
                    content,
                    created_at,
                    is_read,
                    sender_id
                )
            `)
            .in('id', conversationIds)
            .order('updated_at', { ascending: false })
            .limit(10);

        if (conversations) {
            inquiries = conversations.map((conv: any) => {
                // Find the other participant
                const otherParticipantData = conv.conversation_participants.find(
                    (p: any) => p.user_id !== user.id
                );

                // If no other participant (e.g. self chat?), fallback
                const otherProfile = otherParticipantData?.profiles || { full_name: 'Unknown', role: 'System' };

                // Get latest message
                // The query returns messages. Since we ordered conversations by updated_at, 
                // typically we'd want to sort messages too, but for snippet we usually grab the last one inserted?
                // Or if 'messages' is an array, we sort it in JS.
                // NOTE: Supabase nested sort is limited. Let's sort manually.
                const sortedMessages = Array.isArray(conv.messages)
                    ? conv.messages.sort((a: any, b: any) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
                    : [];

                const lastMsg = sortedMessages[0];
                const isUnread = lastMsg && !lastMsg.is_read && lastMsg.sender_id !== user.id;

                return {
                    id: conv.id,
                    name: otherProfile.full_name || 'Anonymous',
                    type: otherProfile.role ? (otherProfile.role.charAt(0).toUpperCase() + otherProfile.role.slice(1)) : 'User',
                    status: isUnread ? 'Action Required' : 'Replied',
                    time: lastMsg ? new Date(lastMsg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'New',
                    timestamp: lastMsg ? new Date(lastMsg.created_at) : new Date(conv.updated_at),
                    messagePreview: lastMsg?.content || 'No messages yet'
                };
            });
        }
    }

    // 4. Fetch & Process Earnings
    const { data: earningsRaw } = await supabase
        .from('earnings')
        .select('*')
        .eq('athlete_id', user.id)
        .order('date', { ascending: true });

    // Aggregate by Year
    const earningsByYear: Record<string, EarningsData> = {};
    if (earningsRaw) {
        earningsRaw.forEach((record: any) => {
            const year = record.date ? record.date.substring(0, 4) : new Date(record.created_at).getFullYear().toString();
            if (!earningsByYear[year]) {
                earningsByYear[year] = { year, salary: 0, sponsorship: 0, content: 0 };
            }
            if (record.category === 'salary') earningsByYear[year].salary += Number(record.amount);
            else if (record.category === 'sponsorship') earningsByYear[year].sponsorship += Number(record.amount);
            else if (record.category === 'content') earningsByYear[year].content += Number(record.amount);
            // 'prize' or others could go to content or new category if needed, mapped to content for now or ignored?
            // Let's map 'prize' to sponsorship for now to keep chart simple, or ignore.
        });
    }

    let earningsData: EarningsData[] = Object.values(earningsByYear).sort((a: any, b: any) => parseInt(a.year) - parseInt(b.year));

    // Default current year if dry
    if (earningsData.length === 0) {
        earningsData.push({ year: new Date().getFullYear().toString(), salary: 0, sponsorship: 0, content: 0 });
    }

    // Calculate Total for KPI
    const latestYearEarn = earningsData[earningsData.length - 1];
    const totalEarnings = latestYearEarn.salary + latestYearEarn.sponsorship + latestYearEarn.content;
    const formattedEarnings = formatCurrency(totalEarnings, 'USD');

    // 5. Fetch Schedule Events
    const { data: scheduleRaw } = await supabase
        .from('schedule_events')
        .select('*')
        .eq('athlete_id', user.id)
        .gte('start_time', new Date(new Date().setDate(new Date().getDate() - 1)).toISOString()) // Show recent past + future
        .order('start_time', { ascending: true });

    const calendarEvents: Event[] = scheduleRaw?.map((e: any) => ({
        id: e.id,
        title: e.title,
        start_time: e.start_time,
        end_time: e.end_time,
        location: e.location,
        type: e.type as 'match' | 'training' | 'appearance' | 'other'
    })) || [];

    // 6. Fetch Platform Updates
    const { data: updatesRaw } = await supabase
        .from('platform_updates')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(3);

    const platformUpdates = updatesRaw as PlatformUpdate[] || [];

    // 7. Defaults
    const score = metrics?.total_score || 0;
    const rank = metrics?.ranking_score ? `#${Math.floor(100 - metrics.ranking_score)}` : 'N/A';

    // 8. Get Profile Username
    const { data: profile } = await supabase
        .from('profiles')
        .select('username')
        .eq('id', user.id)
        .single();

    const username = profile?.username || 'me';

    return (
        <div className="p-4 md:p-8 space-y-8 min-h-screen bg-muted/5">
            <DashboardHeader
                metrics={{
                    totalEarnings: formattedEarnings,
                    score,
                    rank,
                    views: 1240 // Placeholder or real metric if available
                }}
            />

            {/* Bento Grid Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Left Column (Main Feed - 2 Cols wide on large screens) */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Performance OS: Training Forge */}
                    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <TrainingForge enableLiveTracker={true} />
                    </div>

                    {/* Financial Chart Section */}
                    <div className="bg-card border rounded-3xl p-1 shadow-sm overflow-hidden h-[400px]">
                        <CareerEarningsChart data={earningsData} />
                    </div>

                    {/* Recent Inquiries List */}
                    <div className="bg-card border rounded-3xl p-6 shadow-sm">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-primary" />
                                <h3 className="font-bold text-lg">Recent Inquiries</h3>
                            </div>
                            <Link href="/inbox" className="text-sm font-bold text-primary hover:underline">
                                View Inbox
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {inquiries.length > 0 ? (
                                inquiries.map((inquiry) => (
                                    <InquiryRow
                                        key={inquiry.id}
                                        id={inquiry.id}
                                        name={inquiry.name}
                                        type={inquiry.type}
                                        status={inquiry.status}
                                        time={inquiry.time}
                                        messagePreview={inquiry.messagePreview}
                                    />
                                ))
                            ) : (
                                <div className="text-center py-8 text-muted-foreground">
                                    No active inquiries yet.
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Right Column (Sidebar Items) */}
                <div className="space-y-6">
                    {/* Profile Completion Widget - Moved to Top for Visibility */}
                    <SidebarProfileWidget username="sarah-jenkins" profileCompletion={85} />

                    {/* Performance OS: Biometric Hub */}
                    <BiometricHub />

                    {/* Calendar Widget */}
                    <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
                        <SeasonCalendar events={calendarEvents} />
                    </div>

                    {/* Club History Widget */}
                    <ClubHistoryWidget />

                    {/* Platform Updates Widget */}
                    <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
                        <PlatformUpdates updates={platformUpdates} />
                    </div>
                </div>
            </div>
        </div>
    );
}
