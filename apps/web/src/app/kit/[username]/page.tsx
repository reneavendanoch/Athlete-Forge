"use client";

import { use, useEffect, useState } from "react";
import { Download, Play, Trophy, MapPin, Mail, Phone, ExternalLink, ArrowRight, GraduationCap, Globe, BriefcaseBusiness, Footprints, Swords, Medal } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { jsPDF } from "jspdf";

// Full Rich Mock Data
const MOCK_SARAH = {
    id: "mock-sarah-id",
    name: "Sarah Jenkins",
    username: "sarah-jenkins",
    sport: "Volleyball",
    position: "Outside Hitter",
    height: "6'1\"",
    location: "San Diego, CA",
    about: "Professional volleyball player competing in the PVF. 2x All-American at Stanford. Passionate about fitness, mental health, and growing the game of volleyball. Currently training for the 2028 Olympic cycle.",
    stats: [
        { label: "Vertical Jump", value: "32\"", trend: "+3%" },
        { label: "Spike Speed", value: "95 km/h", trend: "+5%" },
        { label: "Reach", value: "10'2\"", trend: null },
        { label: "Attack Eff", value: ".325", trend: "+12%" },
    ],
    // Career History from AthletePage
    career: [
        { team: "San Diego Mojo", role: "Outside Hitter", period: "2024 - Present", type: "current", icon: Trophy },
        { team: "Stanford University", role: "NCAA Div I Athlete", period: "2020 - 2024", type: "college", icon: GraduationCap },
        { team: "USA National Team", role: "Junior National Team", period: "2018 - 2020", type: "national", icon: Globe },
        { team: "Coast Volleyball Club", role: "Club Athlete", period: "2014 - 2020", type: "club", icon: BriefcaseBusiness },
    ],
    contact: {
        email: "m.ross@apex.com",
        phone: "+1 (555) 000-0000",
        agent: "Michael Ross | Apex Sports Mgmt"
    },
    highlights: [
        { id: 1, title: "Season Highlights 2024", duration: "3:45", thumbnail: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?q=80&w=1907&auto=format&fit=crop" },
        { id: 2, title: "vs. Texas (Full Match)", duration: "1:12:00", thumbnail: "https://images.unsplash.com/photo-1596464716127-f9a847e04368?q=80&w=2080&auto=format&fit=crop" }
    ]
};

export default function MediaKitPage({ params }: { params: Promise<{ username: string }> }) {
    const { username } = use(params);
    const [isPlaying, setIsPlaying] = useState(false);

    // Auth State
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loginForm, setLoginForm] = useState({ user: '', pass: '' });
    const [error, setError] = useState(false);

    // In a real app, we'd fetch the athlete data + the specific kit configuration here
    const athlete = MOCK_SARAH; // Use the rich data

    // PDF Generation
    const handleDownloadPDF = () => {
        const doc = new jsPDF();

        // Brand Colors (Dark: 0,0,0 / Primary: 255, 69, 0 roughly, but let's use standard black/grey)

        // Header
        doc.setFontSize(24);
        doc.setFont("helvetica", "bold");
        doc.text(athlete.name, 20, 20);

        doc.setFontSize(14);
        doc.setFont("helvetica", "normal");
        doc.setTextColor(100);
        doc.text(`${athlete.sport} | ${athlete.position}`, 20, 30);
        doc.text(athlete.location, 20, 38);

        // Divider
        doc.setDrawColor(200);
        doc.line(20, 45, 190, 45);

        // About
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.setTextColor(0);
        doc.text("Professional Bio", 20, 55);

        doc.setFontSize(11);
        doc.setFont("helvetica", "normal");
        const splitBio = doc.splitTextToSize(athlete.about, 170);
        doc.text(splitBio, 20, 65);

        let yPos = 65 + (splitBio.length * 5) + 10;

        // Stats Grid
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.text("Key Metrics", 20, yPos);
        yPos += 10;

        doc.setFontSize(12);
        doc.setFont("helvetica", "normal");
        athlete.stats.forEach((stat) => {
            doc.text(`${stat.label}: ${stat.value}`, 20, yPos);
            yPos += 7;
        });

        yPos += 10;

        // Career History
        doc.setFontSize(16);
        doc.setFont("helvetica", "bold");
        doc.text("Career History", 20, yPos);
        yPos += 10;

        athlete.career.forEach((item) => {
            doc.setFontSize(12);
            doc.setFont("helvetica", "bold");
            doc.text(item.team, 20, yPos);

            doc.setFontSize(10);
            doc.setFont("helvetica", "normal");
            doc.text(`${item.role} (${item.period})`, 20, yPos + 5);

            yPos += 15;
        });

        // Footer / Contact
        doc.setDrawColor(200);
        doc.line(20, 250, 190, 250);
        doc.setFontSize(10);
        doc.text(`Contact: ${athlete.contact.agent} | ${athlete.contact.email}`, 20, 260);
        doc.text(`Generated via AthleteForge Media Kit`, 20, 265);

        doc.save(`${athlete.name.replace(' ', '_')}_Media_Kit.pdf`);
    };

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        // DEBUGGING LOGS
        const inputUser = loginForm.user.trim().toLowerCase();
        const inputPass = loginForm.pass.trim();
        console.log("Login Attempt:", { inputUser, inputPass });

        // Simplified for troubleshooting
        // Make password case-insensitive for ease of use
        if (inputUser === 'scout@athleteforge.com' && inputPass.toLowerCase() === 'demo') {
            setIsAuthenticated(true);
            setError(false);
        } else {
            console.log("Login Failed. Expected: scout@athleteforge.com / demo");
            setError(true);
        }
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-black flex items-center justify-center p-4">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center space-y-2">
                        <div className="inline-block p-3 bg-white/5 rounded-full ring-1 ring-white/10 mb-4">
                            <span className="text-2xl">🔒</span>
                        </div>
                        <h1 className="text-2xl font-bold text-white">Restricted Access</h1>
                        <p className="text-zinc-400">Please enter your Scout Credentials to view this Media Kit.</p>
                    </div>

                    <form onSubmit={handleLogin} className="bg-zinc-900 border border-white/10 p-8 rounded-2xl space-y-4 shadow-2xl">
                        {/* ... (inputs remain same) form logic unchanged ... */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Email Address</label>
                            <div className="relative">
                                <span className="absolute left-3 top-3 text-zinc-500">👤</span>
                                <input
                                    type="email"
                                    value={loginForm.user}
                                    onChange={e => setLoginForm({ ...loginForm, user: e.target.value })}
                                    className="w-full bg-black border border-white/10 rounded-lg py-2.5 pl-10 text-white placeholder:text-zinc-600 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                                    placeholder="scout@athleteforge.com"
                                    autoComplete="username"
                                />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-zinc-500 tracking-wider">Password</label>
                            <div className="relative">
                                <span className="absolute left-3 top-3 text-zinc-500">🔑</span>
                                <input
                                    type="password"
                                    value={loginForm.pass}
                                    onChange={e => setLoginForm({ ...loginForm, pass: e.target.value })}
                                    className="w-full bg-black border border-white/10 rounded-lg py-2.5 pl-10 text-white placeholder:text-zinc-600 focus:ring-1 focus:ring-primary focus:border-primary outline-none transition-all"
                                    placeholder="demo"
                                    autoComplete="current-password"
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="space-y-2">
                                <div className="text-red-500 text-xs font-bold text-center bg-red-500/10 py-2 rounded-lg border border-red-500/20 animate-in fade-in slide-in-from-top-1">
                                    Invalid credentials.
                                </div>
                                <div className="text-[10px] font-mono text-zinc-500 bg-black/50 p-2 rounded border border-white/5">
                                    DEBUG: Received "{loginForm.user.trim().toLowerCase()}" / "{loginForm.pass.trim()}"
                                </div>
                            </div>
                        )}

                        <button
                            type="submit"
                            className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-xl transition-all flex items-center justify-center gap-2 group"
                        >
                            Access Media Kit <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <div className="text-center text-xs text-zinc-600">
                        Protected by AthleteForge Security
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black text-white font-sans selection:bg-primary selection:text-white">
            {/* Hero Section */}
            <div className="relative h-[60vh] md:h-[70vh] w-full overflow-hidden">
                <div className="absolute inset-0 bg-[url('/sarah-hero.png')] bg-cover bg-center md:bg-[center_top_-100px]" />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 lg:p-20 max-w-7xl mx-auto">
                    <div className="animate-in slide-in-from-bottom-10 fade-in duration-1000">
                        <div className="flex items-center gap-3 text-primary font-bold tracking-widest uppercase text-sm md:text-base mb-4">
                            <span className="bg-primary/20 px-3 py-1 rounded-full backdrop-blur-md border border-primary/20">{athlete.sport}</span>
                            <span>•</span>
                            <span>{athlete.position}</span>
                            <span>•</span>
                            <span>{athlete.team}</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl lg:text-9xl font-black tracking-tighter uppercase mb-6 leading-none">
                            {athlete.name.split(' ')[0]}<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50">{athlete.name.split(' ')[1]}</span>
                        </h1>

                        <div className="flex flex-wrap gap-4">
                            <button
                                onClick={() => setIsPlaying(true)}
                                className="bg-white text-black px-8 py-4 rounded-full font-bold text-lg hover:scale-105 transition-transform flex items-center gap-3 group"
                            >
                                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white group-hover:bg-primary transition-colors">
                                    <Play className="w-5 h-5 ml-1" />
                                </div>
                                Watch Highlights
                            </button>
                            <button onClick={handleDownloadPDF} className="bg-white/10 backdrop-blur-sm border border-white/20 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-colors flex items-center gap-3">
                                <Download className="w-5 h-5" />
                                Download PDF Bio
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Video Modal (Simulated) */}
            {isPlaying && (
                <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300">
                    <div className="relative w-full max-w-6xl aspect-video bg-black rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10">
                        <button
                            onClick={() => setIsPlaying(false)}
                            className="absolute top-6 right-6 z-10 bg-black/50 hover:bg-black/80 text-white px-4 py-2 rounded-full font-bold border border-white/10 backdrop-blur-md transition-all"
                        >
                            Close X
                        </button>
                        <div className="w-full h-full flex items-center justify-center bg-zinc-900">
                            <Play className="w-20 h-20 text-white/20" />
                        </div>
                    </div>
                </div>
            )}

            {/* Content Grid */}
            <div className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 gap-16">

                {/* Left: Stats & Bio */}
                <div className="space-y-12">
                    <section>
                        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                            <Trophy className="w-5 h-5 text-primary" /> Key Metrics
                        </h2>
                        <div className="grid grid-cols-2 gap-4">
                            {athlete.stats.map((stat, i) => (
                                <div key={i} className="bg-zinc-900 p-4 rounded-xl border border-white/5">
                                    <div className="text-zinc-400 text-sm mb-1">{stat.label}</div>
                                    <div className="text-2xl font-bold text-white">{stat.value}</div>
                                    {stat.trend && <div className="text-emerald-500 text-xs mt-1">{stat.trend}</div>}
                                </div>
                            ))}
                        </div>

                        {/* NEW: Career History Section */}
                        <div className="mt-8 pt-8 border-t border-white/10">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <BriefcaseBusiness className="w-5 h-5 text-primary" /> Career History
                            </h2>
                            <div className="space-y-4">
                                {athlete.career.map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start">
                                        <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center border border-white/10 shrink-0">
                                            {/* Fallback to Trophy if icon is a component, since simple mapping might be tricky with imports. 
                                                    Actually, in MOCK_SARAH above, we used the component refs. 
                                                    We can render them directly if they are components.
                                                */}
                                            <item.icon className="w-4 h-4 text-zinc-400" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-white">{item.team}</div>
                                            <div className="text-sm text-zinc-400">{item.role} • <span className="text-zinc-500">{item.period}</span></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <div className="w-8 h-1 bg-primary rounded-full" />
                            Official Bio
                        </h2>
                        <div className="prose prose-invert text-zinc-400">
                            <p>
                                Dominant Outside Hitter for the San Diego Mojo. Known for explosive verticality and high volleyball IQ.
                                Developing rapidly under pro coaching with significant upside in reception mechanics.
                            </p>
                            <ul className="list-disc pl-5 space-y-2 mt-4">
                                <li>2024 Rookie of the Year Contender</li>
                                <li>NCAA Division 1 Champion (2023)</li>
                                <li>USA National Team Development Program</li>
                            </ul>
                        </div>
                        <div className="mt-8">
                            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                <Download className="w-5 h-5 text-primary" /> Downloads
                            </h2>
                            <div className="space-y-3">
                                <button
                                    onClick={handleDownloadPDF}
                                    className="w-full bg-white text-black hover:bg-zinc-200 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                                >
                                    <Download className="w-4 h-4" /> Download Bio (PDF)
                                </button>
                                <button className="w-full bg-zinc-900 text-white hover:bg-zinc-800 font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-colors border border-white/10">
                                    <Play className="w-4 h-4" /> Download Highlights
                                </button>
                            </div>
                        </div>
                    </section>
                </div>

                {/* Right: Contact & Media */}
                <div className="space-y-12">
                    <section>
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <div className="w-8 h-1 bg-primary rounded-full" />
                            Contact Agent
                        </h2>
                        <div className="bg-zinc-900 border border-white/10 p-8 rounded-3xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-3xl rounded-full" />

                            <div className="relative z-10 space-y-6">
                                <div>
                                    <div className="text-sm text-zinc-500 font-bold uppercase tracking-wider mb-1">Representation</div>
                                    <div className="text-xl font-bold">{athlete.contact.agent}</div>
                                </div>

                                <div className="space-y-3">
                                    <a href={`mailto:${athlete.contact.email}`} className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-xl transition-colors border border-white/5">
                                        <Mail className="w-5 h-5 text-primary" />
                                        <span className="font-mono">{athlete.contact.email}</span>
                                    </a>
                                    <a href="#" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-4 rounded-xl transition-colors border border-white/5">
                                        <Phone className="w-5 h-5 text-primary" />
                                        <span className="font-mono">{athlete.contact.phone}</span>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section>
                        <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                            <div className="w-8 h-1 bg-primary rounded-full" />
                            More Media
                        </h2>
                        <div className="space-y-4">
                            {athlete.highlights.map((video) => (
                                <div key={video.id} className="group relative aspect-video bg-zinc-900 rounded-2xl overflow-hidden cursor-pointer border border-white/5 hover:border-primary/50 transition-all">
                                    <img src={video.thumbnail} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="w-16 h-16 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                            <Play className="w-6 h-6 fill-white text-white" />
                                        </div>
                                    </div>
                                    <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                                        <div className="font-bold text-lg">{video.title}</div>
                                        <div className="text-sm text-zinc-400 font-mono">{video.duration}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>

            <footer className="border-t border-white/10 py-12 text-center text-zinc-600 text-sm">
                Powered by AthleteForge • Professional Scouting Network
            </footer>
        </div>
    );
}
