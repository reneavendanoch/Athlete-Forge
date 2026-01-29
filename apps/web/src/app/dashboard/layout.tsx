import { DashboardSidebar } from "@/components/layout/DashboardSidebar";
import { DashboardHeader } from "@/components/layout/DashboardHeader";
import { SiteFooter } from "@/components/layout/footer";
import { SubscriptionSuccessHandler } from "@/components/subscription-success-handler";

export const dynamic = "force-dynamic";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-muted/10">
            <SubscriptionSuccessHandler />
            <DashboardSidebar />
            <div className="flex-1 flex flex-col min-h-screen">
                <DashboardHeader />
                <main className="flex-1 p-4 md:p-6 lg:p-8">
                    {children}
                </main>
                <div className="px-8 pb-8">
                    <SiteFooter />
                </div>
            </div>
        </div>
    );
}
