"use client";

import { useState } from "react";
import { X, UserPlus, FileText } from "lucide-react";
import { cn } from "@/lib/utils";
import { StaffRole, StaffMember } from "../data/mock-coaching-data";

interface AddStaffModalProps {
    isOpen: boolean;
    onClose: () => void;
    onAdd: (member: Omit<StaffMember, 'id' | 'clubId'> & { clubId?: string }) => void;
}

export function AddStaffModal({ isOpen, onClose, onAdd }: AddStaffModalProps) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState<StaffRole>("field_coach");
    const [avatar, setAvatar] = useState("https://i.pravatar.cc/150?u=new");

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Mock Credential Generation
        const tempCode = `${role.split('_')[0].toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}`;

        onAdd({
            name,
            email,
            role,
            avatar,
            tempPassword: tempCode
        });
        // Reset and close
        setName("");
        setEmail("");
        setRole("field_coach");
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-card w-full max-w-md rounded-2xl shadow-2xl border p-6 m-4 animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="text-xl font-bold flex items-center gap-2">
                        <UserPlus className="w-5 h-5 text-primary" />
                        Hire New Staff
                    </h3>
                    <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Full Name</label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. John Smith"
                            className="w-full p-3 rounded-xl bg-muted/50 border focus:border-primary outline-none transition-colors"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email Address</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="john@club.com"
                            className="w-full p-3 rounded-xl bg-muted/50 border focus:border-primary outline-none transition-colors"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium">Role</label>
                        <div className="grid grid-cols-2 gap-2">
                            {(['head_coach', 'field_coach', 'physio', 'analyst'] as StaffRole[]).map((r) => (
                                <button
                                    key={r}
                                    type="button"
                                    onClick={() => setRole(r)}
                                    className={cn(
                                        "p-2 text-xs font-bold uppercase rounded-lg border transition-all",
                                        role === r
                                            ? "bg-primary/10 border-primary text-primary"
                                            : "hover:bg-muted border-transparent bg-muted/30 text-muted-foreground"
                                    )}
                                >
                                    {r.replace('_', ' ')}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="p-3 bg-blue-500/10 text-blue-600 rounded-xl text-xs font-medium flex items-start gap-2">
                        <FileText className="w-4 h-4 mt-0.5 shrink-0" />
                        A temporary access code will be generated automatically for this user.
                    </div>

                    <div className="pt-4 flex gap-3">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-3 rounded-xl font-bold hover:bg-muted transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-3 rounded-xl bg-primary text-primary-foreground font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                        >
                            Hire Staff
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
