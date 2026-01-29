"use client";

import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { updateTargetStatus, removeTarget } from "@/actions/scout";
import { useToast } from "@/components/ui/use-toast";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Trash2, ExternalLink } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface Target {
    id: string;
    athlete_id: string;
    status: string;
    notes: string;
    created_at: string;
    athlete: {
        id: string;
        full_name: string;
        username: string;
        avatar_url: string | null;
        sport: string | null;
        role: string;
        location: string | null;
    };
}

interface ScoutTargetsViewProps {
    initialTargets: any[];
}

export function ScoutTargetsView({ initialTargets }: ScoutTargetsViewProps) {
    const [targets, setTargets] = useState<Target[]>(initialTargets);
    const { toast } = useToast();

    const handleStatusChange = async (targetId: string, newStatus: string) => {
        // Optimistic update
        setTargets(prev => prev.map(t => t.id === targetId ? { ...t, status: newStatus } : t));

        const result = await updateTargetStatus(targetId, newStatus);
        if (!result.success) {
            toast({ title: "Error", description: "Failed to update status", variant: "destructive" });
            // Revert
            // In a real app we'd fetch or keep previous state better
        }
    };

    const handleRemove = async (targetId: string) => {
        if (!confirm("Remove this athlete from your targets?")) return;

        setTargets(prev => prev.filter(t => t.id !== targetId));
        const result = await removeTarget(targetId);

        if (result.success) {
            toast({ title: "Removed", description: "Athlete removed from targets." });
        } else {
            toast({ title: "Error", description: "Failed to remove target", variant: "destructive" });
        }
    };

    if (targets.length === 0) {
        return (
            <div className="text-center py-20 text-slate-500 bg-slate-900/50 rounded-xl border border-slate-800">
                <p>You haven't added any athletes to your targets list yet.</p>
                <Link href="/scout/dashboard/talent" className="text-blue-400 hover:underline mt-2 inline-block">
                    Browse Talent Market
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
            <table className="w-full text-left text-sm">
                <thead>
                    <tr className="border-b border-slate-800 bg-slate-950/50">
                        <th className="px-6 py-4 font-medium text-slate-400">Athlete</th>
                        <th className="px-6 py-4 font-medium text-slate-400">Status</th>
                        <th className="px-6 py-4 font-medium text-slate-400">Date Added</th>
                        <th className="px-6 py-4 font-medium text-slate-400 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {targets.map((target) => (
                        <tr key={target.id} className="border-b border-slate-800/50 hover:bg-slate-800/30 transition-colors">
                            <td className="px-6 py-4">
                                <Link href={`/athlete/${target.athlete.username}`} className="flex items-center gap-3 group">
                                    <Avatar className="h-10 w-10 border border-slate-700">
                                        <AvatarImage src={target.athlete.avatar_url || ""} />
                                        <AvatarFallback>{target.athlete.full_name.substring(0, 2).toUpperCase()}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="font-bold text-white group-hover:text-blue-400 transition-colors flex items-center gap-2">
                                            {target.athlete.full_name}
                                            <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                        <div className="text-slate-500 text-xs">
                                            {target.athlete.sport} • {target.athlete.location}
                                        </div>
                                    </div>
                                </Link>
                            </td>
                            <td className="px-6 py-4">
                                <Select defaultValue={target.status} onValueChange={(val) => handleStatusChange(target.id, val)}>
                                    <SelectTrigger className="w-[140px] h-8 bg-slate-950 border-slate-700 text-slate-300">
                                        <SelectValue />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="contacted">Contacted</SelectItem>
                                        <SelectItem value="interested">Interested</SelectItem>
                                        <SelectItem value="negotiating">Negotiating</SelectItem>
                                        <SelectItem value="contract_sent">Contract Sent</SelectItem>
                                        <SelectItem value="archived">Archived</SelectItem>
                                    </SelectContent>
                                </Select>
                            </td>
                            <td className="px-6 py-4 text-slate-400">
                                {new Date(target.created_at).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-right">
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="h-8 w-8 text-slate-500 hover:text-red-400 hover:bg-red-500/10"
                                    onClick={() => handleRemove(target.id)}
                                >
                                    <Trash2 className="w-4 h-4" />
                                </Button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
