"use client";

import { motion } from "framer-motion";
import { User, Plus } from "lucide-react";
import { useState } from "react";

const IDOLS = [
    { id: 1, name: "LeBron James", image: "https://i.pravatar.cc/150?u=lebron", status: "live" },
    { id: 2, name: "Serena Williams", image: "https://i.pravatar.cc/150?u=serena", status: "online" },
    { id: 3, name: "Lewis Hamilton", image: "https://i.pravatar.cc/150?u=lewis", status: "offline" },
    { id: 4, name: "Cristiano Ronaldo", image: "https://i.pravatar.cc/150?u=cr7", status: "playing" },
    { id: 5, name: "Simone Biles", image: "https://i.pravatar.cc/150?u=simone", status: "online" },
];

interface IdolDockProps {
    onSelectIdol: (id: string) => void;
}

export function IdolDock({ onSelectIdol }: IdolDockProps) {
    return (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[100] pointer-events-auto">
            <div className="flex items-end gap-3 px-4 py-3 bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl">
                {IDOLS.map((idol) => (
                    <DockIcon key={idol.id} idol={idol} onClick={() => onSelectIdol(String(idol.id))} />
                ))}

                <div className="w-[1px] h-10 bg-white/10 mx-1" />

                <button className="w-12 h-12 rounded-xl bg-white/5 hover:bg-white/20 border border-white/10 flex items-center justify-center text-white transition-all hover:-translate-y-2 group">
                    <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                </button>
            </div>
        </div>
    );
}

function DockIcon({ idol, onClick }: { idol: any, onClick: () => void }) {
    const [hovered, setHovered] = useState(false);

    return (
        <motion.div
            className="relative group cursor-pointer"
            onClick={onClick}
            onHoverStart={() => setHovered(true)}
            onHoverEnd={() => setHovered(false)}
            whileHover={{ y: -10, scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
        >
            <div className="w-14 h-14 rounded-xl overflow-hidden border-2 border-transparent group-hover:border-white transition-colors relative">
                <img src={idol.image} alt={idol.name} className="w-full h-full object-cover" />

                {/* Chat Overlay on Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-[10px] font-bold text-white">CHAT</span>
                </div>
            </div>

            {/* Status Dot */}
            <div className={`absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full border-2 border-black z-10 ${idol.status === 'live' ? 'bg-red-500 animate-pulse' :
                idol.status === 'online' ? 'bg-green-500' :
                    idol.status === 'playing' ? 'bg-yellow-500' : 'bg-gray-500'
                }`} />

            {/* Tooltip */}
            {hovered && (
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute -top-10 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-1 bg-black text-white text-xs font-bold rounded-lg"
                >
                    {idol.name}
                </motion.div>
            )}
        </motion.div>
    );
}
