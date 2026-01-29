"use client";

import { FileText, Download, Eye, Lock, ShieldCheck, Clock, MoreVertical, File } from "lucide-react";
import { cn } from "@/lib/utils";

interface VaultDocument {
    id: string;
    title: string;
    type: "contract" | "financial" | "medical" | "legal";
    date: string;
    size: string;
    status: "active" | "expired" | "pending";
    accessLevel: "private" | "agent" | "club";
}

const MOCK_DOCS: VaultDocument[] = [
    { id: "1", title: "Standard Player Contract - 2024/25", type: "contract", date: "2024-05-15", size: "2.4 MB", status: "active", accessLevel: "club" },
    { id: "2", title: "Endorsement Agreement - Nike", type: "contract", date: "2024-02-10", size: "1.1 MB", status: "active", accessLevel: "agent" },
    { id: "3", title: "Medical Clearance Form", type: "medical", date: "2024-08-01", size: "850 KB", status: "active", accessLevel: "club" },
    { id: "4", title: "Tax Return 2023", type: "financial", date: "2024-04-12", size: "4.2 MB", status: "active", accessLevel: "private" },
    { id: "5", title: "MRI Scan Report - Left Knee", type: "medical", date: "2023-11-20", size: "15 MB", status: "expired", accessLevel: "club" },
    { id: "6", title: "Representation Mandate", type: "legal", date: "2023-01-01", size: "500 KB", status: "expired", accessLevel: "agent" },
];

export function DocumentVault() {
    return (
        <div className="space-y-4">
            {MOCK_DOCS.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between p-4 bg-card border rounded-xl hover:border-primary/50 transition-colors group">
                    <div className="flex items-center gap-4">
                        <div className={cn(
                            "w-10 h-10 rounded-lg flex items-center justify-center bg-muted",
                            doc.type === "contract" && "bg-blue-500/10 text-blue-600",
                            doc.type === "medical" && "bg-red-500/10 text-red-600",
                            doc.type === "financial" && "bg-green-500/10 text-green-600",
                            doc.type === "legal" && "bg-amber-500/10 text-amber-600",
                        )}>
                            <FileText className="w-5 h-5" />
                        </div>
                        <div>
                            <div className="font-semibold text-sm flex items-center gap-2">
                                {doc.title}
                                {doc.status === "active" && <span className="w-1.5 h-1.5 rounded-full bg-green-500" />}
                            </div>
                            <div className="text-xs text-muted-foreground flex items-center gap-3 mt-1">
                                <span>{doc.date}</span>
                                <span>•</span>
                                <span>{doc.size}</span>
                                <span>•</span>
                                <span className={cn(
                                    "px-1.5 py-0.5 rounded uppercase text-[10px] font-bold tracking-wider",
                                    doc.accessLevel === "private" && "bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-400",
                                    doc.accessLevel === "agent" && "bg-indigo-100 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400",
                                    doc.accessLevel === "club" && "bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400",
                                )}>
                                    {doc.accessLevel} ONLY
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-muted rounded-full transition-colors" title="Preview">
                            <Eye className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 hover:bg-muted rounded-full transition-colors" title="Download">
                            <Download className="w-4 h-4 text-muted-foreground" />
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}
