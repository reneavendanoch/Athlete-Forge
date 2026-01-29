"use server";

export interface Notification {
    id: number;
    title: string;
    description: string;
    time: string;
    read: boolean;
    type: 'offer' | 'message' | 'system' | 'alert';
    date: string; // ISO string for sorting
    details?: string; // HTML or Markdown content
}

// Mock Data
let MOCK_NOTIFICATIONS: Notification[] = [
    {
        id: 1,
        title: "Contract Offer Received",
        description: "Nike has sent a new endorsement proposal.",
        time: "2 hours ago",
        read: false,
        type: "offer",
        date: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
        details: `
            <div class="space-y-4">
                <p><strong>Nike</strong> has extended an offer for the <strong>"Future of Sport"</strong> campaign.</p>
                <div class="bg-muted p-4 rounded-lg space-y-2">
                    <div class="flex justify-between">
                        <span class="text-muted-foreground">Base Compensation:</span>
                        <span class="font-bold">$15,000</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="text-muted-foreground">Deliverables:</span>
                        <span class="font-medium">3 Posts, 2 Stories</span>
                    </div>
                     <div class="flex justify-between">
                        <span class="text-muted-foreground">Duration:</span>
                        <span class="font-medium">3 Months</span>
                    </div>
                </div>
                <p class="text-sm text-muted-foreground">This contract includes exclusivity for athletic wear during the campaign period.</p>
            </div>
        `
    },
    {
        id: 2,
        title: "New Message",
        description: "Coach Mike sent you a training update.",
        time: "5 hours ago",
        read: false,
        type: "message",
        date: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(),
        details: `
            <div class="space-y-2">
                <p><strong>From: Coach Mike</strong></p>
                <p>Hey Sarah,</p>
                <p>Great work on the vertical leap drills yesterday. I've adjusted your plyometric schedule for next week to focus more on explosive power recovery.</p>
                <ul class="list-disc list-inside text-sm text-muted-foreground pl-2">
                    <li>Monday: Rest / Light Stretch</li>
                    <li>Tuesday: High Intensity Plyos</li>
                    <li>Wednesday: Strength & Conditioning</li>
                </ul>
                <p>See you at practice!</p>
            </div>
        `
    },
    {
        id: 3,
        title: "Profile Verified",
        description: "Your athlete profile has been verified.",
        time: "1 day ago",
        read: true,
        type: "system",
        date: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
        details: `
            <div class="text-center py-4">
                <div class="inline-flex items-center justify-center w-12 h-12 rounded-full bg-green-100 text-green-600 mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
                <h3 class="text-lg font-bold">You're Verified!</h3>
                <p class="text-muted-foreground mt-2">Your profile now displays the blue checkmark, increasing trust with scouts and sponsors.</p>
            </div>
        `
    },
    {
        id: 4,
        title: "Subscription Renewed",
        description: "Your Pro subscription has been successfully renewed.",
        time: "3 days ago",
        read: true,
        type: "system",
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
        details: "<p>Receipt #123456. Thank you for staying with AthleteForge Pro!</p>"
    },
    {
        id: 5,
        title: "Suspicious Login Attempt",
        description: "We blocked a login attempt from a new device.",
        time: "1 week ago",
        read: true,
        type: "alert",
        date: new Date(Date.now() - 1000 * 60 * 60 * 24 * 7).toISOString(),
        details: "<p>We detected a login attempt from <strong>London, UK</strong>. Since this is unusual for you, we blocked it. If this was you, please verify your device in Settings.</p>"
    }
];

export async function getNotifications(limit: number = 20, offset: number = 0) {
    // Simulate network latency
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_NOTIFICATIONS.slice(offset, offset + limit);
}

export async function markNotificationRead(id: number) {
    MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.map(n =>
        n.id === id ? { ...n, read: true } : n
    );
    return { success: true };
}

export async function markAllNotificationsRead() {
    MOCK_NOTIFICATIONS = MOCK_NOTIFICATIONS.map(n => ({ ...n, read: true }));
    return { success: true };
}
