"use client";

import { Instagram, Twitter, Linkedin, Youtube, Twitch, Facebook, Ghost, MessageCircle, Pin, Plus, X, ShoppingBag, Play, MessageSquare, Phone } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { SocialStoriesModal } from "./social-stories-modal";
import { MOCK_STORIES, ICON_MAP, BRAND_COLORS } from "@/features/athlete/data/social-data";

export function ProfileSocials({ socials, initialWhatsapp }: ProfileSocialsProps) {
    const [whatsapp, setWhatsapp] = useState(initialWhatsapp);
    const [isStoryOpen, setIsStoryOpen] = useState(false);
    const [initialStoryIndex, setInitialStoryIndex] = useState(0);

    const handleWhatsAppClick = () => {
        if (!whatsapp) {
            const number = window.prompt("Enter your WhatsApp number (+1...):");
            if (number) {
                setWhatsapp(number);
                alert("WhatsApp connected! Visitors can now chat with you directly.");
            }
        } else {
            window.open(`https://wa.me/${whatsapp}`, '_blank');
        }
    };

    const handleSocialClick = (e: React.MouseEvent, platform: string) => {
        // Filter stories for this platform or just open all?
        // User asked: "integrate each social media platform with their story... modal that contains ALL... to navigate them in one place"
        // So clicking ANY story icon opens the unified viewer. Ideally starting at that platform's story?
        const platformStories = MOCK_STORIES.filter(s => s.platform === platform.toLowerCase());

        if (platformStories.length > 0) {
            e.preventDefault();
            // Find index of first story of this platform in the main list
            const index = MOCK_STORIES.findIndex(s => s.platform === platform.toLowerCase());
            setInitialStoryIndex(index >= 0 ? index : 0);
            setIsStoryOpen(true);
        }
    };

    const displaySocials = socials.slice(0, 4);

    return (
        <>
            <div className="flex justify-center gap-4 mb-6">
                {displaySocials.map((social, index) => {
                    const platformKey = social.platform.toLowerCase();
                    const Icon = ICON_MAP[platformKey] || Link;
                    const hasStory = MOCK_STORIES.some(s => s.platform === platformKey);
                    const brandGradient = BRAND_COLORS[platformKey];

                    return (
                        <div key={social.platform + index} className="flex flex-col items-center gap-1">
                            <a
                                href={social.link}
                                onClick={(e) => handleSocialClick(e, social.platform)}
                                className="relative group cursor-pointer"
                                title={hasStory ? `View ${social.platform} Story` : `Visit ${social.platform}`}
                            >
                                {/* Story Ring */}
                                {hasStory && (
                                    <div className={cn(
                                        "absolute -inset-[3px] rounded-full bg-gradient-to-tr animate-spin-slow opacity-80 group-hover:opacity-100 transition-opacity",
                                        brandGradient || "from-gray-400 to-gray-600"
                                    )} />
                                )}

                                {/* Background for Icon (to sit on top of ring) */}
                                <div className={cn(
                                    "relative z-10 p-2.5 rounded-full bg-background border-2 transition-transform group-hover:scale-105",
                                    hasStory ? "border-transparent bg-clip-padding" : "border-muted bg-muted/50 text-muted-foreground hover:bg-muted hover:text-primary"
                                )}>
                                    <Icon className={cn("w-5 h-5", hasStory ? "text-foreground" : "")} />
                                </div>

                                {/* Live Badge if Story */}
                                {hasStory && (
                                    <div className="absolute -bottom-1 -right-1 z-20 bg-primary text-[8px] font-bold text-primary-foreground px-1 py-0.5 rounded border border-background">
                                        NEW
                                    </div>
                                )}
                            </a>
                        </div>
                    );
                })}

                {/* View More Button */}
                <button
                    onClick={() => setIsStoryOpen(true)}
                    className="p-2.5 rounded-full bg-muted/50 text-muted-foreground transition-colors hover:bg-muted hover:text-primary border-2 border-transparent"
                    title="View All Apps"
                >
                    <Plus className="w-5 h-5" />
                </button>
            </div>

            <SocialStoriesModal
                isOpen={isStoryOpen}
                onClose={() => setIsStoryOpen(false)}
                stories={MOCK_STORIES}
                initialStoryIndex={initialStoryIndex}
            />
        </>
    );
}
