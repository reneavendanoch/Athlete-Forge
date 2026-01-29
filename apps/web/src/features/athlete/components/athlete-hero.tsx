"use client";

import { SocialStreamHub } from "./social-stream-hub";

import { PricingModal } from "./pricing-modal";
import { useState } from "react";
import { Globe, Sparkles, Pencil } from "lucide-react";

interface AthleteHeroProps {
    images: string[];
    athleteName: string;
    onCollaborate: () => void;
    isFollowing: boolean;
}

export function AthleteHero({ images, athleteName, onCollaborate, isFollowing }: AthleteHeroProps) {
    const [isPricingOpen, setIsPricingOpen] = useState(false);

    // Use the first image as the static banner background
    const heroImage = images && images.length > 0 ? images[0] : null;

    return (
        <div className="w-full h-64 md:h-80 relative bg-gray-900 group">
            {heroImage ? (
                <div className="absolute inset-0">
                    <img
                        src={heroImage}
                        alt=""
                        className="w-full h-full object-cover object-[50%_20%] opacity-90 transition-opacity duration-700 group-hover:opacity-100" // Subtle hover effect
                    />
                    {/* Strong fade to background at the bottom */}
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
                    {/* Side fades for 'margin' feel */}
                    <div className="absolute inset-0 bg-gradient-to-r from-background/50 via-transparent to-background/50 opacity-50" />
                </div>
            ) : (
                <div className="w-full h-full flex items-center justify-center text-white">No Image</div>
            )}

            {/* Upgrade / Feature Button */}
            <div className="absolute top-4 left-4 z-50">
                <button
                    onClick={() => setIsPricingOpen(true)}
                    className="bg-black/40 backdrop-blur-md hover:bg-black/60 border border-white/10 text-white px-3 py-1.5 rounded-full text-xs font-bold flex items-center gap-2 transition-all group/btn"
                >
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full p-0.5 animate-pulse">
                        <Globe className="w-3 h-3 text-white" />
                    </div>
                    Feature Globally
                    <Sparkles className="w-3 h-3 text-yellow-400 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                </button>
            </div>



            {/* Social Hub */}
            <SocialStreamHub />

            {/* OWNER SHORTCUT (Temporary for Demo) */}
            <div className="absolute top-4 left-4 z-50">
                <a href="/forge" className="bg-black/40 backdrop-blur-md hover:bg-black/60 border border-white/10 text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2 transition-all">
                    <Pencil className="w-3 h-3" />
                    Manage Profile (Owner View)
                </a>
            </div>

            <PricingModal isOpen={isPricingOpen} onClose={() => setIsPricingOpen(false)} />
        </div>
    );
}
