"use client";

import { Trophy, MapPin, Activity, Award, TrendingUp, Users, Heart, Instagram, Linkedin, Youtube, Twitch, Facebook, X, Ghost, MessageCircle, Pin, Plus, Briefcase, GraduationCap, Shield, Share2, UserPlus, CheckCircle, Sparkles, Handshake, Globe, Footprints, Swords, Megaphone, BriefcaseBusiness, Mail, Pencil, Settings, AlertCircle, ShoppingBag, ArrowRight } from "lucide-react";
import { FanSubscriptionModal } from "@/features/athlete/components/fan-subscription-modal";
import { CollaborationModal } from "@/features/athlete/components/collaboration-modal";
import { SmartFollowButton } from "@/features/athlete/components/smart-follow-button";
import { SmartFollowModal, CHANNELS } from "@/features/athlete/components/smart-follow-modal";
import { SeasonCalendar } from "@/features/athlete/components/season-calendar";
import { AthletePassport } from "@/features/athlete/components/athlete-passport";
import { CareerEarningsChart } from "@/features/athlete/components/career-earnings-chart";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { AthleteRadarChart } from "@/features/athlete/components/athlete-radar-chart";
import { MainNav } from "@/components/layout/main-nav";
import { SocialStreamHub } from "@/features/athlete/components/social-stream-hub";
import { AthleteHero } from "@/features/athlete/components/athlete-hero";
import { TrainingForge } from "@/features/athlete/components/training-forge";
import { BiometricHub } from "@/features/athlete/components/biometric-hub";
import { PerformanceLog } from "@/features/athlete/components/performance-log";
import { UnifiedActivityFeed } from "@/features/athlete/components/unified-activity-feed";
import { KeyStatsCompliance } from "@/features/athlete/components/key-stats-compliance";
import { WorkloadAnalytics } from "@/features/athlete/components/workload-analytics";
import { ProfileSocials } from "@/features/athlete/components/profile-socials";

import { RepresentationCard } from "@/features/athlete/components/representation-card";
import { AchievementVault } from "@/features/athlete/components/achievement-vault";
import { CommerceShowcase } from "@/features/athlete/components/commerce-showcase";
import { FanSubscriptionManager } from "@/features/athlete/components/fan-subscription-manager";

import { RegionSwitcher } from "@/components/region-switcher";
import { AdminAuthModal } from "@/features/admin/components/admin-auth-modal";
import { useRouter } from "next/navigation";
import { useState, use, useEffect } from "react";
import { useGlobalContext } from "@/context/global-context";
import { EXPANDED_MARKETPLACE_ATHLETES } from "@athlete-forge/shared";
import { FundraisingCampaignWidget } from "@/features/athlete/components/fundraising-campaign";
import { MOCK_CAMPAIGNS } from "@/features/athlete/data/mock-campaigns";
import { Lock, Eye } from "lucide-react";
import { ConnectModal } from "@/features/scout/components/connect-modal";

// --- SCOUT ACCESS CONTROL ---
type ScoutPlan = 'guest' | 'free' | 'independent' | 'agency';

const REF_PLANS: Record<ScoutPlan, { label: string; level: number }> = {
    'guest': { label: 'Guest / Public', level: 0 },
    'free': { label: 'Scout: Free Tier', level: 1 },
    'independent': { label: 'Scout: Independent', level: 2 },
    'agency': { label: 'Scout: Agency / Club', level: 3 },
};

// Access Gate Component
const ScoutGate = ({
    plan,
    requiredLevel,
    children,
    blurIntensity = 'md',
    title = "Restricted Data"
}: {
    plan: ScoutPlan;
    requiredLevel: number;
    children: React.ReactNode;
    blurIntensity?: 'sm' | 'md' | 'lg' | 'xl';
    title?: string;
}) => {
    const currentLevel = REF_PLANS[plan].level;
    const isLocked = currentLevel < requiredLevel;

    if (!isLocked) return <>{children}</>;

    return (
        <div className="relative group overflow-hidden rounded-xl">
            {/* Blurry Content */}
            <div className={cn(
                "transition-all duration-300 pointer-events-none select-none",
                blurIntensity === 'sm' && "blur-sm",
                blurIntensity === 'md' && "blur-md",
                blurIntensity === 'lg' && "blur-lg",
                blurIntensity === 'xl' && "blur-xl"
            )}>
                {children}
            </div>

            {/* Lock Overlay */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-background/40 backdrop-blur-[2px] border border-white/10 rounded-xl">
                <div className="bg-background/80 backdrop-blur-md p-4 rounded-full border shadow-2xl mb-3 group-hover:scale-110 transition-transform">
                    <Lock className="w-6 h-6 text-primary" />
                </div>
                <h4 className="font-bold text-lg text-foreground mb-1">{title}</h4>
                <p className="text-xs text-muted-foreground mb-3 max-w-[200px] text-center">
                    Upgrade to <strong>{Object.values(REF_PLANS).find(p => p.level === requiredLevel)?.label}</strong> to view this data.
                </p>
                <button className="bg-primary text-primary-foreground px-4 py-1.5 rounded-full text-xs font-bold shadow-lg hover:bg-primary/90 transition-colors">
                    Unlock Access
                </button>
            </div>
        </div>
    );
};


// Mock Data for "Sarah Jenkins"
const MOCK_SARAH = {
    id: "mock-sarah-id", // Placeholder
    name: "Sarah Jenkins",
    username: "sarah-jenkins",
    sport: "Volleyball",
    affiliation: { name: "Pro Volleyball Federation (PVF)", slug: "pvf" },
    federation: { name: "USA Volleyball", slug: "usav" },
    position: "Outside Hitter",
    highestLevel: "National",
    location: "San Diego, CA",
    about: "Professional volleyball player competing in the PVF. 2x All-American at Stanford. Passionate about fitness, mental health, and growing the game of volleyball. Currently training for the 2028 Olympic cycle.",
    whatsapp: "15550123456", // Mock WhatsApp number
    languages: ["English", "Spanish", "German"], // Added languages
    socials: [
        { platform: "tiktok", handle: "@sarahj_volleyball", followers: "142K", link: "#" },
        { platform: "instagram", handle: "@sarah.volleyball", followers: "85.2K", link: "#" },
        { platform: "x", handle: "@sarah_j_vb", followers: "12.5K", link: "#" },
        { platform: "snapchat", handle: "@sarah.snap", followers: "45K", link: "#" },
        { platform: "whatsapp", handle: "Community", followers: "2K", link: "#" },
        { platform: "twitch", handle: "sarah_gaming", followers: "15K", link: "#" },
        { platform: "youtube", handle: "Sarah Vlogs", followers: "32K", link: "#" },
        { platform: "discord", handle: "Sarah's Squad", followers: "5K", link: "#" },
    ],
    // New Passport Data
    marketValue: {
        current: 450000,
        currency: "USD",
        history: [
            { date: "2021", value: 120000 },
            { date: "2022", value: 250000 },
            { date: "2023", value: 380000 },
            { date: "2024", value: 450000 },
        ],
        projected: 550000
    },
    contract: {
        status: "under_contract",
        clubName: "San Diego Mojo",
        expiryDate: "2025-05-30T00:00:00Z", // < 6 months from Dec 2024 = Critical/Red Badge
    },
    representation: {
        agentName: "Michael Ross",
        agencyName: "Apex Sports Management"
    },
    transferStats: {
        totalFees: 125000,
        count: 2
    },
    earnings: [
        { year: '2021', salary: 45000, sponsorship: 5000, content: 0 },
        { year: '2022', salary: 65000, sponsorship: 15000, content: 2000 },
        { year: '2023', salary: 95000, sponsorship: 40000, content: 15000 },
        { year: '2024', salary: 120000, sponsorship: 85000, content: 35000 },
    ],
    score: {
        total: 88,
        breakdown: {
            ranking: 92,
            matchImprovement: 85,
            biometrics: 89,
            injuries: 95,
            mental: 80,
            expenditure: 75,
            marketing: 88
        }
    },
    stats: [
        { label: "Vertical Jump", value: "32\"", trend: "+3%" },
        { label: "Spike Speed", value: "95 km/h", trend: "+5%" },
        { label: "Height", value: "6'1\"", trend: null },
    ],
    images: [
        "/sarah-hero-refresh.png", // Placeholder - we will use a gradient div for now if this fails
    ],
    career: [
        { team: "San Diego Mojo", role: "Outside Hitter", period: "2024 - Present", type: "current", icon: Trophy },
        { team: "Stanford University", role: "NCAA Div I Athlete", period: "2020 - 2024", type: "college", icon: GraduationCap },
        { team: "USA National Team", role: "Junior National Team", period: "2018 - 2020", type: "national", icon: Globe },
        { team: "Coast Volleyball Club", role: "Club Athlete", period: "2014 - 2020", type: "club", icon: BriefcaseBusiness }, // Added
    ],
    childhood: [ // Added
        { sport: "Track & Field", role: "High Jump / 400m", period: "2010 - 2014", icon: Footprints },
        { sport: "Karate", role: "Brown Belt", period: "2008 - 2012", icon: Swords },
    ],
    // Representation Data
    agency: {
        hasAgent: true,
        name: "Apex Sports Management",
        agentName: "Michael Ross",
        email: "m.ross@apex.com",
    },
    seeking: {
        isSeeking: true,
        roles: ["European Club Contract", "Apparel Sponsorship"],
    },
    medals: [
        { year: "2024", title: "State Gold", event: "Texas 6A Championship", type: "gold" },
        { year: "2023", title: "National Silver", event: "Junior Olympics", type: "silver" },
        { year: "2023", title: "Regional MVP", event: "Southwest Qualifier", type: "trophy" },
        { year: "2022", title: "District Gold", event: "Varsity League", type: "gold" },
        { year: "2021", title: "Best Newcomer", event: "High School Awards", type: "bronze" },
    ],
    recentActivity: [
        { type: "Training", title: "Plyometrics & Agility", date: "Today", value: "2h 30m" },
        { type: "Match", title: "vs. Texas Tech", date: "Yesterday", value: "Win 3-1" },
    ],
    teammates: [
        { name: "Emily Chen", role: "Setter", number: "4", image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=100&h=100" },
        { name: "Jessica Williams", role: "Libero", number: "12", image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=100&h=100" },
        { name: "Ashley Robinson", role: "Middle Blocker", number: "9", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100&h=100" },
        { name: "Jordan Lee", role: "Opposite", number: "15", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=100&h=100" },
    ],
    similarAthletes: [
        { name: "Mia Davis", team: "UCLA Bruins", score: 89, match: "98%", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=100&h=100" },
        { name: "Olivia Wilson", team: "Florida Gators", score: 87, match: "95%", image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=100&h=100" },
        { name: "Sophia Taylor", team: "Nebraska Huskers", score: 86, match: "92%", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&q=80&w=100&h=100" },
    ],
    events: [
        { id: '1', title: 'vs. Texas Longhorns', start_time: new Date(new Date().getFullYear(), 4, 15, 19, 0).toISOString(), type: 'match', location: 'Austin, TX' },
        { id: '2', title: 'Start of Season Training', start_time: new Date(new Date().getFullYear(), 3, 1, 9, 0).toISOString(), type: 'training', location: 'Training Center' },
        { id: '3', title: 'Championship Finals', start_time: new Date(new Date().getFullYear(), 5, 20, 18, 0).toISOString(), type: 'match', location: 'Neutral Ground' },
        { id: '4', title: 'Nike Appearance', start_time: new Date(new Date().getFullYear(), 4, 10, 14, 0).toISOString(), type: 'appearance', location: 'Nike Store' }
    ]
};

// Helper: Convert DB profile to UI format
const transformProfileCallback = (profile: any) => ({
    ...MOCK_SARAH, // Fallback to mock for missing fields
    id: profile.id,
    name: profile.full_name,
    username: profile.username,
    sport: profile.sport || "Athlete",
    location: profile.location || "Unknown",
    about: profile.bio || "No bio available.",
    images: profile.avatar_url ? [profile.avatar_url] : [],
    position: profile.role || "Athlete",
    score: { ...MOCK_SARAH.score, total: profile.athlete_metrics?.total_score || 0 }
});




export default function AthletePage({ params }: { params: Promise<{ username: string }> }) {
    const { username } = use(params);
    const { t, formatMoney } = useGlobalContext();
    const router = useRouter();
    const [athleteData, setAthleteData] = useState<any>(null); // Use any for quick prototype, refine later
    const [isLoading, setIsLoading] = useState(true);
    const [secretClicks, setSecretClicks] = useState(0);
    const [isAdminAuthOpen, setIsAdminAuthOpen] = useState(false);

    const handleSecretClick = () => {
        setSecretClicks(prev => prev + 1);
    };

    // Side effect for Admin redirection
    useEffect(() => {
        if (secretClicks >= 5) {
            setIsAdminAuthOpen(true);
            setSecretClicks(0); // Reset clicks immediately
        }
    }, [secretClicks]);



    // ... existing imports ...

    const [isSubscriptionModalOpen, setIsSubscriptionModalOpen] = useState(false);
    const [isCollaborateModalOpen, setIsCollaborateModalOpen] = useState(false);
    const [isConnectModalOpen, setIsConnectModalOpen] = useState(false);
    const [isFollowModalOpen, setIsFollowModalOpen] = useState(false);

    // Follow State
    const [isFollowing, setIsFollowing] = useState(false);
    const [activeChannels, setActiveChannels] = useState<string[]>(CHANNELS.map(c => c.id));
    const [notifications, setNotifications] = useState(false);



    // Scout Plan Access State (Demo only)
    const [scoutPlan, setScoutPlan] = useState<ScoutPlan>('agency'); // Default to full access for demo

    useEffect(() => {
        const fetchProfile = async () => {
            const cleanUsername = username.replace('@', '').toLowerCase();

            // 1. Check Static Mock (Sarah)
            if (cleanUsername === 'sarah-jenkins' || cleanUsername === 'sarah-jenkins') {
                setAthleteData(MOCK_SARAH);
                setIsLoading(false);
                return;
            }

            // 2. Check Expanded Mock Data
            const marketMatch = EXPANDED_MARKETPLACE_ATHLETES.find(a =>
                a.handle.toLowerCase().replace('@', '') === cleanUsername ||
                a.id === username
            );

            if (marketMatch) {
                // Transform Marketplace Item to Full Profile
                const fullProfile = {
                    ...MOCK_SARAH, // Inherit structure & defaults from Sarah
                    id: marketMatch.id,
                    name: marketMatch.name,
                    username: marketMatch.handle.replace('@', ''), // Display username without @
                    sport: marketMatch.sport,
                    position: Array.isArray(marketMatch.position) ? marketMatch.position[0] : marketMatch.position,
                    location: marketMatch.countryCode === 'US' ? 'United States' : `International (${marketMatch.countryCode})`,
                    about: `${marketMatch.name} is a ${marketMatch.level} ${marketMatch.sport} athlete competing in ${marketMatch.league || 'International Circuits'}. Known for ${marketMatch.classification} abilities.`,
                    images: [marketMatch.coverImage], // Use sport-specific cover
                    score: { ...MOCK_SARAH.score, total: Math.floor(70 + Math.random() * 25) }, // Randomize score slightly

                    // Override specific sections if needed
                    marketValue: {
                        ...MOCK_SARAH.marketValue,
                        current: Math.floor(Math.random() * 1000000) + 50000,
                        projected: Math.floor(Math.random() * 1200000) + 60000
                    },
                    contract: {
                        ...MOCK_SARAH.contract,
                        clubName: marketMatch.league || 'Free Agent',
                        status: Math.random() > 0.3 ? 'under_contract' : 'free_agent'
                    }
                };
                setAthleteData(fullProfile);
                setIsLoading(false);
                return;
            }

            // 3. Real Fetch (Supabase)
            try {
                const { getAthleteProfile } = await import("@/actions/get-profile");
                const realProfile = await getAthleteProfile(cleanUsername);

                if (realProfile) {
                    // Transform DB shape to UI shape
                    const transformed = {
                        ...MOCK_SARAH, // Defaults
                        id: realProfile.id,
                        name: realProfile.full_name,
                        username: realProfile.username,
                        sport: realProfile.sport || "Athlete",
                        location: realProfile.location || "Unknown Location",
                        images: realProfile.avatar_url ? [realProfile.avatar_url] : ["/sarah-hero-refresh.png"],
                        about: realProfile.bio || `Rising talent in ${realProfile.sport || 'sports'}.`,
                        position: realProfile.role || "Athlete",
                        score: {
                            ...MOCK_SARAH.score,
                            total: realProfile.metrics?.total_score ? Math.round(realProfile.metrics.total_score) : 0,
                            breakdown: {
                                ...MOCK_SARAH.score.breakdown,
                                ranking: realProfile.metrics?.ranking_score || 0,
                                matchImprovement: realProfile.metrics?.match_improvement || 0,
                            }
                        },
                        // Map Career Milestones if available, else Mock
                        career: realProfile.milestones?.length > 0
                            ? realProfile.milestones.map((m: any) => ({
                                team: m.organization || m.title,
                                role: m.title,
                                period: m.year ? `${m.year}` : "Past",
                                type: "club", // Generic fallback
                                icon: Trophy
                            }))
                            : MOCK_SARAH.career,
                        // Map Achievements/Medals
                        medals: realProfile.achievements?.length > 0
                            ? realProfile.achievements.map((a: any) => ({
                                year: a.date ? new Date(a.date).getFullYear().toString() : "Recent",
                                title: a.title,
                                event: a.competition_name || "Tournament",
                                type: a.type === "gold" ? "gold" : a.type === "silver" ? "silver" : "bronze"
                            }))
                            : MOCK_SARAH.medals
                    };

                    setAthleteData(transformed);
                } else {
                    setAthleteData(null);
                }
            } catch (e) {
                console.error("Profile Fetch Error:", e);
                setAthleteData(null);
            } finally {
                setIsLoading(false);
            }
        };
        fetchProfile();
    }, [username]);

    const handleFollowToggle = () => {
        if (!isFollowing) {
            setIsFollowing(true);
            setIsFollowModalOpen(true);
        } else {
            setIsFollowModalOpen(true);
        }
    };

    const handleUnfollow = () => {
        setIsFollowing(false);
        setIsFollowModalOpen(false);
        setActiveChannels(CHANNELS.map(c => c.id));
        setNotifications(false);
    };

    if (isLoading) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

    if (!athleteData) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                    <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                    <h1 className="text-3xl font-bold mb-2">Athlete Not Found</h1>
                    <p className="text-muted-foreground mb-6">The athlete profile for &quot;{username}&quot; could not be found.</p>
                    <Link href="/scout" className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors">
                        Back to Scout <ArrowRight className="w-4 h-4" />
                    </Link>
                </div>
            </div>
        );
    }

    // Alias for existing JSX using ATHLETE
    const ATHLETE = athleteData;

    return (
        <div className="min-h-screen bg-background pb-20 relative overflow-hidden">
            {/* Ambient Background Spotlights */}
            <div className="fixed inset-0 pointer-events-none">
                {/* Top Center "Spotlight" - Gold/Indigo blend */}
                <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[140%] h-[800px] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-indigo-500/10 via-background to-background opacity-70" />

                {/* Subtle Golden Glow for "Warmth/Welcoming" */}
                <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-full h-[600px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold-500/5 via-transparent to-transparent" />
            </div>

            {/* Navigation Bar */}
            {/* 1. Global Navigation (Always Visible) */}
            <MainNav />

            {/* --- SCOUT VIEW SWITCHER (DEMO CONTROL) --- */}
            <div className="fixed top-20 right-4 z-50 bg-black/80 backdrop-blur-md border border-white/10 p-2 rounded-xl shadow-2xl flex items-center gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-muted-foreground px-2">
                    <Eye className="w-4 h-4" />
                    <span className="hidden md:inline">View As:</span>
                </div>
                <div className="flex gap-1">
                    {(Object.keys(REF_PLANS) as ScoutPlan[]).map((plan) => (
                        <button
                            key={plan}
                            onClick={() => setScoutPlan(plan)}
                            className={cn(
                                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all border",
                                scoutPlan === plan
                                    ? "bg-primary text-primary-foreground border-primary shadow-[0_0_10px_rgba(249,115,22,0.4)]"
                                    : "bg-muted/20 text-muted-foreground border-transparent hover:bg-muted/40 hover:text-white"
                            )}
                        >
                            {plan === 'independent' ? 'Indep.' : plan.charAt(0).toUpperCase() + plan.slice(1)}
                        </button>
                    ))}
                </div>
            </div>


            <AthleteHero
                images={ATHLETE.images}
                athleteName={ATHLETE.name}
                onCollaborate={() => setIsCollaborateModalOpen(true)}
                isFollowing={isFollowing}
            />

            <div className="container px-4 mx-auto -mt-12 relative z-40">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    {/* LEFT COLUMN: Main Info Card */}
                    <div className="w-full md:w-80 shrink-0 space-y-6">
                        <div className="bg-card border rounded-2xl p-6 shadow-sm text-center relative overflow-hidden group">
                            {/* ... content remains same ... */}
                            <div className="w-32 h-32 mx-auto rounded-full border-4 border-background bg-muted overflow-hidden mb-4 shadow-lg relative z-10">
                                <img
                                    src={ATHLETE.avatar || "/sarah-avatar.png"}
                                    alt={ATHLETE.name}
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <h1 className="text-2xl font-bold">{ATHLETE.name}</h1>
                            <p className="text-primary font-medium">@{ATHLETE.username}</p>

                            <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm mt-2 mb-2">
                                <span className="flex items-center gap-1"><Trophy className="w-3 h-3" /> {ATHLETE.sport}</span>
                                <span>•</span>
                                <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {ATHLETE.location}</span>
                            </div>

                            {/* Languages */}
                            <div className="flex items-center justify-center gap-2 text-muted-foreground text-xs mb-6">
                                <Globe className="w-3 h-3" />
                                <span>{t('common.speaks')}: {ATHLETE.languages.join(", ")}</span>
                            </div>




                            <div className="mb-6">
                                <ProfileSocials socials={ATHLETE.socials} />
                            </div>


                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <button
                                    onClick={() => setIsSubscriptionModalOpen(true)}
                                    className="text-white py-2.5 rounded-xl font-bold text-sm hover:shadow-lg hover:scale-[1.02] transition-all shadow-md flex items-center justify-center gap-2 group/sub relative overflow-hidden"
                                    style={{ background: "linear-gradient(to right, #f59e0b, #ea580c)" }}
                                >
                                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover/sub:translate-y-0 transition-transform duration-300 pointer-events-none" />
                                    <Sparkles className="w-4 h-4 text-white group-hover/sub:rotate-12 transition-transform" />
                                    Subscribe
                                </button>
                                <button
                                    onClick={() => setIsCollaborateModalOpen(true)}
                                    className="border-2 border-primary/20 bg-primary/5 text-primary py-2.5 rounded-xl font-bold text-sm hover:bg-primary/10 hover:border-primary/50 transition-all flex items-center justify-center gap-2"
                                >
                                    <Handshake className="w-4 h-4" />
                                    Collaborate
                                </button>
                                <button
                                    onClick={() => {
                                        if (REF_PLANS[scoutPlan].level >= 2) {
                                            setIsConnectModalOpen(true);
                                        } else {
                                            // Trigger upgrade / lock UI
                                            // For demo, we might just alert or show a tool tip, 
                                            // but clearly indicating it's locked is key.
                                            alert("Upgrade to Independent or Agency plan to connect directly.");
                                        }
                                    }}
                                    className={cn(
                                        "py-2.5 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 border-2",
                                        REF_PLANS[scoutPlan].level >= 2
                                            ? "border-indigo-500/20 bg-indigo-500/5 text-indigo-400 hover:bg-indigo-500/10 hover:border-indigo-500/50"
                                            : "border-white/5 bg-white/5 text-muted-foreground opacity-60 cursor-not-allowed"
                                    )}
                                >
                                    {REF_PLANS[scoutPlan].level >= 2 ? (
                                        <Users className="w-4 h-4" />
                                    ) : (
                                        <Lock className="w-3 h-3" />
                                    )}
                                    Connect
                                </button>
                            </div>

                            {/* Connect Modal */}
                            <ConnectModal
                                isOpen={isConnectModalOpen}
                                onClose={() => setIsConnectModalOpen(false)}
                                athleteName={ATHLETE.name}
                                athleteId={ATHLETE.id}
                            />

                            <div className="text-left space-y-3 pt-6 border-t">
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Position</div>
                                    <div className="font-medium">{ATHLETE.position}</div>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Affiliation</div>
                                    <Link href={`/club/${ATHLETE.affiliation.slug}`} className="font-medium hover:text-primary hover:underline transition-colors block">
                                        {ATHLETE.affiliation.name}
                                    </Link>
                                </div>
                                <div>
                                    <div className="text-xs text-muted-foreground uppercase tracking-wider font-semibold mb-1">Federation</div>
                                    <Link href={`/federation/${ATHLETE.federation.slug}`} className="font-medium hover:text-primary hover:underline transition-colors block">
                                        {ATHLETE.federation.name}
                                    </Link>
                                </div>
                            </div>



                            <div className="absolute -top-20 -right-20 w-40 h-40 bg-secondary/30 blur-3xl rounded-full pointer-events-none group-hover:bg-secondary/50 transition-all duration-500" />
                        </div>


                        {/* About & Career (Moved to Sidebar) */}
                        <div className="bg-card border rounded-2xl p-6 shadow-sm group">
                            <div className="flex items-center justify-between mb-3">
                                <h3 className="font-bold text-lg">About</h3>
                                <button
                                    onClick={() => router.push('/forge/profile')}
                                    className="text-muted-foreground hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Pencil className="w-4 h-4" />
                                </button>
                            </div>
                            <p className="text-muted-foreground text-sm leading-relaxed">
                                {ATHLETE.about}
                            </p>
                        </div>

                        <div className="bg-card border rounded-2xl p-6 shadow-sm group">
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="font-bold text-lg flex items-center gap-2">
                                    <Briefcase className="w-5 h-5 text-primary" />
                                    Career History
                                </h3>
                                <button
                                    onClick={() => router.push('/forge/profile')}
                                    className="text-muted-foreground hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="relative border-l-2 border-muted ml-3 space-y-6 pl-6 pb-2">
                                {ATHLETE.career.map((item: any, i: number) => (
                                    <div key={i} className="relative">
                                        <div className={cn(
                                            "absolute -left-[31px] w-8 h-8 rounded-full border-4 border-background flex items-center justify-center",
                                            item.type === 'current' ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                                        )}>
                                            <item.icon className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-sm flex items-center gap-2">
                                                {item.team}
                                            </div>
                                            <div className="text-xs font-medium text-foreground/80">{item.role}</div>
                                            <div className="text-xs text-muted-foreground mt-0.5">{item.period}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Contact & Representation - GATED (Agency Level Required) */}
                        <ScoutGate plan={scoutPlan} requiredLevel={3} title="Contact & Representation" blurIntensity="lg">
                            <RepresentationCard agency={ATHLETE.agency} seeking={ATHLETE.seeking} />
                        </ScoutGate>

                        {/* Recent Activity / Live Pulse (Moved to Sidebar) */}
                        <UnifiedActivityFeed />

                        {/* Fan Support (Moved to Sidebar) */}
                        <FanSubscriptionManager hideControls athleteId={username} />
                    </div>



                    {/* RIGHT COLUMN: Content */}
                    <div className="flex-1 w-full space-y-6">

                        {/* ATHLETE PASSPORT (New) - PARTIALLY GATED */}
                        <div id="overview" className="mb-6 grid grid-cols-1 lg:grid-cols-3 gap-6 scroll-mt-36">
                            <div className="lg:col-span-2 space-y-6">
                                {/* Contract/Market Value - GATED (Independent Level Required) */}
                                <ScoutGate plan={scoutPlan} requiredLevel={2} title="Market Valuation & Contract" blurIntensity="md">
                                    <AthletePassport
                                        marketValue={ATHLETE.marketValue}
                                        contract={ATHLETE.contract}
                                        representation={ATHLETE.representation}
                                        transferStats={ATHLETE.transferStats}
                                    />
                                </ScoutGate>

                                {/* THE ATHLETE SCORE & RADAR CHART - GATED (Free Level Required) */}
                                <ScoutGate plan={scoutPlan} requiredLevel={1} title="Advanced Performance Analytics" blurIntensity="xl">
                                    <div id="score" className="bg-card border rounded-2xl p-6 md:p-8 relative overflow-hidden scroll-mt-36">
                                        <div className="flex flex-col md:flex-row items-center justify-between mb-8">
                                            <div>
                                                <h2 className="text-3xl font-bold flex items-center gap-2">
                                                    Athlete Score
                                                    <span className="text-sm font-normal text-muted-foreground bg-muted px-2 py-1 rounded-full border">Beta v1.0</span>
                                                </h2>
                                                <div className="flex flex-wrap items-center gap-2 mb-1">
                                                    <span className="bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider">
                                                        {ATHLETE.position}
                                                    </span>
                                                    {/* Achievement Badge */}
                                                    <span className={cn(
                                                        "flex items-center gap-1 border px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider",
                                                        ATHLETE.highestLevel === "International" ? "bg-purple-500/10 text-purple-600 border-purple-500/20" :
                                                            ATHLETE.highestLevel === "National" ? "bg-red-500/10 text-red-600 border-red-500/20" :
                                                                ATHLETE.highestLevel === "State" ? "bg-blue-500/10 text-blue-600 border-blue-500/20" : "bg-muted text-muted-foreground"
                                                    )}>
                                                        {ATHLETE.highestLevel === "International" && <Globe className="w-3 h-3" />}
                                                        {ATHLETE.highestLevel === "National" && <Award className="w-3 h-3" />}
                                                        {ATHLETE.highestLevel === "State" && <MapPin className="w-3 h-3" />}
                                                        {ATHLETE.highestLevel} Level
                                                    </span>
                                                </div>
                                                <p className="text-muted-foreground">Updated today based on 7 ecosystem variables.</p>
                                            </div>
                                            <div className="text-5xl font-black text-primary tracking-tighter mt-4 md:mt-0">
                                                {ATHLETE.score.total}
                                                <span className="text-lg text-muted-foreground font-medium ml-1">/100</span>
                                            </div>
                                        </div>

                                        {/* Radar Chart */}
                                        <div className="w-full flex justify-center py-4 bg-muted/10 rounded-xl border">
                                            <AthleteRadarChart scores={ATHLETE.score.breakdown} />
                                        </div>
                                    </div>
                                </ScoutGate>
                            </div>
                            <div>
                                <div className="space-y-6">
                                    <CareerEarningsChart data={ATHLETE.earnings} />
                                    <FundraisingCampaignWidget campaigns={MOCK_CAMPAIGNS} athleteId={username} />
                                </div>
                            </div>
                        </div>




                        {/* DATA INGESTION LAYER */}
                        <div id="performance" className="space-y-6 mb-6 scroll-mt-36">
                            {/* Row 1: The Forge (Calendar) - Full Width for better visibility */}
                            <TrainingForge enableLiveTracker={false} />

                            {/* Season Schedule */}
                            <SeasonCalendar events={ATHLETE.events} />


                            {/* Row 2: Performance & Biometrics */}
                            <div className="grid md:grid-cols-2 gap-6">
                                <PerformanceLog />
                                <BiometricHub />
                            </div>
                        </div>

                        {/* WORKLOAD ANALYTICS (Full Width) */}
                        <div id="workload" className="mb-6 scroll-mt-36">
                            <WorkloadAnalytics />
                        </div>

                        <div className="mb-6">
                            <KeyStatsCompliance />
                        </div>

                        {/* Activity & Media */}
                        {/* Activity & Media - FULL WIDTH */}
                        <div id="community" className="mb-6 scroll-mt-36">
                            <AchievementVault />
                        </div>

                        {/* Commerce / Shop Module (Full Width) */}
                        <div id="shop" className="mb-6 scroll-mt-36">
                            <CommerceShowcase />
                        </div>

                        {/* SOCIAL GRAPH: Teammates & Similar Athletes */}
                        <div id="network" className="grid md:grid-cols-2 gap-6 scroll-mt-36">
                            {/* Teammates */}
                            <div className="bg-card border rounded-2xl p-6 group">
                                <div className="flex items-center justify-between mb-4">
                                    <h3 className="font-bold text-lg flex items-center gap-2">
                                        <Users className="w-5 h-5 text-primary" />
                                        Teammates
                                    </h3>
                                    <button className="text-muted-foreground hover:text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Settings className="w-4 h-4" />
                                    </button>
                                </div>
                                <div className="space-y-4">
                                    {ATHLETE.teammates.map((teammate: any, i: number) => (
                                        <div key={i} className="flex items-center gap-3 group cursor-pointer">
                                            <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
                                                <img src={teammate.image} alt={teammate.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-semibold text-sm group-hover:text-primary transition-colors">{teammate.name}</div>
                                                <div className="text-xs text-muted-foreground">{teammate.role} • #{teammate.number}</div>
                                            </div>
                                            <div className="flex gap-2">
                                                <button className="text-xs bg-muted hover:bg-muted/80 text-muted-foreground px-2 py-1.5 rounded font-medium transition-colors">
                                                    View
                                                </button>
                                                <button className="text-xs bg-primary/10 text-primary hover:bg-primary/20 px-3 py-1.5 rounded-full font-bold transition-colors flex items-center gap-1">
                                                    <UserPlus className="w-3 h-3" />
                                                    Follow
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Similar Athletes */}
                            <div className="bg-card border rounded-2xl p-6 relative overflow-hidden">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-3xl rounded-full pointer-events-none" />
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                    <Sparkles className="w-5 h-5 text-amber-500" />
                                    Similar Athletes
                                </h3>
                                <div className="space-y-4">
                                    {ATHLETE.similarAthletes.map((athlete: any, i: number) => (
                                        <Link
                                            key={i}
                                            href={`/athlete/${athlete.name.toLowerCase().replace(/\s+/g, '')}`}
                                            className="flex items-center gap-3 group cursor-pointer block hover:bg-muted/50 p-2 -mx-2 rounded-xl transition-colors"
                                        >
                                            <div className="w-10 h-10 rounded-full bg-muted overflow-hidden ring-2 ring-transparent group-hover:ring-primary/20 transition-all">
                                                <img src={athlete.image} alt={athlete.name} className="w-full h-full object-cover" />
                                            </div>
                                            <div className="flex-1">
                                                <div className="font-semibold text-sm group-hover:text-primary transition-colors">{athlete.name}</div>
                                                <div className="text-xs text-muted-foreground">{athlete.team}</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="font-black text-sm text-primary">{athlete.score}</div>
                                                <div className="text-[10px] font-bold text-green-600 bg-green-500/10 px-1.5 py-0.5 rounded-full">{athlete.match}</div>
                                            </div>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>



                    <FanSubscriptionModal
                        isOpen={isSubscriptionModalOpen}
                        onClose={() => setIsSubscriptionModalOpen(false)}
                        athleteId={username}
                    />
                    {/* Collaboration Modal */}
                    <CollaborationModal
                        isOpen={isCollaborateModalOpen}
                        onClose={() => setIsCollaborateModalOpen(false)}
                        athleteName={ATHLETE.name}
                        athleteId={ATHLETE.id}
                    />

                    {/* Smart Follow Modal */}
                    <SmartFollowModal
                        isOpen={isFollowModalOpen}
                        onClose={() => setIsFollowModalOpen(false)}
                        activeChannels={activeChannels}
                        onUpdateChannels={setActiveChannels}
                        onUnfollow={handleUnfollow}
                    />
                </div>


                {/* Global Footer with Admin Trigger */}
                <footer className="mt-20 py-8 border-t text-center space-y-2">
                    <div className="flex items-center justify-center gap-2 text-muted-foreground/40 text-sm font-medium">
                        <Trophy className="w-4 h-4" />
                        <span>AthleteForge Inc. &copy; 2024</span>
                    </div>
                    <div
                        onClick={handleSecretClick}
                        className="text-[10px] text-muted-foreground/20 font-mono select-none cursor-default hover:text-red-500/50 transition-colors"
                    >
                        v1.0.4-beta {secretClicks > 0 && `(${secretClicks})`}
                    </div>
                </footer>

                <AdminAuthModal
                    isOpen={isAdminAuthOpen}
                    onClose={() => setIsAdminAuthOpen(false)}
                />
            </div>
        </div >
    );
}
