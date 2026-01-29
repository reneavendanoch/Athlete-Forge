"use client";

import { useEffect, useState } from "react";
import { X, ExternalLink, Smartphone, Monitor } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface ProfilePreviewModalProps {
    isOpen: boolean;
    onClose: () => void;
    username: string;
}

export function ProfilePreviewModal({ isOpen, onClose, username }: ProfilePreviewModalProps) {
    const [viewMode, setViewMode] = useState<'desktop' | 'mobile'>('desktop');
    const [isLoaded, setIsLoaded] = useState(false);

    // Lock body scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
            setIsLoaded(false);
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [isOpen]);

    if (!isOpen) return null;

    const profileUrl = `/athlete/${username}`;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-md p-0 md:p-2 animate-in fade-in duration-200">
            {/* Modal Container */}
            <div className="bg-background w-full h-full md:h-[98vh] max-w-[1400px] rounded-none md:rounded-3xl shadow-2xl flex flex-col overflow-hidden border border-border/50 animate-in zoom-in-95 duration-200 ring-1 ring-white/10">

                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b bg-muted/5">
                    <div className="flex items-center gap-4">
                        <h2 className="font-bold text-lg">Public Profile Preview</h2>
                        {/* View Toggles */}
                        <div className="hidden md:flex bg-muted rounded-lg p-1 border">
                            <button
                                onClick={() => setViewMode('desktop')}
                                className={cn(
                                    "p-2 rounded-md transition-all",
                                    viewMode === 'desktop' ? "bg-background shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"
                                )}
                                title="Desktop View"
                            >
                                <Monitor className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setViewMode('mobile')}
                                className={cn(
                                    "p-2 rounded-md transition-all",
                                    viewMode === 'mobile' ? "bg-background shadow-sm text-primary" : "text-muted-foreground hover:text-foreground"
                                )}
                                title="Mobile View"
                            >
                                <Smartphone className="w-4 h-4" />
                            </button>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Link
                            href={profileUrl}
                            target="_blank"
                            className="text-sm font-medium text-primary hover:underline flex items-center gap-1.5 px-3 py-1.5 hover:bg-primary/5 rounded-lg transition-colors"
                        >
                            Open in New Tab <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-destructive/10 hover:text-destructive rounded-full transition-colors"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 bg-muted/20 relative flex justify-center overflow-hidden">

                    {!isLoaded && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                        </div>
                    )}

                    <div className={cn(
                        "transition-all duration-300 ease-in-out h-full shadow-2xl overflow-hidden",
                        viewMode === 'mobile' ? "w-[375px] my-8 rounded-[3rem] border-8 border-gray-900 bg-black" : "w-full"
                    )}>
                        <iframe
                            src={profileUrl}
                            className={cn(
                                "w-full h-full bg-background",
                                viewMode === 'mobile' ? "rounded-[2.5rem]" : ""
                            )}
                            onLoad={() => setIsLoaded(true)}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
