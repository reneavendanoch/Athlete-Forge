import { ScoutSidebar } from "@/components/scout/scout-sidebar";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Scout Portal | Athlete Forge",
    description: "Professional talent discovery and management tools.",
};

export default function ScoutLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background">
            <ScoutSidebar />
            <main className="pl-64 min-h-screen">
                {children}
            </main>
        </div>
    );
}
