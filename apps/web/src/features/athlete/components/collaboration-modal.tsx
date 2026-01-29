"use client";

import { X, Handshake } from "lucide-react";
import { CollaborationManager } from "./collaboration-manager";
import { useEffect } from "react";

interface CollaborationModalProps {
    isOpen: boolean;
    onClose: () => void;
    athleteName: string;
    athleteId: string; // Added prop
}

export function CollaborationModal({ isOpen, onClose, athleteName, athleteId }: CollaborationModalProps) {
    // ... (rest of logic)

    {/* Content */ }
    <div className="p-6 md:p-8 overflow-y-auto bg-muted/10">
        <CollaborationManager athleteId={athleteId} />
    </div>
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="bg-card w-full max-w-2xl rounded-3xl shadow-2xl border relative z-10 overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="flex justify-end p-4 absolute top-0 right-0 z-20">
                    <button
                        onClick={onClose}
                        className="bg-black/20 hover:bg-black/40 backdrop-blur-sm p-2 rounded-full text-white/80 hover:text-white transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Hero / Header Visual */}
                <div className="bg-slate-900 text-white p-8 relative overflow-hidden shrink-0">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-900 opacity-90" />
                    <div className="absolute -top-24 -left-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />

                    <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold mb-4 border border-white/10">
                            <Handshake className="w-3 h-3 text-blue-300" />
                            Official Partnership Inquiry
                        </div>
                        <h2 className="text-3xl font-black mb-2 tracking-tight">Partner with {athleteName}</h2>
                        <p className="text-blue-100 text-sm max-w-md">
                            Connect directly for sponsorships, events, and media opportunities. Please review the guidelines below.
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 overflow-y-auto bg-muted/10">
                    <CollaborationManager athleteId={athleteId} />
                </div>
            </div>
        </div>
    );
}
