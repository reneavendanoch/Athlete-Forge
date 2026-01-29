"use server";

import { ADMIN_ROLES, AdminRole } from "@/config/admin-roles";

export async function inviteAdmin(email: string, roleId: string, name: string) {
    // Mock Implementation
    console.log(`[Admin Invite] Inviting ${name} (${email}) as ${roleId}`);

    await new Promise(resolve => setTimeout(resolve, 1000)); // Simulate delay

    return { success: true };
}

export async function getAdminTeam() {
    // Mock Data
    return [
        { id: "adm_1", name: "You", email: "admin@athleteforge.com", role: "Super Admin", status: "active" },
        { id: "adm_2", name: "Sarah Accountant", email: "finance@athleteforge.com", role: "Financial Officer", status: "active" },
    ];
}
