"use client";

import { useAuth, UserRole, SubscriptionTier } from "@/context/auth-context";
import { Button } from "@/components/ui/button";
import { Settings, X } from "lucide-react";
import { useState } from "react";

export function DevToolbar() {
    const { user, login, updateTier } = useAuth();
    const [isOpen, setIsOpen] = useState(false);

    if (!isOpen) {
        return (
            <div className="fixed bottom-4 right-4 z-50">
                <Button
                    onClick={() => setIsOpen(true)}
                    size="icon"
                    className="rounded-full shadow-2xl bg-black text-white hover:bg-neutral-800 h-12 w-12"
                >
                    <Settings className="w-6 h-6" />
                </Button>
            </div>
        );
    }

    return (
        <div className="fixed bottom-4 right-4 z-50 bg-card border border-border shadow-2xl rounded-xl p-4 w-[300px] animate-in slide-in-from-bottom-5">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-sm uppercase tracking-wide">Dev: Auth Switcher</h3>
                <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => setIsOpen(false)}>
                    <X className="w-4 h-4" />
                </Button>
            </div>

            <div className="space-y-4">
                <div>
                    <label className="text-xs text-muted-foreground font-medium mb-1.5 block">Role</label>
                    <div className="flex flex-wrap gap-2">
                        {(["athlete", "scout", "club", "fan", "admin"] as UserRole[]).map(role => (
                            <button
                                key={role}
                                onClick={() => login(role, user?.tier || 'free')}
                                className={`text-[10px] px-2 py-1 rounded border transition-colors ${user?.role === role ? 'bg-primary text-primary-foreground border-primary' : 'bg-background hover:bg-muted'}`}
                            >
                                {role}
                            </button>
                        ))}
                    </div>
                </div>

                <div>
                    <label className="text-xs text-muted-foreground font-medium mb-1.5 block">Tier</label>
                    <div className="flex flex-wrap gap-2">
                        {(["free", "pro", "elite"] as SubscriptionTier[]).map(tier => (
                            <button
                                key={tier}
                                onClick={() => updateTier(tier)}
                                className={`text-[10px] px-2 py-1 rounded border transition-colors ${user?.tier === tier ? 'bg-green-500 text-white border-green-500' : 'bg-background hover:bg-muted'}`}
                            >
                                {tier}
                            </button>
                        ))}
                    </div>
                </div>

                {user?.role === 'admin' && (
                    <div className="pt-2">
                        <a
                            href="/admin/dashboard"
                            className="flex items-center justify-center w-full bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2 rounded-md transition-colors"
                        >
                            <Settings className="w-3 h-3 mr-2" />
                            Open Admin Dashboard
                        </a>
                    </div>
                )}

                <div className="pt-2 border-t border-border mt-2">
                    <div className="text-xs text-muted-foreground">
                        Current: <span className="font-bold text-foreground">{user?.role}</span> • <span className="font-bold text-foreground">{user?.tier}</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
