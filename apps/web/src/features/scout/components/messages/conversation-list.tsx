"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Search, Filter, Circle } from "lucide-react";

export interface Conversation {
    id: string;
    targetName: string;
    targetAvatar: string;
    targetRole: "Athlete" | "Club" | "Agent";
    targetStatus: "online" | "offline" | "busy";
    lastMessage: string;
    time: string;
    unread: number;
    isPriority?: boolean;
}

interface ConversationListProps {
    onSelect: (id: string) => void;
    selectedId: string | null;
}

const MOCK_CONVERSATIONS: Conversation[] = [
    {
        id: "1",
        targetName: "Sarah Jenkins",
        targetAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        targetRole: "Athlete",
        targetStatus: "online",
        lastMessage: "I'm interested in the new contract terms.",
        time: "2m",
        unread: 1,
        isPriority: true
    },
    {
        id: "2",
        targetName: "Real Madrid Rep.",
        targetAvatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop",
        targetRole: "Club",
        targetStatus: "busy",
        lastMessage: "Let's schedule a call for tomorrow regarding Diaz.",
        time: "1h",
        unread: 0
    },
    {
        id: "3",
        targetName: "Marcus Rodriquez",
        targetAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
        targetRole: "Athlete",
        targetStatus: "offline",
        lastMessage: "Thanks for the advice, coach!",
        time: "3h",
        unread: 0
    },
    {
        id: "4",
        targetName: "Elite agency",
        targetAvatar: "",
        targetRole: "Agent",
        targetStatus: "online",
        lastMessage: "Contract structure attached. Please review.",
        time: "1d",
        unread: 3,
        isPriority: true
    }
];

export function ConversationList({ onSelect, selectedId }: ConversationListProps) {
    const [search, setSearch] = useState("");

    const filtered = MOCK_CONVERSATIONS.filter(c =>
        c.targetName.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="flex flex-col h-full bg-slate-900 border-r border-slate-800 w-80 flex-shrink-0">
            {/* Header */}
            <div className="p-4 border-b border-slate-800">
                <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4">Comms Relay</h2>
                <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        className="w-full bg-slate-950 border border-slate-800 rounded-lg py-2 pl-9 pr-4 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                        placeholder="Search channels..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
            </div>

            {/* List */}
            <div className="flex-1 overflow-y-auto custom-scrollbar">
                {filtered.map((conv) => (
                    <div
                        key={conv.id}
                        onClick={() => onSelect(conv.id)}
                        className={cn(
                            "p-4 border-b border-slate-800/50 cursor-pointer transition-colors hover:bg-slate-800/50 relative group",
                            selectedId === conv.id ? "bg-slate-800/80 border-l-2 border-l-cyan-500" : "border-l-2 border-l-transparent"
                        )}
                    >
                        <div className="flex gap-3">
                            <div className="relative">
                                <Avatar className="h-10 w-10 border border-slate-700">
                                    <AvatarImage src={conv.targetAvatar} />
                                    <AvatarFallback className="bg-slate-800 text-slate-400 font-bold">
                                        {conv.targetName.substring(0, 2).toUpperCase()}
                                    </AvatarFallback>
                                </Avatar>
                                <div className={cn(
                                    "absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-slate-900",
                                    conv.targetStatus === "online" ? "bg-emerald-500" :
                                        conv.targetStatus === "busy" ? "bg-amber-500" : "bg-slate-500"
                                )} />
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-0.5">
                                    <h3 className={cn("text-sm font-bold truncate pr-2", conv.unread > 0 ? "text-white" : "text-slate-300")}>
                                        {conv.targetName}
                                    </h3>
                                    <span className="text-[10px] text-slate-500 font-mono flex-shrink-0">{conv.time}</span>
                                </div>
                                <p className={cn(
                                    "text-xs truncate",
                                    conv.unread > 0 ? "text-slate-200 font-medium" : "text-slate-500"
                                )}>
                                    {conv.lastMessage}
                                </p>
                            </div>
                        </div>

                        {/* Badges */}
                        <div className="absolute top-4 right-4 flex flex-col items-end gap-1">
                            {conv.isPriority && (
                                <div className="w-1.5 h-1.5 bg-purple-500 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                            )}
                            {conv.unread > 0 && (
                                <div className="bg-cyan-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full mt-1">
                                    {conv.unread}
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
