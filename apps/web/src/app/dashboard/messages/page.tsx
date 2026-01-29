"use client";

import { MessagesModule } from "@/features/athlete/components/messages-module";

export default function MessagesPage() {
    return (
        <div className="min-h-screen p-6 space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter">Inbox</h1>
                    <p className="text-muted-foreground">Manage your communications across all channels.</p>
                </div>
            </div>

            {/* Main Messages Module */}
            <MessagesModule />
        </div>
    );
}
