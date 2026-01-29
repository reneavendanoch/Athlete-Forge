"use client";

import { useState } from "react";
import { ConversationList } from "@/features/scout/components/messages/conversation-list";
import { ChatWindow } from "@/features/scout/components/messages/chat-window";
import { ContextPanel } from "@/features/scout/components/messages/context-panel";

export default function ScoutMessagesPage() {
    const [selectedId, setSelectedId] = useState<string | null>("1"); // Default select first for demo

    return (
        <div className="flex h-[calc(100vh-64px)] overflow-hidden bg-slate-950">
            {/* Left: Conversation List */}
            <ConversationList
                selectedId={selectedId}
                onSelect={setSelectedId}
            />

            {/* Middle: Chat Window */}
            <ChatWindow conversationId={selectedId} />

            {/* Right: Context Panel */}
            <ContextPanel targetId={selectedId} />
        </div>
    );
}
