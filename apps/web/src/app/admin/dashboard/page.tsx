import { DollarSign, Megaphone, TrendingUp, Users, AlertTriangle } from "lucide-react";
import { MarketplaceAdUnit } from "@/features/marketplace/components/marketplace-ad-unit";
import { MOCK_ADS } from "@/features/marketplace/data/mock-ads";
import { cn } from "@/lib/utils";

export default function AdminDashboardPage() {
    const pendingAds = MOCK_ADS.slice(0, 2);

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight">Platform Overview</h1>
                    <p className="text-muted-foreground">Real-time system monitoring and moderation.</p>
                </div>
                <div className="flex gap-2">
                    <button className="bg-muted text-foreground px-4 py-2 rounded-lg text-sm font-bold hover:bg-muted/80 transition-colors">Export Logs</button>
                </div>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard
                    title="Total Users"
                    value="124,592"
                    change="+12% this week"
                    icon={Users}
                    color="text-blue-500"
                />
                <StatCard
                    title="Platform Revenue"
                    value="$1.2M"
                    change="+8.5% this month"
                    icon={DollarSign}
                    color="text-green-500"
                />
                <StatCard
                    title="Active Ads"
                    value="482"
                    change="94% fill rate"
                    icon={Megaphone}
                    color="text-purple-500"
                />
                <StatCard
                    title="Pending Reports"
                    value="14"
                    change="Requires Action"
                    icon={AlertTriangle}
                    color="text-red-500"
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Reports / Moderation */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-card border border-border rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-foreground">Recent Security Alerts</h3>
                            <button className="text-xs text-muted-foreground hover:text-foreground uppercase font-bold">View All</button>
                        </div>
                        <div className="space-y-4">
                            {[
                                { user: "@phantom_user", reason: "Bot behavior detected", time: "2m ago", severity: "high" },
                                { user: "@scout_runner", reason: "Suspicious DM activity", time: "15m ago", severity: "medium" },
                                { user: "@club_manager_fake", reason: "Impersonation", time: "1h ago", severity: "high" },
                            ].map((report, i) => (
                                <div key={i} className="flex items-center justify-between p-4 bg-muted/50 rounded-xl border border-border">
                                    <div className="flex items-center gap-4">
                                        <div className={`w-2 h-2 rounded-full ${report.severity === 'high' ? 'bg-destructive' : 'bg-yellow-500'}`} />
                                        <div>
                                            <div className="font-bold text-foreground text-sm">{report.user}</div>
                                            <div className="text-xs text-muted-foreground">{report.reason}</div>
                                        </div>
                                    </div>
                                    <div className="text-xs font-mono text-muted-foreground">{report.time}</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="bg-card border border-border rounded-2xl p-6">
                        <div className="flex items-center justify-between mb-6">
                            <h3 className="text-lg font-bold text-foreground">Ad Moderation Queue</h3>
                            <button className="text-xs text-muted-foreground hover:text-foreground uppercase font-bold">Review All</button>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {pendingAds.map(ad => (
                                <div key={ad.id} className="relative group">
                                    <MarketplaceAdUnit ad={ad} />
                                    <div className="absolute inset-0 bg-black/80 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl">
                                        <button className="bg-green-600 text-white px-4 py-2 rounded-lg font-bold text-sm">Approve</button>
                                        <button className="bg-red-600 text-white px-4 py-2 rounded-lg font-bold text-sm">Reject</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* System Health */}
                <div className="space-y-6">
                    <div className="bg-card border border-border rounded-2xl p-6">
                        <h3 className="text-lg font-bold text-foreground mb-6">System Status</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="text-sm text-muted-foreground">Database Load</span>
                                <span className="text-sm font-bold text-green-500">24%</span>
                            </div>
                            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                <div className="h-full w-[24%] bg-green-500 rounded-full" />
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <span className="text-sm text-muted-foreground">API Latency</span>
                                <span className="text-sm font-bold text-green-500">42ms</span>
                            </div>
                            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                <div className="h-full w-[12%] bg-green-500 rounded-full" />
                            </div>

                            <div className="flex items-center justify-between pt-2">
                                <span className="text-sm text-muted-foreground">Storage Usage</span>
                                <span className="text-sm font-bold text-yellow-500">78%</span>
                            </div>
                            <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                                <div className="h-full w-[78%] bg-yellow-500 rounded-full" />
                            </div>
                        </div>
                    </div>

                    <div className="p-6 bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl">
                        <h3 className="text-xl font-bold text-white mb-2">Revenue Spike!</h3>
                        <p className="text-indigo-100 text-sm mb-4">You hit a new MRR record of $1.2M thanks to the new Club Subscriptions.</p>
                        <button className="bg-white text-indigo-600 px-4 py-2 rounded-xl font-bold text-sm w-full">View Financial Report</button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, change, icon: Icon, color }: any) {
    return (
        <div className="bg-card border border-border rounded-2xl p-6 hover:border-border/80 transition-colors">
            <div className="flex items-start justify-between mb-4">
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center bg-muted", color)}>
                    <Icon className="w-5 h-5 opacity-80" />
                </div>
                <div className="flex items-center text-xs font-bold text-muted-foreground bg-muted/50 px-2 py-1 rounded">
                    <TrendingUp className="w-3 h-3 mr-1" />
                    {change}
                </div>
            </div>
            <div className="text-2xl font-black text-foreground">{value}</div>
            <div className="text-sm text-muted-foreground font-medium">{title}</div>
        </div>
    );
}
