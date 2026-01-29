"use server";

export interface AuditLog {
    id: string;
    adminName: string;
    action: string;
    details: string;
    resourceId?: string;
    severity: 'low' | 'medium' | 'high' | 'critical';
    timestamp: string;
}

export interface SystemMetric {
    name: string;
    status: 'healthy' | 'degraded' | 'down';
    latency: number; // ms
    uptime: number; // percentage
}

export async function getAuditLogs(): Promise<AuditLog[]> {
    // Simulate fetching logs
    return [
        { id: "log_1", adminName: "You", action: "INVITE_ADMIN", details: "Invited Sarah via email", severity: "medium", timestamp: "Just now" },
        { id: "log_2", adminName: "System", action: "AUTO_PAYOUT", details: "Processed 50 payouts", severity: "low", timestamp: "2 mins ago" },
        { id: "log_3", adminName: "Support Lead", action: "BAN_USER", details: "Banned user @bot_99", resourceId: "usr_4", severity: "high", timestamp: "1 hour ago" },
        { id: "log_4", adminName: "You", action: "REFUND", details: "Refunded txn_8829", resourceId: "txn_8829", severity: "medium", timestamp: "3 hours ago" },
        { id: "log_5", adminName: "Financial Officer", action: "EXPORT_DATA", details: "Downloaded CSV Financials", severity: "low", timestamp: "Yesterday" },
        { id: "log_6", adminName: "System", action: "DB_BACKUP", details: "Daily backup completed", severity: "low", timestamp: "Yesterday" },
    ];
}

export async function getSystemHealth(): Promise<SystemMetric[]> {
    // Simulate real-time checks
    return [
        { name: "Database (Postgres)", status: "healthy", latency: 45, uptime: 99.99 },
        { name: "API Gateway", status: "healthy", latency: 120, uptime: 99.95 },
        { name: "Storage (S3)", status: "healthy", latency: 200, uptime: 99.99 },
        { name: "Auth Service", status: "degraded", latency: 850, uptime: 99.50 }, // Simulated minor issue
        { name: "Search Engine", status: "healthy", latency: 15, uptime: 99.99 },
    ];
}
