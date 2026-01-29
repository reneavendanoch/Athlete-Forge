"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { CareerEarningsChart } from "@/features/athlete/components/career-earnings-chart";
import { EarningsData } from "@/features/athlete/components/career-earnings-chart";
import { AddEarningModal } from "@/features/athlete/components/add-earning-modal";
import { formatCurrency } from "@/lib/currency";

interface FinancesViewProps {
    earningsData: EarningsData[];
    rawEarnings: any[];
}

export function FinancesView({ earningsData, rawEarnings }: FinancesViewProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <div className="p-8 space-y-8 min-h-screen bg-muted/5">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Financial Overview</h1>
                    <p className="text-muted-foreground">Detailed breakdown of your income streams.</p>
                </div>
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="bg-primary text-primary-foreground font-bold py-2 px-4 rounded-xl flex items-center gap-2 text-sm shadow-lg hover:shadow-primary/25 transition-all"
                >
                    <Plus className="w-4 h-4" /> Add Record
                </button>
            </div>

            <div className="grid grid-cols-1 gap-6">
                <div className="bg-card border rounded-3xl p-1 shadow-sm overflow-hidden h-[500px]">
                    <CareerEarningsChart data={earningsData} />
                </div>

                {/* Transaction List */}
                <div className="bg-card border rounded-3xl p-6 shadow-sm">
                    <h3 className="font-bold text-lg mb-4">Recent Transactions</h3>
                    <div className="space-y-2">
                        {(rawEarnings || []).slice(0, 5).map((e: any) => (
                            <div key={e.id} className="flex justify-between items-center p-3 hover:bg-muted/50 rounded-xl transition-colors">
                                <div>
                                    <div className="font-bold text-sm">{e.description || 'Income Record'}</div>
                                    <div className="text-xs text-muted-foreground">{new Date(e.date).toLocaleDateString()} • {e.category}</div>
                                </div>
                                <div className="font-black text-emerald-600">+{formatCurrency(e.amount)}</div>
                            </div>
                        ))}
                        {(rawEarnings || []).length === 0 && (
                            <div className="text-center py-8 text-muted-foreground">No transactions found.</div>
                        )}
                    </div>
                </div>
            </div>

            <AddEarningModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
        </div>
    );
}
