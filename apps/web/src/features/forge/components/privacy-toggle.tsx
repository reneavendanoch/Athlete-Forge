"use client";

import { Globe, Lock, Users } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export type PrivacyLevel = 'public' | 'team' | 'private';

interface PrivacyToggleProps {
    initialLevel?: PrivacyLevel;
    onChange?: (level: PrivacyLevel) => void;
}

export function PrivacyToggle({ initialLevel = 'public', onChange }: PrivacyToggleProps) {
    const [level, setLevel] = useState<PrivacyLevel>(initialLevel);

    const toggle = () => {
        const next: Record<PrivacyLevel, PrivacyLevel> = {
            'public': 'team',
            'team': 'private',
            'private': 'public'
        };
        const newLevel = next[level];
        setLevel(newLevel);
        onChange?.(newLevel);
    };

    return (
        <button
            type="button"
            onClick={toggle}
            className={cn(
                "flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all border",
                level === 'public' && "bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20",
                level === 'team' && "bg-blue-500/10 text-blue-500 border-blue-500/20 hover:bg-blue-500/20",
                level === 'private' && "bg-zinc-800 text-zinc-400 border-zinc-700 hover:bg-zinc-700"
            )}
            title={`Visibility: ${level}`}
        >
            {level === 'public' && <><Globe className="w-3 h-3" /> Public</>}
            {level === 'team' && <><Users className="w-3 h-3" /> Team</>}
            {level === 'private' && <><Lock className="w-3 h-3" /> Private</>}
        </button>
    );
}
