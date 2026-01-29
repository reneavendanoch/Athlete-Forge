import { createClient } from "@/lib/supabase/server";

export type Role = 'owner' | 'head_scout' | 'regional_scout' | 'readonly';

export async function getCurrentUserRole() {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) return null;

    const { data: member } = await supabase
        .from('organization_members')
        .select('role, organization_id')
        .eq('user_id', user.id)
        .single();

    return member ? { role: member.role as Role, orgId: member.organization_id } : null;
}

export async function checkRole(allowedRoles: Role[]) {
    const userRole = await getCurrentUserRole();
    if (!userRole) return false;
    return allowedRoles.includes(userRole.role);
}

// Map of permissions
export const PERMISSIONS = {
    VIEW_ALL_TARGETS: ['owner', 'head_scout', 'readonly'],
    EDIT_TARGETS: ['owner', 'head_scout', 'regional_scout'],
    MANAGE_BILLING: ['owner'],
    INVITE_MEMBERS: ['owner', 'head_scout'],
};
