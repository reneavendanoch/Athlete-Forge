"use client";

import { GlobalPulse } from "@/components/fan/global-pulse";
import { NexusHero } from "@/components/fan/nexus-hero";
import { BentoGrid } from "@/components/fan/bento-grid";
import { StoreHero } from "@/components/fan/store-hero";
import { StoreGrid } from "@/components/fan/store-grid";
import { IdolDock } from "@/components/fan/idol-dock";
import { NexusSidebar } from "@/components/fan/nexus-sidebar";
import { NexusEngine } from "@/lib/fan/nexus-engine";
import { Search, Hexagon, Bell, LogOut, User, Settings, CheckCircle2, MessageSquare, AlertCircle } from "lucide-react";
import { useState, useMemo } from "react";
import { SubscriptionModal } from "@/components/fan/subscription-modal";
import { IdolConnect } from "@/components/fan/idol-connect";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";

// Mock Notifications
const MOCK_NOTIFICATIONS = [
    { id: 1, title: "Price Drop Alert", desc: "LeBron Jersey is now 20% off", time: "2m ago", type: "offer", read: false },
    { id: 2, title: "New Message", desc: "Fan Club: 'Game Day meet at...'", time: "1h ago", type: "message", read: false },
    { id: 3, title: "System Update", desc: "Nexus v2.4 is live", time: "1d ago", type: "system", read: true },
];

export default function FanNexusPage() {
    const [activeSport, setActiveSport] = useState('all');
    const [activeCategory, setActiveCategory] = useState('all');
    const [isSubModalOpen, setIsSubModalOpen] = useState(false);
    const [selectedIdolId, setSelectedIdolId] = useState<string | null>(null);
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
    const router = useRouter();

    const handleSignOut = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push("/login");
        router.refresh();
    };

    const unreadCount = notifications.filter(n => !n.read).length;
    const markAsRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));

    // Fetch dynamic content based on filters
    // Fetch dynamic content based on filters
    const feedItems = useMemo(() => {
        return NexusEngine.getPersonalizedFeed(activeSport, activeCategory);
    }, [activeSport, activeCategory]);

    // Fetch store items if relevant
    const storeItems = useMemo(() => {
        return NexusEngine.getStoreItems(activeSport);
    }, [activeSport]);

    // Determine View Mode
    const isStoreMode = activeCategory === 'merch';

    return (
        <div className="min-h-screen bg-[#0f111a] text-white selection:bg-indigo-500 selection:text-white relative overflow-x-hidden">

            {/* Ambient Background - Lighter/Clearer */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#13141f] to-slate-900" />
                <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-500/15 rounded-full blur-[120px] mix-blend-screen animate-pulse duration-10000" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-blue-500/15 rounded-full blur-[100px] mix-blend-screen" />
            </div>

            {/* Minimal Header for Utility */}
            <header className="fixed top-0 left-0 right-0 z-40 px-6 h-16 flex items-center justify-between pointer-events-none">
                {/* Logo Area */}
                <div className="bg-black/80 backdrop-blur-md border border-white/10 rounded-full px-4 py-2 flex items-center gap-2 pointer-events-auto cursor-pointer" onClick={() => window.location.reload()}>
                    <Hexagon className="w-5 h-5 text-white" />
                    <span className="font-black tracking-tight text-sm">ATHLETE FORGE</span>
                </div>

                {/* Omni-Search */}
                <div className="pointer-events-auto w-full max-w-md mx-6">
                    <div className="relative group">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 group-hover:text-white transition-colors" />
                        <input
                            type="text"
                            placeholder="Find athletes, events, clubs..."
                            className="w-full h-10 bg-black/50 backdrop-blur-md border border-white/10 rounded-full pl-10 pr-4 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/40 focus:bg-black/80 transition-all font-medium"
                        />
                    </div>
                </div>

                {/* User Utility - Split Actions */}
                <div className="flex items-center gap-4 pointer-events-auto">

                    {/* Notifications */}
                    <Popover>
                        <PopoverTrigger asChild>
                            <button
                                onClick={markAsRead}
                                className="relative p-2 rounded-full bg-black/40 hover:bg-white/10 border border-white/10 transition-colors text-white/70 hover:text-white group"
                            >
                                <Bell className="w-5 h-5 transition-transform group-hover:rotate-12" />
                                {unreadCount > 0 && (
                                    <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-black animate-pulse" />
                                )}
                            </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 p-0 bg-[#0a0a0a] border-white/10 text-white" align="end">
                            <div className="p-4 border-b border-white/10 flex justify-between items-center">
                                <h4 className="font-bold text-sm">Notifications</h4>
                                <span className="text-xs text-white/40">{unreadCount} new</span>
                            </div>
                            <ScrollArea className="h-[300px]">
                                <div className="divide-y divide-white/10">
                                    {notifications.map((note) => (
                                        <div key={note.id} className="p-4 hover:bg-white/5 transition-colors flex gap-3 group/item">
                                            <div className="mt-1">
                                                {note.type === 'offer' && <AlertCircle className="w-4 h-4 text-yellow-500" />}
                                                {note.type === 'message' && <MessageSquare className="w-4 h-4 text-blue-500" />}
                                                {note.type === 'system' && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                                            </div>
                                            <div className="flex-1 space-y-1">
                                                <p className="text-sm font-bold leading-none group-hover/item:text-blue-400 transition-colors">{note.title}</p>
                                                <p className="text-xs text-white/50">{note.desc}</p>
                                                <p className="text-[10px] text-white/30 pt-1">{note.time}</p>
                                            </div>
                                            {!note.read && <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5" />}
                                        </div>
                                    ))}
                                </div>
                            </ScrollArea>
                        </PopoverContent>
                    </Popover>

                    {/* Wallet Trigger */}
                    <div
                        onClick={() => setIsSubModalOpen(true)}
                        className="bg-black/80 backdrop-blur-md border border-white/10 rounded-full py-1.5 px-4 flex items-center gap-2 cursor-pointer hover:bg-white/10 hover:border-white/30 transition-all group active:scale-95"
                    >
                        <span className="text-xs font-bold text-white/60 group-hover:text-white transition-colors">$124.50</span>
                    </div>

                    {/* Avatar Dropdown */}
                    <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center font-bold text-xs ring-2 ring-black border border-white/10 cursor-pointer hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-indigo-500/20 text-white">
                                JD
                            </div>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent className="w-56 bg-[#0a0a0a] border-white/10 text-white mr-4" align="end">
                            <DropdownMenuLabel>
                                <div className="flex flex-col space-y-1">
                                    <p className="text-sm font-bold">John Doe</p>
                                    <p className="text-xs text-white/40">Fan Tier: Platinum</p>
                                </div>
                            </DropdownMenuLabel>
                            <DropdownMenuSeparator className="bg-white/10" />
                            <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer" onClick={() => setIsSubModalOpen(true)}>
                                <User className="mr-2 h-4 w-4" />
                                <span>My Subscriptions</span>
                            </DropdownMenuItem>
                            <DropdownMenuItem className="focus:bg-white/10 focus:text-white cursor-pointer">
                                <Settings className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </DropdownMenuItem>
                            <DropdownMenuSeparator className="bg-white/10" />
                            <DropdownMenuItem onClick={handleSignOut} className="text-red-500 focus:text-red-500 focus:bg-red-500/10 cursor-pointer">
                                <LogOut className="mr-2 h-4 w-4" />
                                <span>Sign Out</span>
                            </DropdownMenuItem>
                        </DropdownMenuContent>
                    </DropdownMenu>
                </div>
            </header>

            {/* Global Pulse Ticker */}
            <div className="fixed top-20 left-6 right-6 z-30 pointer-events-none">
                <div className="max-w-[1800px] mx-auto pointer-events-auto rounded-xl overflow-hidden shadow-2xl shadow-black/50">
                    <GlobalPulse />
                </div>
            </div>

            {/* Navigation Sidebar */}
            <NexusSidebar
                activeSport={activeSport}
                onSportChange={setActiveSport}
                activeCategory={activeCategory}
                onCategoryChange={setActiveCategory}
            />

            {/* Scrollable Content Area */}
            <main className="relative z-10 pt-36 pb-32 px-6 pl-24 transition-all">
                <div className="max-w-[1800px] mx-auto space-y-4">
                    {/* Hero is also aware of context slightly via pass-through props if needed, for now kept global */}
                    {isStoreMode ? (
                        <>
                            <StoreHero drops={storeItems} />
                            <div className="pb-4 border-b border-white/5 mb-4 flex items-center gap-4">
                                <h2 className="text-xl font-bold">The Vault</h2>
                                <div className="bg-white/5 px-2 py-0.5 rounded text-xs text-white/50">{storeItems.length} items</div>
                            </div>
                            <StoreGrid products={storeItems} />
                        </>
                    ) : (
                        <>
                            <NexusHero />
                            <div className="pb-4 border-b border-white/5 mb-4 flex items-center gap-4">
                                <h2 className="text-xl font-bold">
                                    {activeSport === 'all' ? 'Your Feed' : activeSport.charAt(0).toUpperCase() + activeSport.slice(1)}
                                    {activeCategory !== 'all' && <span className="text-white/40"> • {activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)}</span>}
                                </h2>
                                <div className="bg-white/5 px-2 py-0.5 rounded text-xs text-white/50">{feedItems.length} items</div>
                            </div>
                            <BentoGrid items={feedItems} />
                        </>
                    )}
                </div>
            </main>

            {/* Floating Dock */}
            <IdolDock onSelectIdol={setSelectedIdolId} />

            {/* Background Ambient Glow */}
            <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-indigo-900/20 blur-[120px] rounded-full -z-10 pointer-events-none mix-blend-screen" />
            <div className="fixed bottom-0 right-0 w-[800px] h-[600px] bg-purple-900/10 blur-[100px] rounded-full -z-10 pointer-events-none mix-blend-screen" />

            {/* Subscription Modal */}
            <SubscriptionModal isOpen={isSubModalOpen} onClose={() => setIsSubModalOpen(false)} />

            {/* Idol Connect Modal */}
            <IdolConnect
                idolId={selectedIdolId || ''}
                isOpen={!!selectedIdolId}
                onClose={() => setSelectedIdolId(null)}
            />

        </div>
    );
}
