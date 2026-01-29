"use client";

import { useState } from "react";
import { X, Send, Shield, UserPlus, CheckCircle2 } from "lucide-react";
import { inviteAdmin } from "@/app/actions/admin-team";
import { ADMIN_ROLES } from "@/config/admin-roles";

interface InviteAdminModalProps {
    onClose: () => void;
    onInviteSuccess: () => void;
}

export function InviteAdminModal({ onClose, onInviteSuccess }: InviteAdminModalProps) {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [roleId, setRoleId] = useState(ADMIN_ROLES[1].id); // Default to Financial Officer
    const [isSending, setIsSending] = useState(false);
    const [success, setSuccess] = useState(false);

    const selectedRole = ADMIN_ROLES.find(r => r.id === roleId);

    const handleInvite = async () => {
        if (!email || !name) return;

        setIsSending(true);
        try {
            await inviteAdmin(email, roleId, name);
            setSuccess(true);
            setTimeout(() => {
                onInviteSuccess();
                onClose();
            }, 1500);
        } catch (error) {
            console.error(error);
            alert("Failed to send invite");
            setIsSending(false);
        }
    };

    if (success) {
        return (
            <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                <div className="bg-card border border-border w-full max-w-md rounded-xl shadow-2xl p-8 flex flex-col items-center text-center animate-in zoom-in-95 duration-200">
                    <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-4">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Invite Sent!</h3>
                    <p className="text-muted-foreground">
                        <span className="font-bold text-foreground">{name}</span> has been invited as a <span className="font-bold text-foreground">{selectedRole?.label}</span>.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 rounded-full text-primary">
                            <UserPlus className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">Invite New Admin</h3>
                            <p className="text-xs text-muted-foreground font-medium">Add a team member to the dashboard.</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-muted rounded-full transition-colors">
                        <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-5 overflow-y-auto">
                    {/* Personal Info */}
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase text-muted-foreground">Full Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg p-2.5 text-sm font-medium"
                                placeholder="e.g. John Doe"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <label className="text-xs font-bold uppercase text-muted-foreground">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-background border border-border rounded-lg p-2.5 text-sm font-medium"
                                placeholder="john@example.com"
                            />
                        </div>
                    </div>

                    {/* Role Selection */}
                    <div className="space-y-3">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Assign Role</label>
                        <div className="grid grid-cols-1 gap-2">
                            {ADMIN_ROLES.map((role) => (
                                <button
                                    key={role.id}
                                    onClick={() => setRoleId(role.id)}
                                    className={`relative flex items-start gap-3 p-3 rounded-lg border text-left transition-all ${roleId === role.id
                                            ? "bg-primary/5 border-primary ring-1 ring-primary"
                                            : "bg-background border-border hover:border-foreground/30"
                                        }`}
                                >
                                    <div className={`mt-0.5 p-1.5 rounded-full ${roleId === role.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"}`}>
                                        <Shield className="w-3 h-3" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold">{role.label}</div>
                                        <div className="text-xs text-muted-foreground leading-relaxed">
                                            {role.description}
                                        </div>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-border bg-muted/30 flex justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleInvite}
                        disabled={isSending || !name || !email}
                        className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                        {isSending ? "Sending Invite..." : "Send Invite"}
                    </button>
                </div>
            </div>
        </div>
    );
}
