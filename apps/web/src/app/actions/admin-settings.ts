"use server";

export interface FeatureFlag {
    id: string;
    label: string;
    description: string;
    isEnabled: boolean;
    beta?: boolean;
}

export interface PlatformSettings {
    siteName: string;
    supportEmail: string;
    maintenanceMode: boolean;
    registrationsOpen: boolean;
    featureFlags: FeatureFlag[];
}

// Mock In-Memory Store (resets on server restart)
let MOCK_SETTINGS: PlatformSettings = {
    siteName: "Athlete Forge",
    supportEmail: "support@athleteforge.com",
    maintenanceMode: false,
    registrationsOpen: true,
    featureFlags: [
        { id: "ai_insights", label: "AI Business Insights", description: "Enable predictive analytics for revenue and churn.", isEnabled: true, beta: true },
        { id: "crypto_payouts", label: "Crypto Payouts", description: "Allow payouts via USDC/ETH.", isEnabled: false, beta: true },
        { id: "new_onboarding", label: "v2 Onboarding Flow", description: "Test the new gamified signup experience.", isEnabled: false },
        { id: "dark_mode_default", label: "Force Dark Mode", description: "Default all new users to dark theme.", isEnabled: true },
    ]
};

export async function getPlatformSettings(): Promise<PlatformSettings> {
    // Simulate latency
    await new Promise(resolve => setTimeout(resolve, 500));
    return MOCK_SETTINGS;
}

export async function updatePlatformSettings(updates: Partial<PlatformSettings>) {
    console.log("[Settings] Updating platform config:", updates);
    MOCK_SETTINGS = { ...MOCK_SETTINGS, ...updates };

    // Simulate latency
    await new Promise(resolve => setTimeout(resolve, 800));

    return { success: true, settings: MOCK_SETTINGS };
}

export async function toggleFeatureFlag(flagId: string, isEnabled: boolean) {
    console.log(`[Settings] Toggling flag ${flagId} to ${isEnabled}`);
    MOCK_SETTINGS.featureFlags = MOCK_SETTINGS.featureFlags.map(flag =>
        flag.id === flagId ? { ...flag, isEnabled } : flag
    );

    await new Promise(resolve => setTimeout(resolve, 400));

    return { success: true };
}
