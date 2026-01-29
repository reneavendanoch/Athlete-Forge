"use client";

import { FanSubscriptionManager } from "@/features/athlete/components/fan-subscription-manager";
import { ExpensesManager } from "@/features/athlete/components/expenses-manager";
import { InvestmentManager } from "@/features/athlete/components/investment-manager";
import { LiabilityManager } from "@/features/athlete/components/liability-manager";
import { FinancialOverview } from "@/features/athlete/components/financial-overview";
import { Users, TrendingUp, DollarSign, Activity, Wallet, CreditCard, PieChart, Globe, Landmark, Building2, Scale, LayoutDashboard } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useEffect, useState } from "react";
import { getFinancialSummary, updateFinancialSettings } from "@/app/actions/finance";
import { getWealthSummary } from "@/app/actions/wealth";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TaxRegulationManager } from "./tax-regulation-manager";

import { useGlobalContext } from "@/context/global-context";


const COUNTRY_TO_REGION: Record<string, string> = {
    'US': 'USA',
    'GB': 'UK',
    'ES': 'Spain',
    'FR': 'France',
    'BR': 'Brazil',
    'DE': 'Germany',
    'IT': 'Italy',
    'CN': 'China',
    'JP': 'Japan',
    'KR': 'Korea',
    'RU': 'Russia',
    'IN': 'India',
    'SA': 'Saudi',
    // LATAM
    'AR': 'Argentina',
    'BO': 'Bolivia',
    'CL': 'Chile',
    'CO': 'Colombia',
    'EC': 'Ecuador',
    'PY': 'Paraguay',
    'PE': 'Peru',
    'UY': 'Uruguay',
    'VE': 'Venezuela'
};

const REGION_TO_ISO: Record<string, string> = Object.entries(COUNTRY_TO_REGION).reduce((acc, [iso, region]) => {
    acc[region] = iso;
    return acc;
}, {} as Record<string, string>);

export function SubscriptionsModule() {
    const { setRegion, region } = useGlobalContext(); // Added region
    const [summary, setSummary] = useState({
        monthlyBurn: 0,
        totalMonthlyRevenue: 0,
        ebitda: 0,
        netIncome: 0,
        estimatedMonthlyTax: 0,
        expenseCount: 0,
        settings: { tax_residence: 'US', currency: 'USD' }
    });

    const [wealth, setWealth] = useState({
        netWorth: 0,
        totalAssets: 0,
        totalLiabilities: 0
    });

    useEffect(() => {
        loadSummary();
    }, []);

    // Sync Global Region -> Tax Residence Selector
    useEffect(() => {
        const mappedISO = REGION_TO_ISO[region];
        if (mappedISO && summary.settings.tax_residence !== mappedISO) {
            setSummary(prev => ({
                ...prev,
                settings: { ...prev.settings, tax_residence: mappedISO }
            }));
        }
    }, [region]);

    const loadSummary = async () => {
        try {
            const [finData, wealthData] = await Promise.all([
                getFinancialSummary(),
                getWealthSummary()
            ]);
            // Only update if we don't have a pending optimistic update mismatch
            // Actually, safe to just update, but let's allow the region sync to take precedence if needed
            setSummary(finData);
            setWealth(wealthData);
        } catch (e) {
            console.error(e);
        }
    };

    const handleCountryChange = async (val: string) => {
        // 1. Optimistic UI Update (Local + Global)
        setSummary(prev => ({
            ...prev,
            settings: { ...prev.settings, tax_residence: val }
        }));

        const mappedRegion = COUNTRY_TO_REGION[val];
        if (mappedRegion) {
            setRegion(mappedRegion);
        }

        // 2. Update Backend (Background)
        try {
            await updateFinancialSettings({ tax_residence: val });
        } catch (e) {
            console.error("Failed to persist tax residence:", e);
        }

        // 3. Reload to get authoritative data (optional, maybe skip to avoid flicker if DB is slow)
        // loadSummary(); 
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h2 className="text-2xl font-black tracking-tight">Financials</h2>
                    <p className="text-muted-foreground">Master your wealth, cash flow, and assets.</p>
                </div>

                <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-muted-foreground" />
                    <Select value={summary.settings?.tax_residence} onValueChange={handleCountryChange}>
                        <SelectTrigger className="w-[180px] h-9">
                            <SelectValue placeholder="Tax Residence" />
                        </SelectTrigger>
                        <SelectContent className="max-h-[300px]">
                            <SelectItem value="US">🇺🇸 United States</SelectItem>
                            <SelectItem value="GB">🇬🇧 United Kingdom</SelectItem>
                            <SelectItem value="ES">🇪🇸 Spain</SelectItem>
                            <SelectItem value="FR">🇫🇷 France</SelectItem>
                            <SelectItem value="DE">🇩🇪 Germany</SelectItem>
                            <SelectItem value="AE">🇦🇪 UAE (Dubai)</SelectItem>
                            <SelectItem value="BR">🇧🇷 Brazil</SelectItem>
                            <SelectItem value="CN">🇨🇳 China</SelectItem>

                            {/* South America */}
                            <SelectItem value="AR">🇦🇷 Argentina</SelectItem>
                            <SelectItem value="BO">🇧🇴 Bolivia</SelectItem>
                            <SelectItem value="CL">🇨🇱 Chile</SelectItem>
                            <SelectItem value="CO">🇨🇴 Colombia</SelectItem>
                            <SelectItem value="EC">🇪🇨 Ecuador</SelectItem>
                            <SelectItem value="PY">🇵🇾 Paraguay</SelectItem>
                            <SelectItem value="PE">🇵🇪 Peru</SelectItem>
                            <SelectItem value="UY">🇺🇾 Uruguay</SelectItem>
                            <SelectItem value="VE">🇻🇪 Venezuela</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <Tabs defaultValue="overview" className="space-y-6">
                <TabsList className="bg-slate-100 p-1 rounded-xl h-auto flex flex-wrap justify-start">
                    <TabsTrigger value="overview" className="gap-2"><LayoutDashboard className="w-4 h-4" /> Overview</TabsTrigger>
                    <TabsTrigger value="revenue" className="gap-2"><Wallet className="w-4 h-4" /> Income Streams</TabsTrigger>
                    <TabsTrigger value="expenses" className="gap-2"><CreditCard className="w-4 h-4" /> Expenses</TabsTrigger>
                    <TabsTrigger value="assets" className="gap-2"><Building2 className="w-4 h-4" /> Assets</TabsTrigger>
                    <TabsTrigger value="liabilities" className="gap-2"><Scale className="w-4 h-4" /> Debt</TabsTrigger>
                </TabsList>

                <TabsContent value="overview" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                    <FinancialOverview summary={summary} wealth={wealth} />

                    {/* Tax Manager Module */}
                    <div className="mt-8">
                        <TaxRegulationManager
                            countryCode={summary.settings?.tax_residence || 'US'}
                            financialSummary={summary}
                        />
                    </div>
                </TabsContent>

                <TabsContent value="revenue" className="space-y-6 animate-in fade-in slide-in-from-bottom-2">
                    {/* Main Manager Component */}
                    <div className="bg-card border rounded-2xl shadow-xl overflow-hidden p-6">
                        <div className="mb-6">
                            <h2 className="text-xl font-black tracking-tight">Income Sources</h2>
                            <p className="text-muted-foreground text-sm">Manage your subscriptions, external revenue, and merchandise.</p>
                        </div>
                        <FanSubscriptionManager athleteId="current-user" initialMode="athlete" hideControls />
                    </div>
                </TabsContent>

                <TabsContent value="expenses" className="animate-in fade-in slide-in-from-bottom-2">
                    <ExpensesManager />
                </TabsContent>

                <TabsContent value="assets" className="animate-in fade-in slide-in-from-bottom-2">
                    <InvestmentManager />
                </TabsContent>

                <TabsContent value="liabilities" className="animate-in fade-in slide-in-from-bottom-2">
                    <LiabilityManager />
                </TabsContent>
            </Tabs>

        </div>
    );
}
