import { Terminal, Cpu } from "lucide-react";

export function AIInsights() {
    return (
        <div className="h-full flex flex-col">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-purple-400" />
                    Forge AI Insights
                </h3>
                <span className="text-[10px] uppercase font-bold text-purple-400/50 border border-purple-500/20 px-2 py-0.5 rounded-full">v2.4.0 Online</span>
            </div>

            <div className="flex-1 bg-black/60 rounded-xl border border-white/10 p-4 font-mono text-xs space-y-3 overflow-hidden relative">
                <div className="absolute inset-0 bg-purple-500/5 pointer-events-none" />

                <div className="flex gap-3 text-slate-400">
                    <span className="text-purple-500 select-none">{">"}</span>
                    <p>Analyzing global transfer patterns...</p>
                </div>
                <div className="flex gap-3 text-slate-300">
                    <span className="text-purple-500 select-none">{">"}</span>
                    <p>Alert: <span className="text-white font-bold">Lamine Yamal</span> market value surge detected (+12%). Recommendation: Review contract clauses.</p>
                </div>
                <div className="flex gap-3 text-slate-400">
                    <span className="text-purple-500 select-none">{">"}</span>
                    <p>Scanning South American U-19 leagues for high-potential defenders...</p>
                </div>
                <div className="flex gap-3 text-emerald-400">
                    <span className="text-purple-500 select-none">{">"}</span>
                    <p>Match Found: 3 candidates identified in Brazil Série A.</p>
                </div>
                <div className="flex gap-3 text-slate-400 animate-pulse">
                    <span className="text-purple-500 select-none">{">"}</span>
                    <p>_</p>
                </div>
            </div>
        </div>
    );
}
