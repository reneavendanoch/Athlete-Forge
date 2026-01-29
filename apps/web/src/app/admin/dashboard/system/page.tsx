"use client";

import { useEffect, useState } from "react";
import {
    Activity,
    Server,
    Database,
    ShieldAlert,
    CheckCircle,
    AlertTriangle,
    XCircle,
    Search,
    RefreshCw,
    Clock
} from "lucide-react";
import { getAuditLogs, getSystemHealth, AuditLog, SystemMetric } from "@/app/actions/admin-audit";
import { cn } from "@/lib/utils";

export default function SystemHealthPage() {
    const [metrics, setMetrics] = useState<SystemMetric[]>([]);
    const [logs, setLogs] = useState<AuditLog[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");

    const loadData = async () => {
        setIsLoading(true);
        // Simulate network request
        const [metricData, logData] = await Promise.all([
            getSystemHealth(),
            getAuditLogs()
        ]);
        setMetrics(metricData);
        setLogs(logData);
        setIsLoading(false);
    };

    useEffect(() => {
        loadData();
    }, []);

    const filteredLogs = logs.filter(log =>
        log.adminName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.action.toLowerCase().includes(searchQuery.toLowerCase()) ||
        log.details.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700 pb-20">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <Activity className="w-8 h-8 text-primary" />
                        System Health & Audit
                    </h1>
                    <p className="text-muted-foreground">Real-time infrastructure monitoring and security logs.</p>
                </div>
                <button
                    onClick={loadData}
                    className="p-2 hover:bg-muted rounded-full transition-colors self-start md:self-auto"
                    title="Refresh Status"
                >
                    <RefreshCw className={cn("w-5 h-5", isLoading && "animate-spin")} />
                </button>
            </header>

            {/* System Status Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                {metrics.map((metric) => (
                    <StatusCard key={metric.name} metric={metric} />
                ))}
            </div>

            {/* Audit Logs Section */}
            <div className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <ShieldAlert className="w-5 h-5 text-muted-foreground" />
                        Audit Trail
                    </h2>
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search logs..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full bg-muted/50 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary outline-none"
                        />
                    </div>
                </div>

                <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-muted/50 border-b border-border text-muted-foreground font-medium uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4">Timestamp</th>
                                <th className="px-6 py-4">Admin</th>
                                <th className="px-6 py-4">Action</th>
                                <th className="px-6 py-4">Details</th>
                                <th className="px-6 py-4 text-center">Severity</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {filteredLogs.map((log) => (
                                <tr key={log.id} className="hover:bg-muted/30 transition-colors">
                                    <td className="px-6 py-4 text-muted-foreground font-mono text-xs">
                                        {log.timestamp}
                                    </td>
                                    <td className="px-6 py-4 font-bold">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xs font-bold">
                                                {log.adminName.charAt(0)}
                                            </div>
                                            {log.adminName}
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className="font-mono text-xs bg-muted px-2 py-1 rounded">
                                            {log.action}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-muted-foreground">
                                        {log.details}
                                        {log.resourceId && (
                                            <span className="ml-2 font-mono text-xs opacity-50">[{log.resourceId}]</span>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-center">
                                        <SeverityBadge severity={log.severity} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function StatusCard({ metric }: { metric: SystemMetric }) {
    return (
        <div className="bg-card border border-border p-4 rounded-xl shadow-sm hover:shadow-md transition-shadow relative overflow-hidden">
            <div className="flex justify-between items-start mb-2">
                <span className="text-sm font-bold text-muted-foreground">{metric.name}</span>
                {metric.status === 'healthy' && <CheckCircle className="w-4 h-4 text-green-500" />}
                {metric.status === 'degraded' && <AlertTriangle className="w-4 h-4 text-yellow-500 animate-pulse" />}
                {metric.status === 'down' && <XCircle className="w-4 h-4 text-red-500 animate-pulse" />}
            </div>

            <div className="flex flex-col gap-1">
                <div className="text-sm font-mono flex items-center gap-2">
                    <span className={cn(
                        "w-2 h-2 rounded-full",
                        metric.status === 'healthy' ? "bg-green-500" :
                            metric.status === 'degraded' ? "bg-yellow-500" : "bg-red-500"
                    )} />
                    {metric.status.toUpperCase()}
                </div>
                <div className="flex justify-between items-end mt-2">
                    <div className="text-xs text-muted-foreground">
                        Latency: <span className="font-mono text-foreground font-bold">{metric.latency}ms</span>
                    </div>
                    <div className="text-xs text-muted-foreground">
                        Uptime: <span className="font-mono text-foreground font-bold">{metric.uptime}%</span>
                    </div>
                </div>
            </div>

            {/* Semantic Background Tint */}
            <div className={cn(
                "absolute inset-0 opacity-5 pointer-events-none",
                metric.status === 'healthy' ? "bg-green-500" :
                    metric.status === 'degraded' ? "bg-yellow-500" : "bg-red-500"
            )} />
        </div>
    );
}

function SeverityBadge({ severity }: { severity: string }) {
    if (severity === 'critical') return <span className="px-2 py-0.5 bg-red-500/20 text-red-600 rounded text-xs font-bold uppercase border border-red-500/30">Critical</span>;
    if (severity === 'high') return <span className="px-2 py-0.5 bg-orange-500/20 text-orange-600 rounded text-xs font-bold uppercase border border-orange-500/30">High</span>;
    if (severity === 'medium') return <span className="px-2 py-0.5 bg-yellow-500/20 text-yellow-600 rounded text-xs font-bold uppercase border border-yellow-500/30">Medium</span>;
    return <span className="px-2 py-0.5 bg-green-500/20 text-green-600 rounded text-xs font-bold uppercase border border-green-500/30">Low</span>;
}
