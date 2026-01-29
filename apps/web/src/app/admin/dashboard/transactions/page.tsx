"use client";

import { useEffect, useState } from "react";
import {
    getAdminTransactions,
    getAdminSubscriptions,
    getPayouts,
    refundTransaction,
    manageSubscription,
    markPayoutComplete,
    AdminTransaction,
    AdminSubscription,
    AdminPayout
} from "@/app/actions/admin-transactions";
import {
    RefreshCcw,
    Download,
    Filter,
    Search as SearchIcon,
    MoreHorizontal,
    CreditCard,
    Users,
    Ban,
    Pause,
    Play,
    Undo2,
    CheckCircle2,
    Clock,
    DollarSign,
    Briefcase,
    Trophy,
    UserCircle,
    Building2,
    Landmark,
    X,
    Mail
} from "lucide-react";
import { cn } from "@/lib/utils";
import { CommunicationModal } from "@/components/admin/CommunicationModal";

export default function TransactionsPage() {
    const [activeTab, setActiveTab] = useState<'transactions' | 'subscriptions' | 'payouts'>('transactions');
    const [payoutRoleFilter, setPayoutRoleFilter] = useState<'all' | 'athlete' | 'scout' | 'club'>('all');

    // Data State
    const [transactions, setTransactions] = useState<AdminTransaction[]>([]);
    const [subscriptions, setSubscriptions] = useState<AdminSubscription[]>([]);
    const [payouts, setPayouts] = useState<AdminPayout[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Modal State
    const [manualPayoutStart, setManualPayoutStart] = useState<AdminPayout | null>(null);
    const [messagingRecipient, setMessagingRecipient] = useState<{ id: string, name: string } | null>(null);

    const [searchQuery, setSearchQuery] = useState("");

    const loadData = async () => {
        setIsLoading(true);
        try {
            const [txData, subData, payoutData] = await Promise.all([
                getAdminTransactions(),
                getAdminSubscriptions(),
                getPayouts()
            ]);
            setTransactions(txData);
            setSubscriptions(subData);
            setPayouts(payoutData);
        } catch (error) {
            console.error("Failed to load admin financial data", error);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadData();
    }, []);

    const handleRefund = async (id: string) => {
        if (!confirm("Are you sure you want to refund this transaction?")) return;
        const res = await refundTransaction(id);
        if (res.success) {
            alert("Refund processed successfully");
            loadData();
        } else {
            alert(`Failed to refund: ${res.error}`);
        }
    };

    const handleSubAction = async (id: string, action: 'cancel' | 'pause' | 'resume') => {
        if (!confirm(`Are you sure you want to ${action} this subscription?`)) return;
        const res = await manageSubscription(id, action);
        if (res.success) {
            loadData();
        } else {
            alert(`Failed to ${action} subscription: ${res.error}`);
        }
    };

    const handleManualPayout = async (method: string, ref: string) => {
        if (!manualPayoutStart) return;

        const res = await markPayoutComplete(manualPayoutStart.beneficiaryId, method, ref);
        if (res.success) {
            // Optimistic Update
            setPayouts(prev => prev.map(p =>
                p.beneficiaryId === manualPayoutStart.beneficiaryId
                    ? { ...p, status: 'paid', payoutMethod: method as any }
                    : p
            ));
            setManualPayoutStart(null);
            alert("Payout marked as complete");
        } else {
            alert("Failed to mark payout: " + res.error);
        }
    };

    // --- Filtering Logic ---
    const filteredTransactions = transactions.filter(t =>
    (t.description?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.customer_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        t.id.includes(searchQuery))
    );

    const filteredSubscriptions = subscriptions.filter(s =>
    (s.product_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.customer_email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.id.includes(searchQuery))
    );

    const filteredPayouts = payouts.filter(p =>
        (payoutRoleFilter === 'all' || p.role === payoutRoleFilter) &&
        p.beneficiaryName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalPlatformRevenue = payouts.reduce((sum, p) => sum + p.platformFee, 0);

    return (
        <div className="p-8 max-w-[1600px] mx-auto space-y-8 animate-in fade-in duration-500 relative">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-foreground">Global Transactions</h1>
                    <p className="text-muted-foreground mt-1">
                        God Mode Control Center for all platform financials.
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={loadData}
                        className="p-2 hover:bg-muted rounded-full transition-colors"
                        title="Refresh Data"
                    >
                        <RefreshCcw className={cn("w-5 h-5", isLoading && "animate-spin")} />
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-muted hover:bg-muted/80 rounded-lg text-sm font-bold transition-colors">
                        <Download className="w-4 h-4" />
                        Export CSV
                    </button>
                </div>
            </div>

            {/* Metrics Overview (Mini) */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <MetricCard
                    label="Volume (24h)"
                    value="$12,450.00"
                    trend="+15%"
                    icon={CreditCard}
                    trendUp
                />
                <MetricCard
                    label="Platform Revenue"
                    value={`$${(totalPlatformRevenue / 100).toFixed(2)}`}
                    trend="Net Fees"
                    icon={DollarSign}
                    trendUp={true}
                    color="text-blue-500"
                />
                <MetricCard
                    label="Active Subs"
                    value={subscriptions.filter(s => s.status === 'active').length.toString()}
                    trend="+4"
                    icon={Users}
                    trendUp
                />
                <MetricCard
                    label="Churn Rate"
                    value="1.2%"
                    trend="-0.5%"
                    icon={Ban}
                    trendUp={false}
                    color="text-green-500"
                />
            </div>

            {/* Controls Row */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-card p-2 rounded-xl border border-border/50 shadow-sm">
                {/* Tabs */}
                <div className="flex items-center gap-1">
                    <TabButton
                        active={activeTab === 'transactions'}
                        onClick={() => setActiveTab('transactions')}
                    >
                        Transactions
                    </TabButton>
                    <TabButton
                        active={activeTab === 'subscriptions'}
                        onClick={() => setActiveTab('subscriptions')}
                    >
                        Subscriptions
                    </TabButton>
                    <TabButton
                        active={activeTab === 'payouts'}
                        onClick={() => setActiveTab('payouts')}
                    >
                        Payouts
                    </TabButton>
                </div>

                {/* Search */}
                <div className="relative w-full md:w-96">
                    <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search users, plans, transactions..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-muted/50 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                    />
                </div>
            </div>

            {/* Payout Role Filters */}
            {activeTab === 'payouts' && (
                <div className="flex items-center gap-2 animate-in slide-in-from-top-2 duration-300">
                    <FilterButton
                        active={payoutRoleFilter === 'all'}
                        onClick={() => setPayoutRoleFilter('all')}
                        label="All Accounts"
                    />
                    <FilterButton
                        active={payoutRoleFilter === 'athlete'}
                        onClick={() => setPayoutRoleFilter('athlete')}
                        label="Athletes"
                        icon={Trophy}
                    />
                    <FilterButton
                        active={payoutRoleFilter === 'scout'}
                        onClick={() => setPayoutRoleFilter('scout')}
                        label="Scouts"
                        icon={Briefcase}
                    />
                    <FilterButton
                        active={payoutRoleFilter === 'club'}
                        onClick={() => setPayoutRoleFilter('club')}
                        label="Clubs"
                        icon={Building2}
                    />
                </div>
            )}

            {/* Content */}
            <div className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-sm min-h-[500px]">
                {isLoading ? (
                    <div className="flex items-center justify-center h-96">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                            <p className="text-muted-foreground text-sm font-medium">Syncing with Stripe...</p>
                        </div>
                    </div>
                ) : (
                    <>
                        {activeTab === 'transactions' && <TransactionsTable data={filteredTransactions} onRefund={handleRefund} />}
                        {activeTab === 'subscriptions' && <SubscriptionsTable data={filteredSubscriptions} onAction={handleSubAction} />}
                        {activeTab === 'payouts' && (
                            <PayoutsTable
                                data={filteredPayouts}
                                onProcess={setManualPayoutStart}
                                onMessage={(beneficiary) => setMessagingRecipient(beneficiary)}
                            />
                        )}
                    </>
                )}
            </div>

            {/* Manual Payout Modal */}
            {manualPayoutStart && (
                <ManualPayoutModal
                    payout={manualPayoutStart}
                    onClose={() => setManualPayoutStart(null)}
                    onConfirm={handleManualPayout}
                />
            )}

            {/* Communication Modal */}
            {messagingRecipient && (
                <CommunicationModal
                    recipient={messagingRecipient}
                    onClose={() => setMessagingRecipient(null)}
                    onSend={() => {
                        alert("Message sent successfully");
                        setMessagingRecipient(null);
                    }}
                />
            )}
        </div>
    );
}

// --- Sub-Components ---

function ManualPayoutModal({ payout, onClose, onConfirm }: {
    payout: AdminPayout,
    onClose: () => void,
    onConfirm: (method: string, ref: string) => void
}) {
    const [method, setMethod] = useState("wise");
    const [reference, setReference] = useState("");

    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border w-full max-w-md rounded-xl shadow-2xl p-6 space-y-4 animate-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between">
                    <h3 className="text-lg font-bold">Process Manual Payout</h3>
                    <button onClick={onClose} className="p-1 hover:bg-muted rounded-full">
                        <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg space-y-2 text-sm">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Beneficiary:</span>
                        <span className="font-bold">{payout.beneficiaryName}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Amount Due:</span>
                        <span className="font-bold font-mono text-green-500">${(payout.netPayout / 100).toFixed(2)}</span>
                    </div>
                </div>

                <div className="space-y-3">
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Transfer Method</label>
                        <select
                            value={method}
                            onChange={(e) => setMethod(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg p-2.5 text-sm"
                        >
                            <option value="wise">Wise (TransferWise)</option>
                            <option value="paypal">PayPal</option>
                            <option value="crypto">Crypto (USDC/ETH)</option>
                            <option value="wire">Bank Wire</option>
                        </select>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Reference ID / Note</label>
                        <input
                            type="text"
                            placeholder="e.g. #Transfer-88293"
                            value={reference}
                            onChange={(e) => setReference(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg p-2.5 text-sm"
                        />
                    </div>
                </div>

                <div className="flex gap-2 pt-2">
                    <button onClick={onClose} className="flex-1 px-4 py-2 rounded-lg font-bold text-sm hover:bg-muted transition-colors">
                        Cancel
                    </button>
                    <button
                        onClick={() => onConfirm(method, reference)}
                        disabled={!reference}
                        className="flex-1 px-4 py-2 rounded-lg font-bold text-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                        Mark as Paid
                    </button>
                </div>
            </div>
        </div>
    );
}

function MetricCard({ label, value, trend, icon: Icon, trendUp, color }: any) {
    return (
        <div className="bg-card border border-border/50 p-5 rounded-xl flex items-center justify-between shadow-sm">
            <div>
                <p className="text-sm text-muted-foreground font-medium mb-1">{label}</p>
                <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-black">{value}</span>
                    <span className={cn("text-xs font-bold", color ? color : (trendUp ? "text-green-500" : "text-emerald-500"))}>
                        {trend}
                    </span>
                </div>
            </div>
            <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                <Icon className="w-5 h-5 text-primary" />
            </div>
        </div>
    );
}

function TabButton({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "px-6 py-2.5 text-sm font-bold rounded-lg transition-all",
                active
                    ? "bg-primary/10 text-primary border border-primary/20 shadow-sm"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
            )}
        >
            {children}
        </button>
    );
}

function FilterButton({ label, active, onClick, icon: Icon }: any) {
    return (
        <button
            onClick={onClick}
            className={cn(
                "px-4 py-1.5 text-xs font-bold rounded-full transition-all flex items-center gap-2 border",
                active
                    ? "bg-foreground text-background border-foreground"
                    : "bg-background text-muted-foreground border-border hover:border-foreground/50"
            )}
        >
            {Icon && <Icon className="w-3 h-3" />}
            {label}
        </button>
    )
}

function TransactionsTable({ data, onRefund }: { data: AdminTransaction[], onRefund: (id: string) => void }) {
    if (data.length === 0) return <EmptyState label="No transactions match your search" />;

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground font-medium uppercase text-xs">
                    <tr>
                        <th className="px-6 py-4">Transaction ID</th>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Description</th>
                        <th className="px-6 py-4">Beneficiary</th>
                        <th className="px-6 py-4">Date</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Amount</th>
                        <th className="px-6 py-4 text-center">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                    {data.map((tx) => (
                        <tr key={tx.id} className="hover:bg-muted/30 transition-colors">
                            <td className="px-6 py-4 font-mono text-xs opacity-70">{tx.id}</td>
                            <td className="px-6 py-4 font-bold">{tx.customer_email}</td>
                            <td className="px-6 py-4 text-muted-foreground">{tx.description || '-'}</td>
                            <td className="px-6 py-4 text-muted-foreground font-medium">{tx.beneficiary?.name || '-'}</td>
                            <td className="px-6 py-4 text-muted-foreground">
                                {new Date(tx.created * 1000).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4">
                                <StatusBadge status={tx.status} />
                            </td>
                            <td className="px-6 py-4 text-right font-mono font-medium">
                                ${(tx.amount / 100).toFixed(2)}
                            </td>
                            <td className="px-6 py-4 text-center">
                                <button
                                    onClick={() => onRefund(tx.id)}
                                    disabled={tx.status === 'refunded'}
                                    className="p-2 hover:bg-red-500/10 text-red-500 rounded-md transition-colors disabled:opacity-30 disabled:hover:bg-transparent"
                                    title="Refund"
                                >
                                    <Undo2 className="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function SubscriptionsTable({ data, onAction }: { data: AdminSubscription[], onAction: (id: string, action: 'cancel' | 'pause' | 'resume') => void }) {
    if (data.length === 0) return <EmptyState label="No subscriptions match your search" />;

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground font-medium uppercase text-xs">
                    <tr>
                        <th className="px-6 py-4">Subscription ID</th>
                        <th className="px-6 py-4">Customer</th>
                        <th className="px-6 py-4">Plan</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4">Next Billing</th>
                        <th className="px-6 py-4 text-right">Value</th>
                        <th className="px-6 py-4 text-center">Controls</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                    {data.map((sub) => (
                        <tr key={sub.id} className="hover:bg-muted/30 transition-colors">
                            <td className="px-6 py-4 font-mono text-xs opacity-70">{sub.id}</td>
                            <td className="px-6 py-4 font-bold">{sub.customer_email}</td>
                            <td className="px-6 py-4">
                                <div className="flex flex-col">
                                    <span className="font-medium">{sub.product_name}</span>
                                    <span className="text-xs text-muted-foreground capitalize">{sub.plan_interval}ly</span>
                                </div>
                            </td>
                            <td className="px-6 py-4">
                                <StatusBadge status={sub.status} />
                            </td>
                            <td className="px-6 py-4 text-muted-foreground">
                                {new Date(sub.current_period_end * 1000).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-right font-mono font-medium">
                                ${(sub.plan_amount / 100).toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center justify-center gap-1">
                                    {sub.status === 'active' && (
                                        <button
                                            onClick={() => onAction(sub.id, 'pause')}
                                            className="p-1.5 hover:bg-yellow-500/10 text-yellow-500 rounded-md transition-colors"
                                            title="Pause Subscription"
                                        >
                                            <Pause className="w-4 h-4" />
                                        </button>
                                    )}
                                    {sub.status === 'past_due' && (
                                        <button
                                            onClick={() => onAction(sub.id, 'resume')}
                                            className="p-1.5 hover:bg-green-500/10 text-green-500 rounded-md transition-colors"
                                            title="Resume/Retry"
                                        >
                                            <Play className="w-4 h-4" />
                                        </button>
                                    )}
                                    <button
                                        onClick={() => onAction(sub.id, 'cancel')}
                                        disabled={sub.status === 'canceled'}
                                        className="p-1.5 hover:bg-red-500/10 text-red-500 rounded-md transition-colors disabled:opacity-30"
                                        title="Cancel Subscription"
                                    >
                                        <Ban className="w-4 h-4" />
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function PayoutsTable({
    data,
    onProcess,
    onMessage
}: {
    data: AdminPayout[],
    onProcess: (p: AdminPayout) => void,
    onMessage: (p: { id: string, name: string }) => void
}) {
    if (data.length === 0) return <EmptyState label="No payouts found" />;

    return (
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
                <thead className="bg-muted/50 border-b border-border text-muted-foreground font-medium uppercase text-xs">
                    <tr>
                        <th className="px-6 py-4">Beneficiary</th>
                        <th className="px-6 py-4">Role</th>
                        <th className="px-6 py-4">Total Generated</th>
                        <th className="px-6 py-4">Platform Fee</th>
                        <th className="px-6 py-4 text-right">Net Payout</th>
                        <th className="px-6 py-4 text-center">Payout Method</th>
                        <th className="px-6 py-4 text-center">Status</th>
                        <th className="px-6 py-4 text-right">Action</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-border/50">
                    {data.map((p, i) => (
                        <tr key={i} className="hover:bg-muted/30 transition-colors">
                            <td className="px-6 py-4 font-bold text-foreground">{p.beneficiaryName}</td>
                            <td className="px-6 py-4">
                                <RoleBadge role={p.role} />
                            </td>
                            <td className="px-6 py-4 font-mono">${(p.totalVolume / 100).toFixed(2)}</td>
                            <td className="px-6 py-4 font-mono text-blue-500">
                                ${(p.platformFee / 100).toFixed(2)} <span className="text-xs opacity-50">
                                    ({p.role === 'club' ? '10%' : p.role === 'scout' ? '15%' : '20%'})
                                </span>
                            </td>
                            <td className="px-6 py-4 font-mono text-right font-bold text-green-500">
                                ${(p.netPayout / 100).toFixed(2)}
                            </td>
                            <td className="px-6 py-4 text-center text-xs text-muted-foreground uppercase">
                                {p.payoutMethod.replace('_', ' ') || "None"}
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center justify-center gap-2">
                                    {p.status === 'paid' ? (
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-500/10 text-green-500 border border-green-500/20">
                                            <CheckCircle2 className="w-3 h-3" /> Paid
                                        </span>
                                    ) : p.status === 'unpayable' ? (
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-red-500/10 text-red-500 border border-red-500/20">
                                            <Ban className="w-3 h-3" /> No Method
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-yellow-500/10 text-yellow-500 border border-yellow-500/20">
                                            <Clock className="w-3 h-3" /> Pending
                                        </span>
                                    )}
                                </div>
                            </td>
                            <td className="px-6 py-4 text-right">
                                <div className="flex items-center justify-end gap-2">
                                    <button
                                        onClick={() => onMessage({ id: p.beneficiaryId, name: p.beneficiaryName })}
                                        className="p-2 hover:bg-muted text-muted-foreground hover:text-foreground rounded-lg transition-colors border border-transparent hover:border-border"
                                        title="Message Beneficiary"
                                    >
                                        <Mail className="w-4 h-4" />
                                    </button>
                                    {p.status !== 'paid' && (
                                        <button
                                            onClick={() => onProcess(p)}
                                            className="px-3 py-1.5 bg-primary text-primary-foreground text-xs font-bold rounded-lg hover:opacity-90 transition-opacity"
                                        >
                                            Process
                                        </button>
                                    )}
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

function RoleBadge({ role }: { role: string }) {
    if (role === 'club') return <span className="px-2 py-0.5 bg-blue-500/10 text-blue-500 rounded text-xs font-bold uppercase">Club</span>;
    if (role === 'scout') return <span className="px-2 py-0.5 bg-purple-500/10 text-purple-500 rounded text-xs font-bold uppercase">Scout</span>;
    return <span className="px-2 py-0.5 bg-orange-500/10 text-orange-500 rounded text-xs font-bold uppercase">Athlete</span>;
}

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        succeeded: "bg-green-500/10 text-green-500 border-green-500/20",
        active: "bg-green-500/10 text-green-500 border-green-500/20",
        pending: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
        past_due: "bg-orange-500/10 text-orange-500 border-orange-500/20",
        failed: "bg-red-500/10 text-red-500 border-red-500/20",
        canceled: "bg-gray-500/10 text-gray-400 border-gray-500/20",
        refunded: "bg-purple-500/10 text-purple-500 border-purple-500/20",
    };

    const style = styles[status] || "bg-gray-500/10 text-gray-400";

    return (
        <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-bold border capitalize", style)}>
            {status.replace('_', ' ')}
        </span>
    );
}

function EmptyState({ label = "No records found" }: { label?: string }) {
    return (
        <div className="flex flex-col items-center justify-center h-64 text-muted-foreground bg-muted/20">
            <Filter className="w-12 h-12 mb-4 opacity-20" />
            <p className="font-medium">{label}</p>
        </div>
    );
}
