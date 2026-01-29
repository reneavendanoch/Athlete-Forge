"use client";

import { Bell, BellRing, Plus } from "lucide-react";
import { cn } from "@/lib/utils";

interface SmartFollowButtonProps {
    isFollowing: boolean;
    channelCount: number;
    totalChannels: number;
    onToggleFollow: () => void;
    notifications: boolean;
    onToggleNotifications: () => void;
}

export function SmartFollowButton({
    isFollowing,
    channelCount,
    totalChannels,
    onToggleFollow,
    notifications,
    onToggleNotifications
}: SmartFollowButtonProps) {
    return (
        <div className="relative group flex items-center">
            <button
                onClick={onToggleFollow}
                className={cn(
                    "h-9 px-4 rounded-l-full font-bold text-sm transition-all flex items-center gap-2",
                    isFollowing
                        ? "bg-secondary text-secondary-foreground hover:bg-secondary/80 pl-5"
                        : "bg-primary text-primary-foreground hover:bg-primary/90 rounded-r-full" // Rounded right if not following/no bell
                )}
            >
                {isFollowing ? (
                    <>
                        Following
                        <span className="bg-primary/10 text-primary text-[10px] px-1.5 py-0.5 rounded-full ml-1">
                            {channelCount === totalChannels ? 'All' : channelCount}
                        </span>
                    </>
                ) : (
                    <>
                        <Plus className="w-4 h-4" />
                        Follow
                    </>
                )}
            </button>

            {isFollowing && (
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onToggleNotifications();
                    }}
                    className={cn(
                        "h-9 px-3 rounded-r-full border-l border-border/10 transition-colors flex items-center justify-center",
                        "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                    )}
                    title="Toggle Notifications"
                >
                    {notifications ? <BellRing className="w-4 h-4 text-primary" /> : <Bell className="w-4 h-4 text-muted-foreground" />}
                </button>
            )}
        </div>
    );
}
