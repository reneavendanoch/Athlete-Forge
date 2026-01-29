"use client";

import { useState } from "react";
import {
    Search,
    MoreVertical,
    Shield,
    Ban,
    CheckCircle,
    Mail,
    Filter,
    Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Mock Data for User Table
const MOCK_USERS = [
    { id: "usr_1", name: "Sarah Connor", handle: "@sarah_training", role: "Athlete", status: "active", email: "sarah@example.com", joined: "Oct 12, 2024", risk: "low" },
    { id: "usr_2", name: "Manchester Scout", handle: "@mufc_scout_1", role: "Scout", status: "verified", email: "scouting@manutd.com", joined: "Sep 28, 2024", risk: "low" },
    { id: "usr_3", name: "Thunder FC", handle: "@thunder_fc", role: "Club", status: "verified", email: "admin@thunderfc.com", joined: "Nov 01, 2024", risk: "low" },
    { id: "usr_4", name: "Bot Account 99", handle: "@bot_99", role: "Fan", status: "banned", email: "spam@bot.net", joined: "Today", risk: "high" },
    { id: "usr_5", name: "Elena K.", handle: "@elena_gym", role: "Athlete", status: "active", email: "elena@gym.com", joined: "Dec 05, 2024", risk: "medium" },
    { id: "usr_6", name: "Global Agent", handle: "@agent_007", role: "Scout", status: "pending", email: "agent@agency.com", joined: "Yesterday", risk: "low" },
    { id: "usr_7", name: "Speed Demon", handle: "@speedy", role: "Athlete", status: "active", email: "run@fast.com", joined: "Aug 15, 2024", risk: "low" },
];

export function AdminUserTable() {
    const [searchTerm, setSearchTerm] = useState("");
    const [filterRole, setFilterRole] = useState("all");

    const filteredUsers = MOCK_USERS.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.handle.toLowerCase().includes(searchTerm.toLowerCase()) ||
            user.email.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesRole = filterRole === "all" || user.role.toLowerCase() === filterRole.toLowerCase();
        return matchesSearch && matchesRole;
    });

    return (
        <div className="space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 justify-between">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search users by name, handle, or email..."
                        className="w-full bg-background border border-border rounded-xl pl-10 pr-4 py-2.5 text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="flex gap-2">
                    <select
                        className="bg-background border border-border rounded-xl px-4 py-2.5 text-foreground text-sm outline-none focus:border-primary"
                        value={filterRole}
                        onChange={(e) => setFilterRole(e.target.value)}
                    >
                        <option value="all">All Roles</option>
                        <option value="athlete">Athletes</option>
                        <option value="club">Clubs</option>
                        <option value="scout">Scouts</option>
                        <option value="fan">Fans</option>
                    </select>
                    <Button variant="outline" className="border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted">
                        <Filter className="w-4 h-4 mr-2" /> Filter
                    </Button>
                    <Button variant="outline" className="border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted">
                        <Download className="w-4 h-4 mr-2" /> Export
                    </Button>
                </div>
            </div>

            {/* Table */}
            <div className="bg-card border border-border rounded-2xl overflow-hidden">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-muted/50 border-b border-border">
                            <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">User</th>
                            <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Role</th>
                            <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Status</th>
                            <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Joined</th>
                            <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider">Risk Score</th>
                            <th className="p-4 text-xs font-bold text-muted-foreground uppercase tracking-wider text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                        {filteredUsers.map((user) => (
                            <tr key={user.id} className="group hover:bg-muted/30 transition-colors">
                                <td className="p-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-xs font-bold text-muted-foreground">
                                            {user.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-bold text-foreground text-sm">{user.name}</div>
                                            <div className="text-xs text-muted-foreground">{user.handle}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="p-4">
                                    <span className={cn(
                                        "px-2 py-1 rounded-md text-[10px] font-bold uppercase",
                                        user.role === "Athlete" && "bg-blue-500/10 text-blue-500",
                                        user.role === "Club" && "bg-purple-500/10 text-purple-500",
                                        user.role === "Scout" && "bg-green-500/10 text-green-500",
                                        user.role === "Fan" && "bg-zinc-500/10 text-zinc-500",
                                    )}>
                                        {user.role}
                                    </span>
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        {user.status === 'verified' && <CheckCircle className="w-4 h-4 text-blue-500" />}
                                        {user.status === 'banned' && <Ban className="w-4 h-4 text-red-500" />}
                                        <span className={cn(
                                            "capitalize text-sm font-medium",
                                            user.status === 'active' && "text-green-500",
                                            user.status === 'verified' && "text-blue-500",
                                            user.status === 'pending' && "text-yellow-500",
                                            user.status === 'banned' && "text-red-500",
                                        )}>
                                            {user.status}
                                        </span>
                                    </div>
                                </td>
                                <td className="p-4 text-sm text-muted-foreground font-mono">
                                    {user.joined}
                                </td>
                                <td className="p-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-full h-1.5 w-16 bg-muted rounded-full overflow-hidden">
                                            <div className={cn("h-full rounded-full",
                                                user.risk === 'low' && "w-[10%] bg-green-500",
                                                user.risk === 'medium' && "w-[50%] bg-yellow-500",
                                                user.risk === 'high' && "w-[90%] bg-destructive",
                                            )} />
                                        </div>
                                        <span className="text-xs font-bold text-muted-foreground uppercase">{user.risk}</span>
                                    </div>
                                </td>
                                <td className="p-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-colors" title="Email User">
                                            <Mail className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 hover:bg-destructive/10 rounded-lg text-muted-foreground hover:text-destructive transition-colors" title="Ban User">
                                            <Ban className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 hover:bg-muted rounded-lg text-muted-foreground hover:text-foreground transition-colors">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="flex items-center justify-between text-sm text-muted-foreground">
                <div>Showing {filteredUsers.length} of {MOCK_USERS.length} users</div>
                <div className="flex gap-2">
                    <button className="px-3 py-1 rounded bg-background border border-border hover:bg-muted hover:text-foreground disabled:opacity-50" disabled>Previous</button>
                    <button className="px-3 py-1 rounded bg-background border border-border hover:bg-muted hover:text-foreground">Next</button>
                </div>
            </div>
        </div>
    );
}
