"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

interface InquiryRowProps {
    id: string;
    name: string;
    type: string;
    status: string;
    time: string;
    messagePreview?: string;
    avatarUrl?: string;
}

export function InquiryRow({ id, name, type, status, time, messagePreview, avatarUrl }: InquiryRowProps) {
    const isUnread = status === 'Action Required';

    return (
        <Link
            href={`/inbox?conversationId=${id}`}
            className="group flex items-center justify-between p-4 bg-muted/5 hover:bg-muted/10 border border-transparent hover:border-border/50 rounded-2xl transition-all duration-200 cursor-pointer"
        >
            <div className="flex items-center gap-4 overflow-hidden">
                <div className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center text-lg font-black shrink-0 transition-transform group-hover:scale-105",
                    isUnread ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20" : "bg-muted text-muted-foreground"
                )}>
                    {avatarUrl ? (
                        <img src={avatarUrl} alt={name} className="w-full h-full rounded-full object-cover" />
                    ) : (
                        name[0]
                    )}
                </div>
                <div className="min-w-0">
                    <div className="flex items-center gap-2">
                        <div className={cn("font-bold truncate text-sm", isUnread ? "text-foreground" : "text-muted-foreground")}>
                            {name}
                        </div>
                        {isUnread && <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
                    </div>
                    <div className="text-xs text-muted-foreground truncate font-medium">
                        {type}
                    </div>
                    {messagePreview && (
                        <div className="text-xs text-muted-foreground/60 truncate mt-0.5 max-w-[200px]">
                            {messagePreview}
                        </div>
                    )}
                </div>
            </div>

            <div className="text-right shrink-0">
                <div className={cn(
                    "text-[10px] font-black uppercase tracking-wider px-2 py-1 rounded-full inline-block mb-1",
                    isUnread ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground/70"
                )}>
                    {status}
                </div>
                <div className="text-[10px] font-bold text-muted-foreground/50">{time}</div>
            </div>
        </Link>
    );
}
