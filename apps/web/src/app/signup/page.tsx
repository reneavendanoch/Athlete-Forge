"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Trophy, Briefcase, Users, Check, Heart } from "lucide-react";
import { cn } from "@/lib/utils";
import { SocialAuthButtons } from "@/components/ui/social-auth-buttons";
import { signup } from "@/app/login/actions";

type Role = "athlete" | "agent" | "club" | "staff" | "fan";

export default function SignupPage() {
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);

    const [isLoading, setIsLoading] = useState(false);


    const handleSubmit = async (formData: FormData) => {
        if (!selectedRole) return;
        setIsLoading(true);
        formData.append('role', selectedRole);
        const result = await signup(formData);
        if (result?.error) {
            alert(result.error);
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col md:flex-row bg-background">
            {/* Left Panel - Branding */}
            <div className="hidden md:flex w-1/2 bg-primary p-12 flex-col justify-between relative overflow-hidden">
                <div className="z-10">
                    <Link href="/" className="flex items-center gap-2 text-primary-foreground mb-8">
                        <div className="w-8 h-8 bg-white/10 backdrop-blur rounded-lg flex items-center justify-center">
                            <Trophy className="w-5 h-5 text-white" />
                        </div>
                        <span className="font-bold text-xl tracking-tight">AthleteForge</span>
                    </Link>
                    <h1 className="text-4xl lg:text-5xl font-extrabold text-primary-foreground tracking-tight leading-tight mb-6">
                        Join the world's <br />
                        premier performance <br />
                        network.
                    </h1>
                </div>
                {/* ... (keep branding items) ... */}
                <div className="z-10 grid gap-4">
                    {["7-Variable Athlete Score", "Verified Contract History", "Global Scouting Database"].map((item, i) => (
                        <div key={i} className="flex items-center gap-3 text-primary-foreground/90">
                            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center"><Check className="w-3 h-3 text-white" /></div>
                            <span className="font-medium">{item}</span>
                        </div>
                    ))}
                </div>
                {/* Backgrounds */}
                <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-[600px] h-[600px] bg-white/10 blur-[100px] rounded-full pointer-events-none" />
            </div>

            {/* Right Panel - Form */}
            <div className="flex-1 p-8 md:p-12 flex items-center justify-center relative bg-background">
                <div className="max-w-[480px] w-full">
                    <div className="mb-8">
                        <h2 className="text-2xl font-bold tracking-tight mb-2">Create your account</h2>
                        <p className="text-muted-foreground">
                            {selectedRole ? `Sign up as an ${selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1)}` : "Select your role to get started."}
                        </p>
                    </div>

                    {!selectedRole ? (
                        <div className="grid gap-4 mb-8">
                            {[
                                { id: "athlete", icon: Trophy, label: "I am an Athlete", desc: "Showcase stats, get scouted, sign contracts." },
                                { id: "agent", icon: Briefcase, label: "I am a Scout / Agent", desc: "Discover talent, manage rosters, negotiate." },
                                { id: "club", icon: Users, label: "I represent a Club", desc: "Scout globally, track performance, recruit." },
                                { id: "staff", icon: Briefcase, label: "I am a Coach / Staff", desc: "Manage training, analyze data, health." },
                                { id: "fan", icon: Heart, label: "I am a Fan", desc: "Follow athletes, buy merchandise, support." },
                            ].map((role) => (
                                <button
                                    key={role.id}
                                    onClick={() => setSelectedRole(role.id as Role)}
                                    className="flex items-start gap-4 p-4 rounded-xl border border-muted bg-card hover:bg-muted/50 transition-all text-left"
                                >
                                    <div className="w-10 h-10 rounded-lg bg-muted text-muted-foreground flex items-center justify-center shrink-0">
                                        <role.icon className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <div className="font-semibold text-foreground">{role.label}</div>
                                        <p className="text-sm text-muted-foreground mt-1">{role.desc}</p>
                                    </div>
                                </button>
                            ))}
                            <div className="relative my-4">
                                <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
                                <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-2 text-muted-foreground">Or</span></div>
                            </div>
                            <div className="text-center">
                                <Link href="/login" className="text-sm text-primary hover:underline">Already have an account? Log in</Link>
                            </div>
                        </div>
                    ) : (
                        <form action={handleSubmit} className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Full Name</label>
                                <input name="full_name" required className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="John Doe" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email</label>
                                <input name="email" type="email" required className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" placeholder="name@example.com" />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Password</label>
                                <input name="password" type="password" required className="flex h-12 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
                            </div>

                            <button
                                disabled={isLoading}
                                className="w-full h-12 bg-primary text-primary-foreground rounded-lg font-medium transition-colors hover:bg-primary/90 flex items-center justify-center disabled:opacity-50"
                            >
                                {isLoading ? "Creating account..." : "Create Account"}
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </button>
                            <button type="button" onClick={() => setSelectedRole(null)} className="w-full text-sm text-muted-foreground hover:text-foreground">
                                Back to role selection
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
