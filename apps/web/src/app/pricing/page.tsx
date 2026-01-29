"use client";

import { Check, Shield, Zap, Crown, Users, TrendingUp, Building2, Search } from "lucide-react";
import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSubscriptionCheckout } from "@/app/actions/billing";

export default function PricingPage() {
    // "athlete" | "scout" | "club" | "fan"
    const [activeTab, setActiveTab] = useState("athlete");

    return (
        <div className="min-h-screen bg-background">
            <MainNav />

            {/* Hero Section */}
            <div className="relative pt-20 pb-32 overflow-hidden">
                <div className="absolute inset-0 bg-grid-white/5 bg-[size:40px_40px] pointer-events-none" />
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />

                <div className="container mx-auto px-4 text-center relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-wider mb-6 border border-primary/20">
                        <TrendingUp className="w-3 h-3" />
                        Fair & Transparent Pricing
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tight">
                        Choose Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-600">Path</span>
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-12">
                        Whether you're rising to the top, hunting for talent, or building a dynasty—we have the tools to power your journey.
                    </p>

                    {/* Role Toggles */}
                    <div className="flex flex-wrap justify-center gap-2 p-1 bg-muted/50 backdrop-blur-sm rounded-full w-fit mx-auto border mb-16">
                        <RoleToggle active={activeTab === "athlete"} onClick={() => setActiveTab("athlete")} icon={Zap}>Athlete</RoleToggle>
                        <RoleToggle active={activeTab === "scout"} onClick={() => setActiveTab("scout")} icon={Search}>Scout</RoleToggle>
                        <RoleToggle active={activeTab === "club"} onClick={() => setActiveTab("club")} icon={Building2}>Club</RoleToggle>
                        <RoleToggle active={activeTab === "fan"} onClick={() => setActiveTab("fan")} icon={Users}>Fan</RoleToggle>
                    </div>

                    {/* Pricing Cards */}
                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto text-left">
                        {activeTab === "athlete" && <AthletePricing />}
                        {activeTab === "scout" && <ScoutPricing />}
                        {activeTab === "club" && <ClubPricing />}
                        {activeTab === "fan" && <FanPricing />}
                    </div>
                </div>
            </div>

            <SiteFooter />
        </div>
    );
}

function RoleToggle({ children, active, onClick, icon: Icon }: { children: React.ReactNode, active: boolean, onClick: () => void, icon: any }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "px-6 py-2.5 rounded-full text-sm font-bold transition-all flex items-center gap-2",
                active
                    ? "bg-background text-foreground shadow-sm ring-1 ring-border"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
        >
            <Icon className="w-4 h-4" />
            {children}
        </button>
    );
}

// --- Pricing Sections ---

function AthletePricing() {
    const router = useRouter();

    const handleSubscribe = async (tier: 'monthly' | 'yearly') => {
        try {
            const { url } = await createSubscriptionCheckout(tier, window.location.href);
            if (url) router.push(url);
        } catch (err) {
            console.error(err);
            alert("Checkout failed");
        }
    };

    return (
        <>
            <PriceCard
                title="Rookie"
                price="Free"
                description="Build your digital passport and get discovered."
                features={[
                    "Digital Athlete Passport",
                    "Basic Public Profile",
                    "Upload Highlight Reels",
                    "Follow 5 Clubs",
                    "Standard Analytics"
                ]}
                cta="Start Free"
            />
            <PriceCard
                title="Pro Elite"
                price="$14.99"
                period="/mo"
                description="Advanced tools for serious career growth."
                isPopular
                features={[
                    "Verified Pro Badge",
                    "Advanced Biometrics Analysis",
                    "Direct Messaging with Scouts",
                    "Contract Valuation AI",
                    "Priority Search Listing",
                    "Unlimited Video Storage"
                ]}
                cta="Go Pro"
                onSubscribe={() => handleSubscribe('monthly')}
            />
            <PriceCard
                title="World Class"
                price="$49.99"
                period="/mo"
                description="Full agency-level representation tools."
                features={[
                    "Personal Talent Manager AI",
                    "Legal Contract Review Tools",
                    "Brand Sponsorship Matching",
                    "Global Media Distribution",
                    "Zero-Fee Fan Subscriptions",
                    "Dedicated Support Agent"
                ]}
                cta="Get World Class"
                onSubscribe={() => handleSubscribe('yearly')}
            />
        </>
    );
}

function ScoutPricing() {
    const router = useRouter();
    const handleSubscribe = async (tier: string) => {
        const { url } = await createSubscriptionCheckout(tier, window.location.href);
        if (url) router.push(url);
    };

    return (
        <>
            <PriceCard
                title="Independent"
                price="$199"
                period="/mo"
                description="For solo scouts and agents."
                features={[
                    "Access Global Talent Pool",
                    "Basic Player Search",
                    "Save & Track 50 Athletes",
                    "Direct Messaging (Limited)",
                    "Basic Deal Flow Board"
                ]}
                cta="Start Scouting"
                onSubscribe={() => handleSubscribe('scout_independent')}
            />
            <PriceCard
                title="Agency"
                price="$599"
                period="/mo"
                description="Power your entire agency team."
                isPopular
                features={[
                    "5 Team Seats",
                    "Deep Search & Filtering",
                    "Contract Builder Tools",
                    "Unlimited Athlete Tracking",
                    "Priority Outreach",
                    "White-label Reports"
                ]}
                cta="Upgrade Agency"
                onSubscribe={() => handleSubscribe('scout_agency')}
            />
            <PriceCard
                title="Enterprise"
                price="Custom"
                description="Data APIs & global network access."
                features={[
                    "Unlimited Seats",
                    "Raw Data API Access",
                    "AI Talent Prediction",
                    "Dedicated Account Manager",
                    "Custom Integration",
                    "SLA Support"
                ]}
                cta="Contact Sales"
            // Custom plan usually involves "Contact Sales" form, not direct checkout
            />
        </>
    );
}

function ClubPricing() {
    const router = useRouter();
    const handleSubscribe = async (tier: string) => {
        const { url } = await createSubscriptionCheckout(tier, window.location.href);
        if (url) router.push(url);
    };

    return (
        <>
            <PriceCard
                title="Academy"
                price="$299"
                period="/mo"
                description="Manage your youth development pipeline."
                features={[
                    "Roster Management (100 Players)",
                    "Performance Tracking",
                    "Parent/Guardian Portal link",
                    "Basic Scouting Access"
                ]}
                cta="Start Academy"
                onSubscribe={() => handleSubscribe('club_academy')}
            />
            <PriceCard
                title="Professional"
                price="$999"
                period="/mo"
                description="Complete club operations suite."
                isPopular
                features={[
                    "Full Squad Management",
                    "Transfer Market Access",
                    "Medical & Physio Logs",
                    "Contract Management",
                    "Financial Fair Play Calculator",
                    "Video Analysis Suite"
                ]}
                cta="Go Professional"
                onSubscribe={() => handleSubscribe('club_professional')}
            />
            <PriceCard
                title="Federation"
                price="Custom"
                description="National governing body tools."
                features={[
                    "League Management",
                    "National Registration System",
                    "Referee & Official Portal",
                    "Broadcast Rights Manager",
                    "Compliance & Ethics Tools",
                    "Development Analytics"
                ]}
                cta="Partner with Us"
            />
        </>
    );
}

function FanPricing() {
    const router = useRouter();
    const handleSubscribe = async (tier: string) => {
        const { url } = await createSubscriptionCheckout(tier, window.location.href);
        if (url) router.push(url);
    };

    return (
        <>
            <PriceCard
                title="Fan"
                price="Free"
                description="Follow your favorites and stay updated."
                features={[
                    "Follow Athletes & Clubs",
                    "Personalized News Feed",
                    "Match Notifications",
                    "Basic Stats Viewing"
                ]}
                cta="Join Community"
            />
            <PriceCard
                title="Supporter+"
                price="$4.99"
                period="/mo"
                description="Support specific athletes directly."
                isPopular
                features={[
                    "Ad-Free Experience",
                    "Exclusive Athlete Content",
                    "Supporter Badge on Profile",
                    "Priority Access to Tickets",
                    "Merch Discounts (10%)",
                    "Direct Q&A Access"
                ]}
                cta="Become a Supporter"
                onSubscribe={() => handleSubscribe('fan_supporter')}
            />
            <PriceCard
                title="VIP Access"
                price="$19.99"
                period="/mo"
                description="The ultimate obsessive experience."
                features={[
                    "All Supporter+ Features",
                    "Virtual Meet & Greets",
                    "Signed Digital Collectibles",
                    "Voting Rights on Certain Decisions",
                    "Early Access to Drops",
                    "VIP Event Lounge Access"
                ]}
                cta="Get VIP Status"
                onSubscribe={() => handleSubscribe('fan_vip')}
            />
        </>
    );
}

function PriceCard({
    title,
    price,
    period,
    description,
    features,
    cta,
    isPopular,
    onSubscribe
}: {
    title: string,
    price: string,
    period?: string,
    description: string,
    features: string[],
    cta: string,
    isPopular?: boolean,
    onSubscribe?: () => void
}) {
    return (
        <div className={cn(
            "bg-card rounded-3xl p-8 border relative flex flex-col h-full",
            isPopular ? "border-primary shadow-2xl shadow-primary/10 ring-1 ring-primary" : "border-border shadow-sm"
        )}>
            {isPopular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1 shadow-lg">
                    <Crown className="w-3 h-3 fill-current" />
                    Most Popular
                </div>
            )}

            <div className="mb-6">
                <h3 className="tex-lg font-bold text-muted-foreground mb-4 uppercase tracking-wide">{title}</h3>
                <div className="flex items-baseline gap-1 mb-2">
                    <span className="text-4xl md:text-5xl font-black tracking-tight">{price}</span>
                    {period && <span className="text-muted-foreground font-medium">{period}</span>}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
            </div>

            <ul className="space-y-4 mb-8 flex-1">
                {features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm font-medium">
                        <div className="mt-0.5 p-0.5 rounded-full bg-green-500/10 text-green-600 shrink-0">
                            <Check className="w-3 h-3" strokeWidth={3} />
                        </div>
                        <span className="opacity-80">{feature}</span>
                    </li>
                ))}
            </ul>

            <button
                onClick={onSubscribe}
                className={cn(
                    "w-full py-4 rounded-xl font-bold transition-all text-sm",
                    isPopular
                        ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-lg shadow-primary/20"
                        : "bg-muted text-foreground hover:bg-muted/80"
                )}>
                {cta}
            </button>
        </div>
    );
}
