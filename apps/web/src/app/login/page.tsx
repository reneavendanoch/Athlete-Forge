"use client";

import Link from "next/link";
import { User, Search, Building2, Hexagon, Users, Briefcase, ShieldAlert, ArrowRight, Loader2 } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

type UserRole = 'athlete' | 'scout' | 'club' | 'fan' | 'staff' | 'admin';

export default function LoginPage() {
    const [isLoading, setIsLoading] = useState(false);
    const [role, setRole] = useState<UserRole>('athlete');
    const [secretClicks, setSecretClicks] = useState(0);
    const [showAdmin, setShowAdmin] = useState(false);
    const router = useRouter();

    const handleLogoClick = () => {
        setSecretClicks(prev => {
            const newCount = prev + 1;
            // Activate on 5th click on Version Number
            if (newCount >= 5) {
                setShowAdmin(true);
                return 0;
            }
            return newCount;
        });
    };

    const handleSocialLogin = async (provider: 'google' | 'facebook') => {
        setIsLoading(true);
        const supabase = createClient();
        const { error } = await supabase.auth.signInWithOAuth({
            provider,
            options: {
                redirectTo: `${window.location.origin}/auth/callback`,
                queryParams: {
                    access_type: 'offline', // Requests refresh_token
                    prompt: 'consent',
                }
            }
        });

        if (error) {
            alert(error.message);
            setIsLoading(false);
        }
        // If success, Supabase redirects to providerUrl, so no need to router.push
    };

    const handleDevLogin = async (roleType: 'athlete' | 'club' | 'scout') => {
        setIsLoading(true);
        const supabase = createClient();

        let email = "demo@athleteforge.com"; // Default Athlete
        let password = "password123";

        if (roleType === 'club' || roleType === 'scout') {
            email = "scout@athleteforge.com";
        }

        try {
            // Attempt login
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            });

            if (error) {
                // Determine if it's a "Invalid login" which might mean user doesn't exist in this env
                // In a real dev env, we might want to auto-signup if missing, but for now just alert.
                console.error("Dev Login Failed:", error);

                // Fallback for demo purposes if real auth fails (e.g. Supabase isn't connected or seeded)
                // This simulates a successful login if the backend is unreachable or empty
                if (error.message.includes("Invalid login")) {
                    alert(`Dev Account not found. Please Sign Up first as ${email}`);
                } else {
                    alert(error.message);
                }
                setIsLoading(false);
                return;
            }

            router.refresh();
            if (roleType === 'athlete') router.push('/dashboard');
            if (roleType === 'club') router.push('/club/dashboard');
            if (roleType === 'scout') router.push('/scout/dashboard');

        } catch (e) {
            console.error(e);
            setIsLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        const email = (e.currentTarget as HTMLFormElement)['email'].value;
        const password = (e.currentTarget as HTMLFormElement)['password'].value;


        const supabase = createClient();

        const { error } = await supabase.auth.signInWithPassword({
            email,
            password,
        });

        if (error) {
            alert(error.message);
            setIsLoading(false);
            return;
        }

        router.refresh(); // Refresh to update server components with new session

        // Redirect based on role
        if (role === 'athlete') router.push('/dashboard');
        else if (role === 'admin') router.push('/admin/dashboard');
        else if (role === 'fan') router.push('/fan/dashboard');
        else if (role === 'scout') router.push('/scout/dashboard');
        else router.push('/dashboard');
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517649763962-0c623066013b?q=80&w=2000')] bg-cover bg-center opacity-20" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-transparent" />

            <div className="w-full max-w-md bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl relative z-10 shadow-2xl">
                <div className="flex justify-center mb-8">
                    <Hexagon className="w-12 h-12 text-primary animate-pulse" />
                </div>

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-black text-white tracking-tighter mb-2">ATHLETE FORGE</h1>
                    <p className="text-white/60">Select your role to continue</p>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-8">
                    <RoleButton active={role === 'athlete'} onClick={() => setRole('athlete')} icon={User} label="Athlete" />
                    <RoleButton active={role === 'scout'} onClick={() => setRole('scout')} icon={Search} label="Scout" />
                    <RoleButton active={role === 'club'} onClick={() => setRole('club')} icon={Building2} label="Club" />
                    <RoleButton active={role === 'fan'} onClick={() => setRole('fan')} icon={Users} label="Fan" />
                    <RoleButton active={role === 'staff'} onClick={() => setRole('staff')} icon={Briefcase} label="Coach / Staff" />

                    {/* Secret Admin Button */}
                    {showAdmin && (
                        <RoleButton active={role === 'admin'} onClick={() => setRole('admin')} icon={ShieldAlert} label="God Mode" />
                    )}
                </div>

                <div className="space-y-3 mb-8">
                    <button
                        type="button"
                        onClick={() => handleSocialLogin('google')}
                        className="w-full h-11 bg-white text-black font-bold rounded-lg flex items-center justify-center gap-3 transition-transform hover:scale-[1.02] shadow-sm"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.84z" fill="#FBBC05" />
                            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                        </svg>
                        Continue with Google
                    </button>
                    <button
                        type="button"
                        onClick={() => handleSocialLogin('facebook')}
                        className="w-full h-11 bg-[#1877F2] text-white font-bold rounded-lg flex items-center justify-center gap-3 transition-transform hover:scale-[1.02] shadow-sm"
                    >
                        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.791-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                        </svg>
                        Continue with Facebook
                    </button>
                </div>

                <div className="relative mb-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-white/10" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-black px-2 text-white/40">Or continue with email</span>
                    </div>
                </div>

                <div className="mb-6 relative z-10">
                    <a
                        href="/fan/dashboard"
                        className="w-full h-11 bg-white/10 text-white font-bold rounded-lg flex items-center justify-center gap-3 transition-transform hover:scale-[1.02] border border-white/20 select-none cursor-pointer"
                    >
                        <Users className="w-5 h-5" />
                        Enter as Guest (Skip Login)
                    </a>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-6 relative z-10">
                    <button
                        type="button"
                        onClick={() => handleDevLogin('athlete')}
                        className="h-10 bg-indigo-500/10 text-indigo-400 font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-indigo-500/20 border border-indigo-500/20 text-xs transition-colors"
                    >
                        <User className="w-4 h-4" />
                        Athlete (Dev)
                    </button>
                    <button
                        type="button"
                        onClick={() => handleDevLogin('scout')}
                        className="h-10 bg-blue-500/10 text-blue-400 font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-blue-500/20 border border-blue-500/20 text-xs transition-colors"
                    >
                        <Search className="w-4 h-4" />
                        Scout (Dev)
                    </button>
                    <button
                        type="button"
                        onClick={() => handleDevLogin('club')}
                        className="h-10 bg-emerald-500/10 text-emerald-400 font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-emerald-500/20 border border-emerald-500/20 text-xs transition-colors"
                    >
                        <Building2 className="w-4 h-4" />
                        Club (Dev)
                    </button>
                </div>

                <form className="space-y-4" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-white/80">Email</label>
                        <input
                            name="email"
                            type="email"
                            placeholder={`Enter your ${role} email`}
                            className="flex h-12 w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            defaultValue="demo@athleteforge.com"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-sm font-medium text-white/80">Password</label>
                            <Link href="#" className="text-xs text-primary hover:underline">Forgot password?</Link>
                        </div>
                        <input
                            name="password"
                            type="password"
                            className="flex h-12 w-full rounded-md border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                            defaultValue="password123"
                            required
                        />
                    </div>

                    <button
                        disabled={isLoading}
                        className="w-full h-12 bg-primary text-primary-foreground rounded-lg font-bold transition-all hover:bg-primary/90 flex items-center justify-center mt-6 disabled:opacity-70 shadow-lg shadow-primary/20"
                    >
                        {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                            <>
                                Sign In as {role.charAt(0).toUpperCase() + role.slice(1)}
                                <ArrowRight className="ml-2 w-4 h-4" />
                            </>
                        )}
                    </button>
                </form>

                <div className="text-center text-sm text-white/60 mt-6">
                    Don't have an account?{" "}
                    <Link href="/signup" className="text-primary hover:underline font-bold">
                        Join AthleteForge
                    </Link>
                </div>

                <div
                    onClick={handleLogoClick}
                    className="mt-8 text-center text-xs text-white/20 select-none cursor-default hover:text-white/40 transition-colors"
                >
                    v1.0.4 {secretClicks > 0 && <span className="text-red-500">({secretClicks})</span>}
                </div>
            </div>
        </div >
    );
}

function RoleButton({ active, onClick, icon: Icon, label }: { active: boolean, onClick: () => void, icon: any, label: string }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={cn(
                "flex flex-col items-center justify-center gap-1 py-3 rounded-lg text-xs font-bold transition-all",
                active
                    ? "bg-white text-black shadow-lg shadow-white/10 scale-105"
                    : "bg-white/5 text-white/60 hover:bg-white/10 hover:text-white"
            )}
        >
            <Icon className={cn("w-4 h-4", active ? "fill-current" : "")} />
            {label}
        </button>
    );
}
