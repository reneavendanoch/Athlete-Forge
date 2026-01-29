"use client";

import { useState } from "react";
import type { PortfolioPosition } from "@/app/actions/scout-portfolio";
import { TradeManagementModal } from "./trade-management-modal";
import { cn } from "@/lib/utils";

interface QuickTradeWidgetProps {
    defaultPosition?: PortfolioPosition;
}

export function QuickTradeWidget({ defaultPosition }: QuickTradeWidgetProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalAction, setModalAction] = useState<"buy" | "sell">("buy");

    // Fallback Mock Data if not found (matches the static UI default)
    const position: PortfolioPosition = defaultPosition || {
        id: "mock-sarah",
        athleteName: "Sarah Jenkins",
        athleteImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
        username: "sarahjenkins",
        profileUrl: "/athlete/sarahjenkins",
        subscriptionPlan: "Elite",
        sport: "Tennis",
        salary: 1200000,
        otherIncome: 450000,
        tradedMarketValue: 12750000,
        positionValue: 12750,
        pnl: 1200,
        pnlPercent: 10.5,
        marketCap: 150000000,
        outcome: "Active",
        metrics: { total_score: 92 },
        biometrics: { label: "Recovery", value: "98%", percentile: 99 }
    };

    const handleTrade = (action: "buy" | "sell") => {
        setModalAction(action);
        setIsModalOpen(true);
    };

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <h3 className="text-sm font-medium text-slate-400 mb-4 uppercase tracking-wider">Quick Trade</h3>
            <div className="space-y-3">
                <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                    <span className="text-xs text-slate-500 block mb-1">Asset</span>
                    <div className="font-bold flex justify-between items-center">
                        <span className="text-white">{position.athleteName}</span>
                        <span className="text-emerald-400">${position.positionValue.toLocaleString()}</span>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                    <button
                        onClick={() => handleTrade("buy")}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-2 rounded-lg transition-colors text-sm shadow-lg shadow-emerald-500/10"
                    >
                        Buy
                    </button>
                    <button
                        onClick={() => handleTrade("sell")}
                        className="bg-rose-600 hover:bg-rose-500 text-white font-bold py-2 rounded-lg transition-colors text-sm shadow-lg shadow-rose-500/10"
                    >
                        Sell
                    </button>
                </div>
            </div>

            <TradeManagementModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                position={position}
                initialAction={modalAction}
            />
        </div>
    );
}
