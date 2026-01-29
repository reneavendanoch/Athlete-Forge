"use client";

import { HandHeart, Clock, Users, ChevronRight, Share2, Sparkles } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Campaign, getCategoryIcon } from "../data/mock-campaigns";
import { useGlobalContext } from "@/context/global-context";

interface FundraisingCampaignWidgetProps {
    campaigns: Campaign[];
    athleteId: string;
}

export function FundraisingCampaignWidget({ campaigns, athleteId }: FundraisingCampaignWidgetProps) {
    const { formatMoney } = useGlobalContext();
    const [activeTab, setActiveTab] = useState(0);
    const [isLoading, setIsLoading] = useState(false);

    const activeCampaign = campaigns[activeTab];
    const progress = Math.min((activeCampaign.raised / activeCampaign.goal) * 100, 100);

    // Calculate days left
    const daysLeft = Math.max(0, Math.ceil((new Date(activeCampaign.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)));
    const CategoryIcon = getCategoryIcon(activeCampaign.category);

    const handleBackProject = async () => {
        try {
            setIsLoading(true);
            const res = await fetch('/api/stripe/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'donation',
                    amount: 50, // Default donation amount for demo
                    campaign_title: activeCampaign.title,
                    athlete_id: athleteId
                })
            });

            const data = await res.json();
            if (data.url) {
                window.location.href = data.url;
            }
        } catch (error) {
            console.error("Payment Error:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-card border rounded-2xl overflow-hidden shadow-sm relative group">
            {/* Decorative Background Blur */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full pointer-events-none group-hover:bg-primary/10 transition-colors" />

            <div className="p-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 text-primary rounded-lg">
                            <HandHeart className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="font-bold text-lg leading-tight">Dream Fund</h3>
                            <p className="text-xs text-muted-foreground">Support my journey</p>
                        </div>
                    </div>
                    {campaigns.length > 1 && (
                        <div className="flex gap-1">
                            {campaigns.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveTab(i)}
                                    className={cn("w-2 h-2 rounded-full transition-colors", activeTab === i ? "bg-primary" : "bg-muted")}
                                />
                            ))}
                        </div>
                    )}
                </div>

                {/* Campaign Main */}
                <div className="mb-6">
                    {activeCampaign.image && (
                        <div className="w-full h-32 rounded-xl mb-4 overflow-hidden relative">
                            <img src={activeCampaign.image} alt={activeCampaign.title} className="w-full h-full object-cover" />
                            <div className="absolute top-2 left-2 bg-black/60 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-1 rounded flex items-center gap-1">
                                <CategoryIcon className="w-3 h-3" />
                                {activeCampaign.category.toUpperCase()}
                            </div>
                        </div>
                    )}

                    <h4 className="font-bold text-lg mb-2">{activeCampaign.title}</h4>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {activeCampaign.description}
                    </p>

                    {/* Progress Bar */}
                    <div className="space-y-2 mb-4">
                        <div className="flex justify-between items-end text-sm">
                            <div className="flex items-baseline gap-1">
                                <span className="font-black text-xl text-foreground">{formatMoney(activeCampaign.raised)}</span>
                                <span className="text-muted-foreground">raised of {formatMoney(activeCampaign.goal)}</span>
                            </div>
                            <span className="font-bold text-primary">{progress.toFixed(0)}%</span>
                        </div>
                        <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                            <div
                                className="h-full bg-gradient-to-r from-primary to-orange-500 rounded-full transition-all duration-1000 ease-out relative"
                                style={{ width: `${progress}%` }}
                            >
                                <div className="absolute inset-0 bg-white/20 animate-[shimmer_2s_infinite]" />
                            </div>
                        </div>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-muted/30 rounded-lg p-3 flex items-center gap-3">
                            <Clock className="w-8 h-8 text-muted-foreground/50" />
                            <div>
                                <div className="font-bold text-lg leading-none mb-0.5">{daysLeft}</div>
                                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Days Left</div>
                            </div>
                        </div>
                        <div className="bg-muted/30 rounded-lg p-3 flex items-center gap-3">
                            <Users className="w-8 h-8 text-muted-foreground/50" />
                            <div>
                                <div className="font-bold text-lg leading-none mb-0.5">{activeCampaign.donors.length}</div>
                                <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">Backers</div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Donors Teaser */}
                    {activeCampaign.donors.length > 0 && (
                        <div className="flex -space-x-2 overflow-hidden mb-6 pl-2">
                            {activeCampaign.donors.slice(0, 4).map((donor, i) => (
                                <div key={donor.id} className="inline-block h-8 w-8 rounded-full ring-2 ring-background bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground shadow-sm" title={donor.name}>
                                    {donor.name.charAt(0)}
                                </div>
                            ))}
                            {activeCampaign.donors.length > 4 && (
                                <div className="inline-block h-8 w-8 rounded-full ring-2 ring-background bg-muted flex items-center justify-center text-[10px] font-bold text-muted-foreground">
                                    +{activeCampaign.donors.length - 4}
                                </div>
                            )}
                            <div className="flex items-center ml-4 text-xs text-muted-foreground">
                                <span className="font-bold text-foreground mr-1">{activeCampaign.donors[0].name}</span> and {activeCampaign.donors.length - 1} others supported
                            </div>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div className="space-y-2">
                    <button
                        onClick={handleBackProject}
                        disabled={isLoading}
                        className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:shadow-lg hover:scale-[1.02] transition-all flex items-center justify-center gap-2 relative overflow-hidden group/btn disabled:opacity-50"
                    >
                        {isLoading ? (
                            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300" />
                                <Sparkles className="w-4 h-4" />
                                Back this Project ($50)
                            </>
                        )}
                    </button>
                    <button className="w-full bg-background border hover:bg-muted font-bold py-2.5 rounded-xl transition-colors flex items-center justify-center gap-2 text-sm text-foreground">
                        <Share2 className="w-4 h-4" />
                        Share Campaign
                    </button>
                </div>
            </div>
        </div>
    );
}
