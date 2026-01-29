import { MainNav } from "@/components/layout/main-nav";
import { Sidebar } from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

export default function ForgeLayout({ children }: { children: ReactNode }) {
    return (
        <div className="min-h-screen bg-background text-foreground flex flex-col">
            <MainNav />

            <div className="flex flex-1 container mx-auto pt-8 gap-8">
                {/* Forge Sidebar */}
                <aside className="w-64 hidden md:flex flex-col gap-2">
                    <div className="px-4 py-2 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        The Forge <span className="text-foreground/60">| Management</span>
                    </div>

                    <nav className="space-y-1">
                        <Link href="/forge" className="flex items-center gap-3 px-4 py-3 rounded-xl bg-primary/10 text-primary font-bold transition-colors">
                            <span>📊</span> Overview
                        </Link>
                        <Link href="/forge/profile" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors font-medium">
                            <span>👤</span> Profile Editor
                        </Link>
                        <Link href="/forge/content" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors font-medium">
                            <span>🎨</span> Content Studio
                        </Link>
                        <Link href="/forge/vault" className="flex items-center gap-3 px-4 py-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors font-medium">
                            <span>🔒</span> The Vault
                        </Link>
                    </nav>
                </aside>

                {/* Main Content Area */}
                <main className="flex-1 bg-card rounded-3xl border border-border p-8 shadow-sm">
                    {children}
                </main>
            </div>
        </div>
    );
}
