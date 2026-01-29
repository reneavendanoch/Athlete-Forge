import { AdCampaign } from "@/features/marketplace/data/mock-ads";
import { ExternalLink } from "lucide-react";
import Link from "next/link";

interface MarketplaceAdUnitProps {
    ad: AdCampaign;
}

export function MarketplaceAdUnit({ ad }: MarketplaceAdUnitProps) {
    if (!ad) return null;

    return (
        <div className="group relative overflow-hidden rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-all">
            {/* Sponsored Label */}
            <div className="absolute top-3 right-3 z-10 px-2 py-1 bg-black/60 backdrop-blur-md rounded text-[10px] font-bold text-white uppercase tracking-wider">
                Sponsored
            </div>

            {/* Content Container */}
            <div className="flex flex-col h-full">
                {/* Image Section */}
                <div className="relative h-48 w-full overflow-hidden">
                    <img
                        src={ad.image}
                        alt={ad.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    {/* Brand Overlay */}
                    <div className="absolute bottom-3 left-3 flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-white p-1 shadow-sm">
                            <img src={ad.brandLogo} alt={ad.brandName} className="w-full h-full object-contain" />
                        </div>
                        <span className="text-white font-bold text-sm text-shadow">{ad.brandName}</span>
                    </div>
                </div>

                {/* Details Section */}
                <div className="p-4 flex flex-col flex-1">
                    <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-1 line-clamp-1">{ad.title}</h3>
                    <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-4 line-clamp-2 flex-1">{ad.description}</p>

                    <Link
                        href={ad.ctaLink || '#'}
                        className="flex items-center justify-center gap-2 w-full py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-900 dark:text-white text-xs font-bold rounded-lg transition-colors"
                    >
                        {ad.ctaText} <ExternalLink className="w-3 h-3" />
                    </Link>
                </div>
            </div>
        </div>
    );
}
