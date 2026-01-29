"use client";

import { useState } from "react";
import { AdminUserTable } from "@/features/admin/components/admin-user-table";
import { InviteAdminModal } from "@/components/admin/InviteAdminModal";

export default function AdminUsersPage() {
    const [showInviteModal, setShowInviteModal] = useState(false);

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700 relative">
            <header className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight">User Database</h1>
                    <p className="text-muted-foreground">Manage access, verification, and community safety.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setShowInviteModal(true)}
                        className="bg-primary text-primary-foreground px-6 py-2 rounded-xl text-sm font-bold hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                    >
                        + Add Admin
                    </button>
                </div>
            </header>

            <AdminUserTable />

            {showInviteModal && (
                <InviteAdminModal
                    onClose={() => setShowInviteModal(false)}
                    onInviteSuccess={() => {
                        // In a real app, we might refresh the admin list here
                        console.log("Invite flow complete");
                    }}
                />
            )}
        </div>
    );
}
