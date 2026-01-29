"use client";

import { Check, X, Star, Zap, Globe, Shield, TrendingUp, Crown, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { SubscriptionService } from "@/lib/subscription-service";
import { useRouter } from "next/navigation";
import { createSubscriptionCheckout } from "@/app/actions/billing";

interface PricingModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function PricingModal({ isOpen, onClose }: PricingModalProps) {
    const router = useRouter();
    const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');
    const [isLoading, setIsLoading] = useState(false);

    if (!isOpen) return null;

    const handleSubscribe = async () => {
        console.log("handleSubscribe triggered", { billingCycle });
        setIsLoading(true);
        try {
            const plan = billingCycle === 'yearly' ? 'yearly' : 'monthly';
            console.log("Calling createSubscriptionCheckout with plan:", plan);

            const response = await createSubscriptionCheckout(plan);
            console.log("Server action returned:", response);

            if (response?.url) {
                console.log("Redirecting to:", response.url);
                router.push(response.url);
            } else {
                throw new Error("No checkout URL returned");
            }
        } catch (error) {
            console.error("Subscription error details:", error);
            setIsLoading(false);
            // Ideally show an error toast here
            alert("Failed to initiate checkout. Check console for details.");
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
                onClick={onClose}
            />

            <div className="bg-card w-full max-w-4xl rounded-3xl shadow-2xl border relative z-10 overflow-hidden animate-in fade-in zoom-in-95 duration-200 flex flex-col md:flex-row">

                {/* Visual Side */}
                <div className="md:w-2/5 bg-slate-900 text-white p-8 relative overflow-hidden flex flex-col justify-between group">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-indigo-500/30 via-slate-900 to-slate-900" />
                    <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl group-hover:bg-primary/30 transition-colors duration-1000" />

                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 text-yellow-500 px-3 py-1 rounded-full text-xs font-bold mb-6 border border-yellow-500/30 shadow-[0_0_15px_rgba(234,179,8,0.2)]">
                            <Star className="w-3 h-3 fill-yellow-500" />
                            Premium Access
                        </div>
                        <h2 className="text-3xl font-black mb-4 leading-tight">
                            Unleash Your<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">Full Potential</span>
                        </h2>
                        <p className="text-slate-400 text-sm leading-relaxed font-medium">
                            Join 50,000+ athletes using Premium to get scouted, track advanced analytics, and build their brand globally.
                        </p>
                    </div>

                    <div className="relative z-10 space-y-4 mt-8">
                        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="p-2 bg-indigo-500 rounded-lg shadow-lg shadow-indigo-500/20">
                                <Globe className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <div className="font-bold text-sm">Global Visibility</div>
                                <div className="text-xs text-slate-400">Be seen by international scouts</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 hover:bg-white/10 transition-colors">
                            <div className="p-2 bg-purple-500 rounded-lg shadow-lg shadow-purple-500/20">
                                <TrendingUp className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <div className="font-bold text-sm">Advanced Analytics</div>
                                <div className="text-xs text-slate-400">Deep dive into performance data</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pricing Side */}
                <div className="md:w-3/5 p-8 bg-card flex flex-col">
                    <div className="flex justify-end mb-4">
                        <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                            <X className="w-5 h-5 text-muted-foreground" />
                        </button>
                    </div>

                    <div className="text-center mb-8">
                        <h3 className="font-bold text-2xl mb-4">Choose Your Plan</h3>
                        <div className="inline-flex bg-muted p-1 rounded-xl">
                            <button
                                onClick={() => setBillingCycle('monthly')}
                                className={cn(
                                    "px-4 py-1.5 rounded-lg text-sm font-bold transition-all",
                                    billingCycle === 'monthly' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                Monthly
                            </button>
                            <button
                                onClick={() => setBillingCycle('yearly')}
                                className={cn(
                                    "px-4 py-1.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
                                    billingCycle === 'yearly' ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"
                                )}
                            >
                                Yearly
                                <span className="text-[10px] bg-green-500 text-white px-1.5 rounded-full shadow-sm">SAVE 17%</span>
                            </button>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 mb-8">
                        {/* Free Tier */}
                        <div className="border rounded-2xl p-5 relative group opacity-60">
                            <div className="font-bold text-lg mb-1">Starter</div>
                            <div className="text-3xl font-black mb-4">Free<span className="text-sm font-normal text-muted-foreground">/forever</span></div>
                            <ul className="space-y-3 text-sm">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Basic Profile</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-green-500" /> Log Training</li>
                                <li className="flex items-center gap-2 text-muted-foreground"><X className="w-4 h-4" /> Global Scouting</li>
                                <li className="flex items-center gap-2 text-muted-foreground"><X className="w-4 h-4" /> Direct Messaging</li>
                            </ul>
                        </div>

                        {/* Premium Tier */}
                        <div
                            onClick={handleSubscribe}
                            className="border-2 border-primary rounded-2xl p-5 relative shadow-xl shadow-primary/10 bg-gradient-to-br from-primary/5 to-transparent animate-in zoom-in-95 duration-300 delay-100 transform hover:scale-[1.02] transition-all cursor-pointer hover:border-primary/80"
                        >
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-orange-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
                                Most Popular
                            </div>
                            <div className="font-bold text-lg mb-1 text-primary flex items-center gap-2">
                                Premium <Crown className="w-3 h-3 fill-primary" />
                            </div>
                            <div className="text-3xl font-black mb-4 flex items-baseline">
                                {billingCycle === 'yearly' ? '$8.25' : '$9.99'}
                                <span className="text-sm font-normal text-muted-foreground">/mo</span>
                            </div>
                            <div className="text-xs text-muted-foreground mb-4 font-medium">
                                {billingCycle === 'yearly' ? 'Billed $99 yearly' : 'Billed monthly'}
                            </div>
                            <ul className="space-y-3 text-sm font-medium">
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Feature Globally</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Verified Badge</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Direct Agent DMs</li>
                                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-primary" /> Adv. Analytics</li>
                            </ul>
                        </div>
                    </div>

                    <button
                        onClick={handleSubscribe}
                        disabled={isLoading}
                        className="w-full bg-gradient-to-r from-primary to-orange-600 text-white font-bold py-4 rounded-xl hover:shadow-lg hover:shadow-primary/25 transition-all flex items-center justify-center gap-2 md:text-lg group disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isLoading ? (
                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        ) : (
                            <>
                                <Zap className="w-5 h-5 fill-current group-hover:scale-110 transition-transform" />
                                Upgrade to Premium
                            </>
                        )}
                    </button>
                    <p className="text-center text-xs text-muted-foreground mt-4">
                        Secure payment powered by Stripe. Cancel anytime.
                    </p>
                </div>
            </div>
        </div>
    );
}
