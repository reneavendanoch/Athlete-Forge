export interface AdminRole {
    id: string;
    label: string;
    description: string;
    permissions: string[];
}

export const ADMIN_ROLES: AdminRole[] = [
    {
        id: "super_admin",
        label: "Super Admin",
        description: "Full access to all system features. Can manage other admins.",
        permissions: ["*"]
    },
    {
        id: "financial_officer",
        label: "Financial Officer",
        description: "Manages payouts, subscriptions, and revenue. Cannot ban users or edit content.",
        permissions: ["view_financials", "manage_payouts", "manage_subscriptions"]
    },
    {
        id: "support_lead",
        label: "Support Lead",
        description: "Manages user bans, verification, and disputes. No financial access.",
        permissions: ["manage_users", "ban_users", "verify_users", "view_reports"]
    },
    {
        id: "content_manager",
        label: "Content Manager",
        description: "Curates featured athletes and moderates public profiles.",
        permissions: ["manage_content", "edit_profiles", "manage_features"]
    }
];
