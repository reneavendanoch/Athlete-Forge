import { ArrowUpRight, ArrowDownRight, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_TICKER_DATA = [
    { symbol: "YAMAL", name: "Lamine Yamal", change: "+12.4%", trend: "up" },
    { symbol: "BELLINGHAM", name: "Jude Bellingham", change: "+2.1%", trend: "up" },
    { symbol: "REYNOLDS", name: "Reynolds (F1)", change: "-5.3%", trend: "down" },
    { symbol: "CLARK", name: "Caitlin Clark", change: "+8.7%", trend: "up" },
    { symbol: "BONMATI", name: "Aitana Bonmatí", change: "+1.2%", trend: "up" },
    { symbol: "JAMES", name: "Bronny James", change: "-1.4%", trend: "down" },
];

export function MarketTicker() {
    return (
        <div className="w-full bg-black/40 border-y border-white/5 backdrop-blur-sm overflow-hidden flex items-center h-10 mb-8">
            <div className="flex items-center gap-2 px-4 border-r border-white/10 h-full bg-cyan-950/20">
                <Activity className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-wider whitespace-nowrap">Market Pulse</span>
            </div>

            {/* Scrolling Ticker Wrapper */}
            <div className="flex-1 overflow-hidden relative group cursor-pointer">
                <div className="flex items-center gap-8 animate-ticker whitespace-nowrap hover:[animation-play-state:paused] py-2">
                    {[...MOCK_TICKER_DATA, ...MOCK_TICKER_DATA, ...MOCK_TICKER_DATA].map((item, i) => (
                        <div key={i} className="flex items-center gap-2 text-xs font-mono">
                            <span className="font-bold text-slate-400">{item.symbol}</span>
                            <span className={cn(
                                "flex items-center gap-0.5 font-bold",
                                item.trend === "up" ? "text-emerald-400" : "text-rose-400"
                            )}>
                                {item.change}
                                {item.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            </span>
                        </div>
                    ))}
                </div>

                {/* Left/Right Fade Edges */}
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-slate-950 to-transparent pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-slate-950 to-transparent pointer-events-none" />
            </div>
        </div>
    );
}
