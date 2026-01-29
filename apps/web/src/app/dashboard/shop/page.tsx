import { ShopModule } from "@/features/athlete/components/shop-module";

export default function ShopPage() {
    return (
        <div className="min-h-screen p-6 space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black tracking-tighter">Shop & Gear</h1>
                    <p className="text-muted-foreground">Manage your affiliate products, discount codes, and merchandise.</p>
                </div>
            </div>

            {/* Main Module */}
            <ShopModule />
        </div>
    );
}
