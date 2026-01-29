"use client";

import { X } from "lucide-react";
import { FanSubscriptionManager } from "./fan-subscription-manager";
import { useEffect } from "react";

interface FanSubscriptionModalProps {
    isOpen: boolean;
    onClose: () => void;
    athleteId: string;
}

export function FanSubscriptionModal({ isOpen, onClose, athleteId }: FanSubscriptionModalProps) {
    // Prevent scrolling when modal is open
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
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 to-purple-800 opacity-90" />
                    {/* Abstract shapes */}
                    <div className="absolute -top-24 -right-24 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-black/50 to-transparent" />

                    <div className="relative z-10 text-center">
                        <h2 className="text-3xl font-black mb-2 tracking-tight">Join the Team</h2>
                        <p className="text-slate-200 text-sm max-w-md mx-auto">
                            Support my journey and get exclusive access to behind-the-scenes content, training logs, and live streams.
                        </p>
                    </div>
                </div>

                {/* Content */}
                <div className="p-6 md:p-8 overflow-y-auto bg-muted/10">
                    <FanSubscriptionManager initialMode="fan" hideControls={true} athleteId={athleteId} />
                </div>
            </div>
        </div>
    );
}

