import { useState } from "react";
import { StaffMember } from "../data/mock-coaching-data";
import { Shield, MoreHorizontal, Mail, CheckCircle2, XCircle, RefreshCw, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface StaffAccessManagerProps {
    staff: StaffMember[];
    onInvite: () => void;
    onManage: (id: string) => void;
}

export function StaffAccessManager({ staff, onInvite, onManage }: StaffAccessManagerProps) {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredStaff = staff.filter(s =>
        s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        s.role.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="bg-card border rounded-2xl shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-2">

            {/* Header */}
            <div className="p-6 border-b flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-xl font-bold flex items-center gap-2">
                        <Shield className="w-6 h-6 text-primary" />
                        Access Control & Permissions
                    </h2>
                    <p className="text-sm text-muted-foreground">Manage accounts, assign roles, and audit access logs.</p>
                </div>
                <div className="flex gap-3">
                    <input
                        type="text"
                        placeholder="Search staff..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="bg-muted px-4 py-2 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20"
                    />
                    <button
                        onClick={onInvite}
                        className="bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-bold shadow-md hover:bg-primary/90 transition-colors"
                    >
                        + Grant New Access
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-muted/50 text-muted-foreground uppercase text-[10px] font-bold tracking-wider">
                        <tr>
                            <th className="px-6 py-3">Staff Member</th>
                            <th className="px-6 py-3">Role</th>
                            <th className="px-6 py-3">Permissions</th>
                            <th className="px-6 py-3">Credential Status</th>
                            <th className="px-6 py-3">Last Active</th>
                            <th className="px-6 py-3 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {filteredStaff.map((member) => (
                            <tr key={member.id} className="group hover:bg-muted/30 transition-colors">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <img src={member.avatar} alt={member.name} className="w-10 h-10 rounded-full object-cover bg-muted" />
                                        <div>
                                            <div className="font-bold">{member.name}</div>
                                            <div className="text-xs text-muted-foreground">{member.email || "no-email@club.com"}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={cn(
                                        "inline-flex w-fit items-center px-2 py-0.5 rounded text-xs font-bold capitalize border",
                                        member.role === 'head_coach' ? "bg-purple-100 text-purple-700 border-purple-200" :
                                            member.role === 'physio' ? "bg-green-100 text-green-700 border-green-200" :
                                                "bg-blue-100 text-blue-700 border-blue-200"
                                    )}>
                                        {member.role.replace('_', ' ')}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex gap-4">
                                        <div className="flex items-center gap-2" title="Assign Work to Athletes">
                                            <div className={cn("w-4 h-4 rounded border flex items-center justify-center transition-colors", member.permissions?.canAssignWork ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground/30")}>
                                                {member.permissions?.canAssignWork && <CheckCircle2 className="w-3 h-3" />}
                                            </div>
                                            <span className="text-xs font-medium text-muted-foreground">Assign</span>
                                        </div>
                                        <div className="flex items-center gap-2" title="Internal Communication">
                                            <div className={cn("w-4 h-4 rounded border flex items-center justify-center transition-colors", member.permissions?.canCommunicate ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground/30")}>
                                                {member.permissions?.canCommunicate && <CheckCircle2 className="w-3 h-3" />}
                                            </div>
                                            <span className="text-xs font-medium text-muted-foreground">Chat</span>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                        <span className="font-medium">Active</span>
                                        {/* Mocking a 'Pending' state for demo */}
                                    </div>
                                </td>
                                <td className="px-6 py-4 font-mono text-xs text-muted-foreground">
                                    {Math.floor(Math.random() * 24)}h ago
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <button className="p-2 hover:bg-muted rounded-full" title="Copy Access Link">
                                            <Copy className="w-4 h-4 text-muted-foreground" />
                                        </button>
                                        <button
                                            onClick={() => onManage(member.id)}
                                            className="p-2 hover:bg-muted rounded-full" title="Manage Settings"
                                        >
                                            <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="p-4 bg-muted/20 border-t text-center">
                <p className="text-xs text-muted-foreground">
                    <span className="font-bold">Security Note:</span> All staff actions are logged. Credentials expire every 90 days unless renewed.
                </p>
            </div>
        </div>
    );
}
