"use client";

import { Search, MapPin, ArrowRight, Play, TrendingUp, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function ImmersiveHero() {
    const router = useRouter();
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div className="relative h-[85vh] min-h-[600px] w-full overflow-hidden flex items-center justify-center">
            {/* Background Layer - Video Placeholder */}
            <div
                className="absolute inset-0 bg-black"
                style={{
                    transform: `translateY(${scrollY * 0.5}px)`, // Parallax effect
                }}
            >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-transparent via-black/60 to-black z-10" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent z-10" />

                {/* Animated Grid / Tech Overlay */}
                <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:50px_50px] [perspective:1000px] [transform:rotateX(60deg)_translateY(-100px)_scale(2)]" />

                {/* Mock Video Background - In production, use <video> */}
                <img
                    src="https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2070&auto=format&fit=crop"
                    alt="Athlete Action"
                    className="w-full h-full object-cover opacity-60"
                />
            </div>

            {/* Content Layer */}
            <div className="relative z-20 text-center px-4 max-w-5xl mx-auto space-y-8">

                {/* Badge */}
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider animate-in fade-in slide-in-from-bottom-4 duration-700">
                    <TrendingUp className="w-3 h-3" />
                    The Future of NIL & Sponsorship
                </div>

                {/* Main Headline */}
                <h1 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter text-white animate-in fade-in slide-in-from-bottom-6 duration-700 delay-100 drop-shadow-2xl">
                    UNLEASH <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-orange-500 to-amber-500">
                        YOUR LEGACY
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 delay-200">
                    Connect directly with the world's elite athletes. <br className="hidden md:block" />
                    Access exclusive gear, training insights, and sponsorship opportunities.
                </p>

                {/* Command Center / Search */}
                <div className="max-w-xl mx-auto mt-8 relative group animate-in fade-in zoom-in-50 duration-700 delay-300">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary to-orange-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
                    <div className="relative flex items-center bg-background/80 backdrop-blur-xl border border-white/10 p-2 rounded-xl shadow-2xl">
                        <Search className="w-5 h-5 text-muted-foreground ml-3" />
                        <Input
                            placeholder="Search athletes, sports, or clubs..."
                            className="border-none bg-transparent focus-visible:ring-0 text-lg placeholder:text-muted-foreground/50 h-12"
                        />
                        <Button size="lg" className="rounded-lg font-bold px-8 shadow-lg shadow-primary/25">
                            Explore
                        </Button>
                    </div>

                    {/* Quick Chips */}
                    <div className="flex justify-center gap-2 mt-4 text-xs font-medium text-muted-foreground/60">
                        <span>Trending:</span>
                        <button className="hover:text-primary transition-colors">#Volleyball</button>
                        <button className="hover:text-primary transition-colors">#NILDeals</button>
                        <button className="hover:text-primary transition-colors">#TrainingForge</button>
                    </div>
                </div>

                {/* Secondary Action */}
                <div className="pt-8 animate-in fade-in slide-in-from-bottom-10 duration-700 delay-500">
                    <button
                        onClick={() => {
                            const el = document.getElementById('marketplace');
                            el?.scrollIntoView({ behavior: 'smooth' });
                        }}
                        className="group flex flex-col items-center gap-2 text-muted-foreground hover:text-white transition-colors"
                    >
                        <span className="text-xs font-bold tracking-widest uppercase">Start Browsing</span>
                        <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:border-primary/50 group-hover:bg-primary/10 transition-all">
                            <ArrowRight className="w-4 h-4 rotate-90 group-hover:translate-y-1 transition-transform" />
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
}
