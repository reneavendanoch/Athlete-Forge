"use client";

import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Heart, MessageCircle, Share2, Play, Bookmark, MoreHorizontal,
    Zap, Award, TrendingUp, Users, Search, Bell, Flame
} from "lucide-react";

export default function FanHubLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-pink-500/30">
            {/* Background effects */}
            <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/20 via-black to-black pointer-events-none" />

            <MainNav className="border-b border-white/5 bg-black/80 backdrop-blur-md sticky top-0 z-50" theme="dark" />

            <div className="container mx-auto px-4 py-8 flex gap-8">
                {/* LEFT SIDEBAR - Navigation & Profile */}
                <div className="hidden lg:block w-64 shrink-0 space-y-8 sticky top-24 h-fit">
                    <div className="bg-[#0f0f0f] rounded-2xl p-6 border border-white/10">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-indigo-500 p-[2px]">
                                <div className="w-full h-full rounded-full bg-black overflow-hidden">
                                    <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=200" alt="User" className="w-full h-full object-cover" />
                                </div>
                            </div>
                            <div>
                                <h3 className="font-bold text-white">Alex Fanatic</h3>
                                <div className="flex items-center gap-1 text-xs text-yellow-500">
                                    <Award className="w-3 h-3 fill-current" />
                                    <span>Gold Member</span>
                                </div>
                            </div>
                        </div>
                        <div className="space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-400">Fan Points</span>
                                <span className="text-white font-mono font-bold">12,450</span>
                            </div>
                            <div className="w-full bg-white/10 rounded-full h-1.5">
                                <div className="bg-pink-500 h-1.5 rounded-full w-[70%]" />
                            </div>
                            <p className="text-[10px] text-zinc-500 text-right">350 pts to Platinum</p>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        <NavItem href="/fans" icon={Flame} label="Viral Feed" active={pathname === '/fans'} />
                        <NavItem href="/fans/athletes" icon={Users} label="My Athletes" active={pathname === '/fans/athletes'} />
                        <NavItem href="/fans/saved" icon={Bookmark} label="Saved Collections" active={pathname === '/fans/saved'} />
                        <NavItem href="/fans/challenges" icon={Zap} label="Fan Challenges" active={pathname === '/fans/challenges'} />
                    </nav>

                    <div className="bg-gradient-to-br from-indigo-900/50 to-pink-900/50 rounded-2xl p-6 border border-white/10">
                        <h4 className="font-bold text-white mb-2">Upgrade to VIP</h4>
                        <p className="text-sm text-zinc-300 mb-4 leading-relaxed">Get exclusive access to locker room cams and signed merch drops.</p>
                        <button className="w-full py-2 bg-white text-black font-bold rounded-lg text-sm hover:scale-105 transition-transform">
                            Join the Inner Circle
                        </button>
                    </div>
                </div>

                {/* MAIN CONTENT AREA */}
                {children}

                {/* RIGHT SIDEBAR - Trending */}
                <div className="hidden xl:block w-80 shrink-0 space-y-8 sticky top-24 h-fit">
                    <div className="bg-[#0f0f0f] rounded-2xl p-6 border border-white/10">
                        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                            <TrendingUp className="w-5 h-5 text-pink-500" />
                            Trending Now
                        </h3>
                        <div className="space-y-4">
                            <TrendingItem rank={1} topic="#TransferDeadline" posts="1.2M posts" />
                            <TrendingItem rank={2} topic="Real Madrid" posts="850K posts" />
                            <TrendingItem rank={3} topic="#WorldCup2026" posts="620K posts" />
                            <TrendingItem rank={4} topic="Golden Boy" posts="410K posts" />
                        </div>
                    </div>

                    <div className="bg-[#0f0f0f] rounded-2xl p-6 border border-white/10">
                        <h3 className="font-bold text-white mb-4 flex items-center gap-2">
                            <Users className="w-5 h-5 text-indigo-500" />
                            Who to Follow
                        </h3>
                        <div className="space-y-4">
                            <FollowSuggestion name="Jude Bellingham" handle="@judeb" img="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200" />
                            <FollowSuggestion name="Vinicius Jr" handle="@vinijr" img="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200" />
                            <FollowSuggestion name="Erling Haaland" handle="@erling" img="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200" />
                        </div>
                    </div>
                </div>
            </div>

            <SiteFooter />
        </div>
    );
}

function NavItem({ icon: Icon, label, active, href }: { icon: any, label: string, active?: boolean, href: string }) {
    return (
        <Link href={href} className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all ${active ? 'bg-white text-black font-bold' : 'text-zinc-400 hover:bg-white/5 hover:text-white'}`}>
            <Icon className={`w-5 h-5 ${active ? 'fill-current' : ''}`} />
            {label}
        </Link>
    )
}

function TrendingItem({ rank, topic, posts }: any) {
    return (
        <div className="flex items-center justify-between group cursor-pointer">
            <div className="flex gap-4">
                <span className="text-zinc-600 font-mono text-sm">{rank}</span>
                <div>
                    <h4 className="text-white font-bold text-sm group-hover:text-pink-500 transition-colors">{topic}</h4>
                    <p className="text-xs text-zinc-500">{posts}</p>
                </div>
            </div>
            <MoreHorizontal className="w-4 h-4 text-zinc-600 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
    )
}

function FollowSuggestion({ name, handle, img }: any) {
    return (
        <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-zinc-800 overflow-hidden">
                    <img src={img} alt={name} className="w-full h-full object-cover" />
                </div>
                <div>
                    <h4 className="text-white text-sm font-bold leading-tight">{name}</h4>
                    <p className="text-xs text-zinc-500">{handle}</p>
                </div>
            </div>
            <button className="px-3 py-1.5 bg-white text-black text-xs font-bold rounded-lg hover:bg-zinc-200 transition-colors">
                Follow
            </button>
        </div>
    )
}
