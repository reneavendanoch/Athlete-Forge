"use client";

import { CheckCircle2, Star, UserPlus } from "lucide-react";

const FOLLOWING = [
    { name: "Neymar Jr", handle: "@neymarjr", club: "Al Hilal", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=200", isVerified: true },
    { name: "LeBron James", handle: "@kingjames", club: "Lakers", img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?q=80&w=200", isVerified: true },
    { name: "Serena W.", handle: "@serenawilliams", club: "Tennis", img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=200", isVerified: true },
    { name: "C. Ronaldo", handle: "@cristiano", club: "Al Nassr", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200", isVerified: true },
    // Add more mock data...
];

const SUGGESTED = [
    { name: "Jude Bellingham", handle: "@judeb", club: "Real Madrid", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200", isVerified: true },
    { name: "Max Verstappen", handle: "@maxv", club: "Red Bull Racing", img: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=200", isVerified: true },
    { name: "Coco Gauff", handle: "@cocogauff", club: "Tennis", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=200", isVerified: true },
];

export default function MyAthletesPage() {
    return (
        <div className="flex-1 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div>
                <h2 className="text-2xl font-bold mb-6">Following</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {FOLLOWING.map((athlete, i) => (
                        <AthleteCard key={i} {...athlete} isFollowing />
                    ))}
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold mb-6">Suggested for You</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {SUGGESTED.map((athlete, i) => (
                        <AthleteCard key={i} {...athlete} />
                    ))}
                </div>
            </div>
        </div>
    );
}

function AthleteCard({ name, handle, club, img, isVerified, isFollowing }: any) {
    return (
        <div className="bg-[#0f0f0f] border border-white/10 rounded-xl p-4 flex items-center gap-4 hover:border-white/20 transition-colors group">
            <div className="w-16 h-16 rounded-full bg-zinc-800 overflow-hidden shrink-0">
                <img src={img} alt={name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 overflow-hidden">
                <div className="flex items-center gap-1 mb-0.5">
                    <h4 className="font-bold text-white truncate">{name}</h4>
                    {isVerified && <CheckCircle2 className="w-3 h-3 text-blue-500 fill-current" />}
                </div>
                <p className="text-xs text-zinc-400 truncate">{handle}</p>
                <p className="text-xs text-zinc-500 mt-1">{club}</p>
            </div>
            <button className={`p-2 rounded-full transition-colors ${isFollowing ? 'bg-white/10 text-white hover:bg-red-500/20 hover:text-red-500' : 'bg-white text-black hover:bg-zinc-200'}`}>
                {isFollowing ? <Star className="w-5 h-5 fill-current" /> : <UserPlus className="w-5 h-5" />}
            </button>
        </div>
    )
}
