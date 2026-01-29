import { AdminSidebar } from "@/features/admin/components/admin-sidebar";

export default function AdminDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-background flex">
            <AdminSidebar />
            <main className="flex-1 overflow-auto bg-muted/20">
                {children}
            </main>
        </div>
    );
}
