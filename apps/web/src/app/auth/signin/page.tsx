"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MainNav } from "@/components/layout/main-nav";
import { SiteFooter } from "@/components/layout/footer";
import { Trophy, Mail, Lock, ArrowRight, Loader2, Building2, User, Search, Users, Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

export default function SignInPage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [activeRole, setActiveRole] = useState<'athlete' | 'club' | 'scout' | 'fan' | 'staff'>('club');
    const [formData, setFormData] = useState({ email: '', password: '' });

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate API call
        setTimeout(() => {
            setIsLoading(false);
            // Route based on role
            if (activeRole === 'club') {
                // If it looks like a "Thunder" email, route to Thunder, else Atlas
                const clubId = formData.email.includes('thunder') ? 'c-thunder' : 'c-atlas';
                router.push(`/club/dashboard?clubId=${clubId}`);
            } else if (activeRole === 'scout') {
                router.push('/scout/dashboard');
            } else if (activeRole === 'athlete') {
                router.push('/dashboard');
            } else if (activeRole === 'staff') {
                router.push('/club/dashboard?view=staff&mode=access');
            } else {
                router.push('/fan/feed');
            }
        }, 1500);
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            <MainNav />

            <div className="flex-1 flex items-center justify-center p-4">
                <div className="w-full max-w-md space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">

                    {/* Header */}
                    <div className="text-center space-y-2">
                        <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4">
                            <Trophy className="w-6 h-6" />
                        </div>
                        <h1 className="text-3xl font-black tracking-tight">Welcome Back</h1>
                        <p className="text-muted-foreground">Sign in to your AthleteForge Portal</p>
                    </div>

                    {/* Role Switcher */}
                    <div className="grid grid-cols-5 bg-muted/50 p-1.5 rounded-xl border">
                        <RoleButton
                            active={activeRole === 'athlete'}
                            onClick={() => setActiveRole('athlete')}
                            icon={User}
                            label="Athlete"
                        />
                        <RoleButton
                            active={activeRole === 'club'}
                            onClick={() => setActiveRole('club')}
                            icon={Building2}
                            label="Club"
                        />
                        <RoleButton
                            active={activeRole === 'scout'}
                            onClick={() => setActiveRole('scout')}
                            icon={Search}
                            label="Scout"
                        />
                        <RoleButton
                            active={activeRole === 'fan'}
                            onClick={() => setActiveRole('fan')}
                            icon={Users}
                            label="Fan"
                        />
                        <RoleButton
                            active={activeRole === 'staff'}
                            onClick={() => setActiveRole('staff')}
                            icon={Briefcase}
                            label="Staff"
                        />
                    </div>

                    {/* Form */}
                    <div className="bg-card border rounded-2xl p-8 shadow-sm">
                        <form onSubmit={handleLogin} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Email Address</label>
                                <div className="relative">
                                    <Mail className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-muted/20 focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        placeholder={activeRole === 'club' ? "staff@club.com" : "you@example.com"}
                                        value={formData.email}
                                        onChange={e => setFormData({ ...formData, email: e.target.value })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <div className="flex justify-between items-center">
                                    <label className="text-sm font-medium">
                                        {activeRole === 'club' ? 'Access Code' : 'Password'}
                                    </label>
                                    <a href="#" className="text-xs font-medium text-primary hover:underline">Forgot?</a>
                                </div>
                                <div className="relative">
                                    <Lock className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="password"
                                        required
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl border bg-muted/20 focus:bg-background focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                                        placeholder="••••••••"
                                        value={formData.password}
                                        onChange={e => setFormData({ ...formData, password: e.target.value })}
                                    />
                                </div>
                                {activeRole === 'club' && (
                                    <p className="text-[10px] text-muted-foreground">
                                        Use your issued Club ID or Staff Access Code.
                                    </p>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={isLoading}
                                className="w-full py-3 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-4"
                            >
                                {isLoading ? (
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                ) : (
                                    <>
                                        Sign In as {activeRole.charAt(0).toUpperCase() + activeRole.slice(1)} <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </div>

                    <div className="text-center text-sm text-muted-foreground">
                        Don't have an account? <a href="/pricing" className="font-bold text-foreground hover:underline">Join AthleteForge</a>
                    </div>

                </div>
            </div>
            <SiteFooter />
        </div>
    );
}

function RoleButton({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "flex flex-col items-center justify-center p-2 rounded-lg transition-all text-xs font-medium gap-1",
                active
                    ? "bg-background text-primary shadow-sm ring-1 ring-border"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
        >
            <Icon className={cn("w-4 h-4", active && "fill-current")} />
            {label}
        </button>
    );
}
