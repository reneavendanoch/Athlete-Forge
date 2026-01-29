"use client";

import { FinanceWallet } from "@/features/athlete/components/finance-wallet";
import { Wallet, TrendingUp, Download, Building2, Check, Loader2, X, AlertCircle } from "lucide-react";
import { useState } from "react";
import { MOCK_TRANSACTIONS } from "@/features/athlete/data/mock-finance-transactions";
import { cn } from "@/lib/utils";

export default function FinancePage() {
    const [isExporting, setIsExporting] = useState(false);
    const [isBroadcasting, setIsBroadcasting] = useState(false);
    const [showWithdrawModal, setShowWithdrawModal] = useState(false);
    const [bankStatus, setBankStatus] = useState<'idle' | 'connecting' | 'connected'>('idle');
    const [widthdrawState, setWithdrawState] = useState<'input' | 'processing' | 'success'>('input');

    const handleExport = () => {
        setIsExporting(true);
        // Simulate generation delay
        setTimeout(() => {
            const headers = ['Date', 'Type', 'Source', 'Description', 'Amount', 'Status'];
            const rows = MOCK_TRANSACTIONS.map(tx => [
                new Date(tx.date).toLocaleDateString(),
                tx.type,
                tx.source,
                tx.description,
                tx.amount,
                tx.status
            ]);

            const csvContent = "data:text/csv;charset=utf-8,"
                + [headers.join(','), ...rows.map(e => e.join(','))].join('\n');

            const encodedUri = encodeURI(csvContent);
            const link = document.createElement("a");
            link.setAttribute("href", encodedUri);
            link.setAttribute("download", "finance_export_forge.csv");
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setIsExporting(false);
        }, 1000);
    };

    const handleConnectBank = () => {
        setBankStatus('connecting');
        setTimeout(() => {
            setBankStatus('connected');
        }, 2000);
    };

    const handleWithdraw = () => {
        setWithdrawState('processing');
        setTimeout(() => {
            setWithdrawState('success');
            setTimeout(() => {
                setShowWithdrawModal(false);
                setWithdrawState('input');
            }, 2000);
        }, 2000);
    };

    return (
        <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 relative">
            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <Wallet className="w-8 h-8 text-blue-500" />
                        Financial Command Center
                    </h1>
                    <p className="text-muted-foreground mt-1">
                        Track your net worth, manage income streams, and handle payouts.
                    </p>
                </div>
                <div className="flex gap-3">
                    <button
                        onClick={handleExport}
                        disabled={isExporting}
                        className="bg-background border px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-muted transition-colors disabled:opacity-50"
                    >
                        {isExporting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                        {isExporting ? "Exporting..." : "Export Data"}
                    </button>
                    <button
                        onClick={() => setShowWithdrawModal(true)}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                    >
                        <TrendingUp className="w-4 h-4" />
                        Withdraw Funds
                    </button>
                </div>
            </div>

            {/* Wallet Component */}
            <div className="bg-card border rounded-3xl overflow-hidden shadow-sm">
                <FinanceWallet />
            </div>

            {/* Withdraw / Connect Bank Modal */}
            {showWithdrawModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowWithdrawModal(false)} />
                    <div className="relative bg-card w-full max-w-md rounded-2xl border shadow-2xl p-6 animate-in zoom-in-95">
                        <button
                            onClick={() => setShowWithdrawModal(false)}
                            className="absolute right-4 top-4 text-muted-foreground hover:text-foreground"
                        >
                            <X className="w-5 h-5" />
                        </button>

                        <div className="mb-6">
                            <h2 className="text-xl font-bold flex items-center gap-2">
                                <Building2 className="w-6 h-6 text-primary" />
                                {bankStatus === 'connected' ? 'Withdraw Funds' : 'Connect Bank Account'}
                            </h2>
                            <p className="text-sm text-muted-foreground mt-1">
                                {bankStatus === 'connected'
                                    ? 'Transfer available funds to your linked account.'
                                    : 'Link your bank account via Stripe to enable withdrawals.'}
                            </p>
                        </div>

                        {bankStatus === 'idle' && (
                            <div className="space-y-4">
                                <div className="p-4 bg-muted/50 rounded-xl border border-dashed flex flex-col items-center justify-center text-center py-8">
                                    <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center mb-3">
                                        <span className="font-bold text-indigo-600 text-xl italic">S</span>
                                    </div>
                                    <h3 className="font-bold text-foreground">Stripe Connect</h3>
                                    <p className="text-xs text-muted-foreground max-w-[200px] mt-1">Securely link your bank account to receive payouts instantly.</p>
                                </div>
                                <button
                                    onClick={handleConnectBank}
                                    className="w-full bg-[#635BFF] text-white font-bold py-3 rounded-xl hover:bg-[#635BFF]/90 transition-colors flex items-center justify-center gap-2"
                                >
                                    Connect with Stripe
                                </button>
                            </div>
                        )}

                        {bankStatus === 'connecting' && (
                            <div className="py-12 flex flex-col items-center justify-center text-center">
                                <Loader2 className="w-10 h-10 text-[#635BFF] animate-spin mb-4" />
                                <h3 className="font-bold">Verifying Details...</h3>
                                <p className="text-xs text-muted-foreground">Communicating with payment provider</p>
                            </div>
                        )}

                        {bankStatus === 'connected' && (
                            <div className="space-y-6">
                                {/* Connected Account Info */}
                                <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-xl">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center text-white">
                                            <Building2 className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <div className="text-xs text-green-700 font-bold">Chase Bank •••• 4242</div>
                                            <div className="text-[10px] text-green-600">Connected & Verified</div>
                                        </div>
                                    </div>
                                    <Check className="w-4 h-4 text-green-600" />
                                </div>

                                {widthdrawState === 'input' && (
                                    <>
                                        <div>
                                            <label className="text-xs font-bold text-muted-foreground ml-1 mb-1 block">Amount to Withdraw</label>
                                            <div className="relative">
                                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-foreground font-bold">$</span>
                                                <input
                                                    type="number"
                                                    defaultValue={1250}
                                                    className="w-full bg-muted/50 border rounded-xl py-3 pl-8 pr-4 font-mono font-bold text-lg"
                                                />
                                            </div>
                                            <p className="text-[10px] text-muted-foreground mt-2 ml-1 text-right">Available Balance: $1,250.00</p>
                                        </div>
                                        <button
                                            onClick={handleWithdraw}
                                            className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center gap-2"
                                        >
                                            Confirm Withdrawal
                                        </button>
                                    </>
                                )}

                                {widthdrawState === 'processing' && (
                                    <div className="py-8 flex flex-col items-center justify-center text-center">
                                        <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
                                        <h3 className="font-bold">Processing Transfer...</h3>
                                    </div>
                                )}

                                {widthdrawState === 'success' && (
                                    <div className="py-8 flex flex-col items-center justify-center text-center animate-in zoom-in">
                                        <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4 shadow-lg shadow-green-500/20">
                                            <Check className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="font-black text-xl text-green-600">Withdrawal Initiated!</h3>
                                        <p className="text-sm text-muted-foreground mt-1">Funds should arrive in 1-2 business days.</p>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
