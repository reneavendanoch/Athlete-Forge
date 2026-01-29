"use client";

import { useState } from "react";
import { Settings } from "lucide-react";
import { ProfilePreviewModal } from "./profile-preview-modal";

interface SidebarProfileWidgetProps {
    username: string;
    profileCompletion: number;
}

export function SidebarProfileWidget({ username, profileCompletion }: SidebarProfileWidgetProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="font-bold flex items-center gap-2 text-primary">
                        <Settings className="w-5 h-5" />
                        Profile Strength
                    </h3>
                    <span className="text-sm font-black text-primary">{profileCompletion}%</span>
                </div>
                <div className="h-2 bg-background/50 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary shadow-[0_0_10px_rgba(59,130,246,0.5)] transition-all duration-1000"
                        style={{ width: `${profileCompletion}%` }}
                    />
                </div>
                <p className="text-xs text-muted-foreground/80 font-medium">Add your latest highlight reel to reach 100% and boost visibility.</p>

                <button
                    onClick={() => setIsModalOpen(true)}
                    className="block w-full text-center bg-primary text-primary-foreground py-3 rounded-xl text-sm font-bold shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all hover:-translate-y-0.5"
                >
                    View Public Profile
                </button>
            </div>

            <ProfilePreviewModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                username={username}
            />
        </>
    );
}
