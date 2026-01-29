"use client";

import { DollarSign, TrendingUp, Clock, Wallet, ArrowUpRight, ArrowDownRight, CreditCard, PieChart, Users, Building, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useGlobalContext } from "@/context/global-context";
import { MOCK_TRANSACTIONS, MOCK_FINANCE_SUMMARY } from "../data/mock-finance-transactions";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

export function FinanceWallet() {
    const { formatMoney } = useGlobalContext();
    const { toast } = useToast();
    const [activeTab, setActiveTab] = useState<'overview' | 'transactions'>('overview');

    // Modals State
    const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
    const [isBankOpen, setIsBankOpen] = useState(false);
    const [withdrawAmount, setWithdrawAmount] = useState('');
    const [bankDetails, setBankDetails] = useState({ routing: '********24', account: '********8892' });

    const handleWithdraw = () => {
        if (!withdrawAmount || isNaN(Number(withdrawAmount))) return;
        toast({ title: "Withdrawal Initiated", description: `$${withdrawAmount} sent to your ending in 8892.` });
        setIsWithdrawOpen(false);
        setWithdrawAmount('');
    };

    const handleSaveBank = () => {
        toast({ title: "Bank Details Updated", description: "Your payout settings have been saved secureley." });
        setIsBankOpen(false);
    };

    return (
        <div className="bg-card w-full">
            {/* Header / Tabs */}
            <div className="flex items-center gap-4 mb-4 border-b px-6 pt-6 bg-card rounded-t-2xl">
                <button
                    onClick={() => setActiveTab('overview')}
                    className={cn(
                        "pb-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2",
                        activeTab === 'overview' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <PieChart className="w-4 h-4" />
                    Overview
                </button>
                <button
                    onClick={() => setActiveTab('transactions')}
                    className={cn(
                        "pb-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2",
                        activeTab === 'transactions' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Clock className="w-4 h-4" />
                    Transactions
                </button>
            </div>

            <div className="p-6 pt-2">
                {activeTab === 'overview' ? (
                    <div className="space-y-6">
                        {/* Main Balance Card */}
                        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-6 text-white relative overflow-hidden shadow-xl">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />

                            <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                                <div>
                                    <div className="text-slate-400 text-sm font-medium mb-1 flex items-center gap-2">
                                        <Wallet className="w-4 h-4" /> Available Balance
                                    </div>
                                    <div className="text-4xl font-black mb-2">{formatMoney(MOCK_FINANCE_SUMMARY.totalBalance)}</div>
                                    <div className="flex items-center gap-2 text-sm text-green-400 bg-green-400/10 px-2 py-1 rounded w-fit">
                                        <TrendingUp className="w-3 h-3" />
                                        +12.5% this month
                                    </div>
                                </div>
                                <div className="flex gap-3">
                                    <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10">
                                        <div className="text-xs text-slate-400 mb-1">Monthly Recurring</div>
                                        <div className="font-bold">{formatMoney(MOCK_FINANCE_SUMMARY.monthlyRecurring)}</div>
                                    </div>
                                    <div className="bg-white/10 backdrop-blur-md px-4 py-3 rounded-xl border border-white/10">
                                        <div className="text-xs text-slate-400 mb-1">Pending Payouts</div>
                                        <div className="font-bold text-yellow-400">{formatMoney(MOCK_FINANCE_SUMMARY.pendingPayouts)}</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Income Sources Breakdown */}
                        <div>
                            <h4 className="font-bold text-sm mb-4 flex items-center justify-between">
                                Income Distribution
                                <span className="text-xs font-normal text-muted-foreground">Last 30 Days</span>
                            </h4>
                            <div className="space-y-3">
                                <IncomeBar label="Salary & Contract" value={MOCK_FINANCE_SUMMARY.incomeBreakdown.salary} color="bg-blue-500" amount={formatMoney(MOCK_FINANCE_SUMMARY.monthlyRecurring * 0.6)} />
                                <IncomeBar label="Sponsorships" value={MOCK_FINANCE_SUMMARY.incomeBreakdown.sponsorship} color="bg-purple-500" amount={formatMoney(MOCK_FINANCE_SUMMARY.monthlyRecurring * 0.25)} />
                                <IncomeBar label="Fan Subscriptions" value={MOCK_FINANCE_SUMMARY.incomeBreakdown.subscription} color="bg-green-500" amount={formatMoney(MOCK_FINANCE_SUMMARY.monthlyRecurring * 0.1)} />
                                <IncomeBar label="Dream Fund (Donations)" value={MOCK_FINANCE_SUMMARY.incomeBreakdown.donation} color="bg-orange-500" amount={formatMoney(450)} />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={() => setIsWithdrawOpen(true)}
                                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-primary/10 text-primary font-bold hover:bg-primary/20 transition-colors"
                            >
                                <ArrowUpRight className="w-4 h-4" /> Withdraw Funds
                            </button>
                            <button
                                onClick={() => setIsBankOpen(true)}
                                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-muted text-muted-foreground font-bold hover:bg-muted/80 transition-colors"
                            >
                                <Building className="w-4 h-4" /> Bank Settings
                            </button>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-4">
                        <div className="flex justify-between items-center mb-2">
                            <h4 className="font-bold text-sm">Recent Activity</h4>
                            <button className="text-xs text-primary font-medium hover:underline">Export CSV</button>
                        </div>

                        {MOCK_TRANSACTIONS.map((tx) => (
                            <div key={tx.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-muted/50 transition-colors border border-transparent hover:border-border">
                                <div className="flex items-center gap-3">
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center",
                                        tx.type === 'salary' ? "bg-blue-500/10 text-blue-600" :
                                            tx.type === 'donation' ? "bg-orange-500/10 text-orange-600" :
                                                tx.type === 'sponsorship' ? "bg-purple-500/10 text-purple-600" :
                                                    "bg-green-500/10 text-green-600"
                                    )}>
                                        {tx.type === 'salary' && <Wallet className="w-5 h-5" />}
                                        {tx.type === 'donation' && <ArrowDownRight className="w-5 h-5" />}
                                        {tx.type === 'sponsorship' && <DollarSign className="w-5 h-5" />}
                                        {tx.type === 'subscription' && <Users className="w-5 h-5" />}
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm">{tx.description}</div>
                                        <div className="text-xs text-muted-foreground flex items-center gap-1">
                                            {new Date(tx.date).toLocaleDateString()} • {tx.source}
                                        </div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="font-bold text-sm">+{formatMoney(tx.amount)}</div>
                                    <div className={cn(
                                        "text-[10px] font-bold uppercase tracking-wider",
                                        tx.status === 'cleared' ? "text-green-500" : "text-yellow-500"
                                    )}>
                                        {tx.status}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Withdraw Modal */}
            <Dialog open={isWithdrawOpen} onOpenChange={setIsWithdrawOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Withdraw Funds</DialogTitle>
                        <DialogDescription>Transfer your balance to your connected bank account.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="grid gap-2">
                            <Label>Amount (USD)</Label>
                            <Input
                                type="number"
                                placeholder="0.00"
                                value={withdrawAmount}
                                onChange={e => setWithdrawAmount(e.target.value)}
                            />
                            <p className="text-xs text-muted-foreground">Available to withdraw: {formatMoney(MOCK_FINANCE_SUMMARY.totalBalance)}</p>
                        </div>
                        <div className="flex items-center gap-3 p-3 bg-muted rounded-lg border">
                            <Building className="w-5 h-5 text-muted-foreground" />
                            <div className="text-sm">
                                <div className="font-bold">Chase Checking</div>
                                <div className="text-xs text-muted-foreground">****8892</div>
                            </div>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="ghost" onClick={() => setIsWithdrawOpen(false)}>Cancel</Button>
                        <Button onClick={handleWithdraw} disabled={!withdrawAmount}>Confirm Withdrawal</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Bank Settings Modal */}
            <Dialog open={isBankOpen} onOpenChange={setIsBankOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Bank Connection</DialogTitle>
                        <DialogDescription>Manage your payout destination securely via Stripe Protocol.</DialogDescription>
                    </DialogHeader>
                    <div className="py-4 space-y-4">
                        <div className="grid gap-2">
                            <Label>Routing Number</Label>
                            <Input value={bankDetails.routing} disabled className="bg-muted" />
                        </div>
                        <div className="grid gap-2">
                            <Label>Account Number</Label>
                            <Input value={bankDetails.account} disabled className="bg-muted" />
                        </div>
                        <div className="bg-green-500/10 text-green-600 p-3 rounded-lg flex items-center gap-2 text-sm font-bold">
                            <ShieldCheck className="w-4 h-4" />
                            Stripe Connected & Verified
                        </div>
                        <Button variant="outline" className="w-full">
                            Update Banking Info on Stripe
                        </Button>
                    </div>
                    <DialogFooter>
                        <Button onClick={handleSaveBank}>Done</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}

function IncomeBar({ label, value, color, amount }: { label: string, value: number, color: string, amount: string }) {
    return (
        <div className="space-y-1">
            <div className="flex justify-between text-xs font-medium">
                <span>{label}</span>
                <span className="text-muted-foreground">{amount} ({value}%)</span>
            </div>
            <div className="h-2 w-full bg-muted rounded-full overflow-hidden">
                <div
                    className={cn("h-full rounded-full", color)}
                    style={{ width: `${value}%` }}
                />
            </div>
        </div>
    );
}
