"use client";

import { Wallet, CreditCard, Landmark } from "lucide-react";
import { cn } from "@/lib/utils";

export function BalanceCards({
    operational = 4250500,
    treasury = 1850000,
    escrow = 2400000
}: {
    operational?: number;
    treasury?: number;
    escrow?: number;
}) {
    // Helper to format currency
    const fmt = (n: number) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD',
            minimumFractionDigits: 0,
            maximumFractionDigits: 0
        }).format(n);
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-card to-muted/50 border border-border rounded-2xl p-6 relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute -bottom-2 -right-2 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-110 group-hover:-rotate-12">
                    <Wallet className="w-24 h-24 text-foreground" />
                </div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Operational</div>
                            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse ring-4 ring-green-500/20" />
                        </div>
                        <div className="text-3xl font-black text-foreground tracking-tight">{fmt(operational)}</div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Chase Bank</span> •••• 4291
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-card to-muted/50 border border-border rounded-2xl p-6 relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute -bottom-2 -right-2 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-110 group-hover:-rotate-12">
                    <CreditCard className="w-24 h-24 text-foreground" />
                </div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Treasury</div>
                            <div className="w-2 h-2 rounded-full bg-blue-500 ring-4 ring-blue-500/20" />
                        </div>
                        <div className="text-3xl font-black text-foreground tracking-tight">{fmt(treasury)}</div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Stripe Connect</span> Global
                    </div>
                </div>
            </div>

            <div className="bg-gradient-to-br from-card to-muted/50 border border-border rounded-2xl p-6 relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute -bottom-2 -right-2 opacity-10 group-hover:opacity-20 transition-all group-hover:scale-110 group-hover:-rotate-12">
                    <Landmark className="w-24 h-24 text-foreground" />
                </div>
                <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                        <div className="flex items-center justify-between mb-4">
                            <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Escrow</div>
                            <div className="w-2 h-2 rounded-full bg-purple-500 ring-4 ring-purple-500/20" />
                        </div>
                        <div className="text-3xl font-black text-foreground tracking-tight">{fmt(escrow)}</div>
                    </div>
                    <div className="mt-4 flex items-center gap-2 text-sm text-muted-foreground">
                        <span className="font-medium text-foreground">Solidarity Fund</span> FIFA
                    </div>
                </div>
            </div>
        </div>
    );
}
