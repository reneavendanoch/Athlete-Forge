"use client";

import { BriefcaseBusiness, Mail, Megaphone, Users, Lock } from "lucide-react";
import { useState } from "react";
import { ContactModal } from "./contact-modal";
import { SubscriptionGate } from "@/components/subscription-gate";

interface RepresentationCardProps {
    agency: {
        hasAgent: boolean;
        name?: string;
        agentName?: string;
        email?: string;
    };
    seeking: {
        isSeeking: boolean;
        roles: string[];
    };
}

export function RepresentationCard({ agency, seeking }: RepresentationCardProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [recipient, setRecipient] = useState({ name: '', role: '' });

    const handleContactAgent = () => {
        setRecipient({ name: agency.agentName || 'Agent', role: 'Agent' });
        setIsModalOpen(true);
    };

    const handleContactDirect = () => {
        setRecipient({ name: 'Athlete', role: 'Athlete' });
        setIsModalOpen(true);
    };

    return (
        <>
            <div className="bg-card border rounded-2xl p-6 shadow-sm overflow-hidden relative">
                {agency.hasAgent ? (
                    <>
                        <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full -mr-4 -mt-4" />

                        <SubscriptionGate minTier="pro" blur fallback={
                            <div className="relative z-10">
                                {/* Sharp Header */}
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                    <BriefcaseBusiness className="w-5 h-5 text-primary" />
                                    Representation
                                </h3>

                                {/* Blurred Content */}
                                <div className="relative mt-2">
                                    <div className="opacity-30 blur-sm select-none pointer-events-none">
                                        <div className="bg-muted/50 rounded-xl p-4 mb-4">
                                            <div className="text-sm font-semibold text-foreground/80">Represented by</div>
                                            <div className="font-bold text-lg text-primary mb-1">{agency.name}</div>
                                            <div className="text-xs text-muted-foreground flex items-center gap-1">
                                                <Users className="w-3 h-3" /> Agent: {agency.agentName}
                                            </div>
                                        </div>
                                        <button className="w-full bg-primary text-primary-foreground font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 shadow-md">
                                            <Mail className="w-4 h-4" />
                                            Contact Agent
                                        </button>
                                    </div>

                                    {/* Lock Overlay */}
                                    <div className="absolute inset-0 flex items-center justify-center z-10">
                                        <span className="bg-background/90 backdrop-blur-md text-primary text-xs font-bold px-3 py-1.5 rounded-full border border-primary/20 shadow-sm flex items-center gap-1">
                                            <Lock className="w-3 h-3" /> Pro Subscribers Only
                                        </span>
                                    </div>
                                </div>
                            </div>
                        }>
                            <div className="relative z-10">
                                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                                    <BriefcaseBusiness className="w-5 h-5 text-primary" />
                                    Representation
                                </h3>
                                <div className="bg-muted/50 rounded-xl p-4 mb-4">
                                    <div className="text-sm font-semibold text-foreground/80">Represented by</div>
                                    <div className="font-bold text-lg text-primary mb-1">{agency.name}</div>
                                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                                        <Users className="w-3 h-3" /> Agent: {agency.agentName}
                                    </div>
                                </div>
                                <button
                                    onClick={handleContactAgent}
                                    className="w-full bg-primary text-primary-foreground font-bold py-2.5 rounded-xl hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 shadow-md"
                                >
                                    <Mail className="w-4 h-4" />
                                    Contact Agent
                                </button>
                            </div>
                        </SubscriptionGate>
                    </>
                ) : (
                    <>
                        <div className="absolute top-0 right-0 w-24 h-24 bg-green-500/5 rounded-bl-full -mr-4 -mt-4" />
                        <h3 className="font-bold text-lg mb-4 flex items-center gap-2 relative z-10">
                            <Megaphone className="w-5 h-5 text-green-600" />
                            Opportunities
                        </h3>
                        <div className="space-y-3 mb-4 relative z-10">
                            <p className="text-sm text-muted-foreground leading-snug">
                                Open to discussing new opportunities in:
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {seeking.roles.map((role, i) => (
                                    <span key={i} className="text-xs font-bold bg-green-500/10 text-green-700 px-2 py-1 rounded border border-green-500/20">
                                        {role}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <button
                            onClick={handleContactDirect}
                            className="w-full bg-green-600 text-white font-bold py-2.5 rounded-xl hover:bg-green-700 transition-colors flex items-center justify-center gap-2 shadow-md relative z-10"
                        >
                            <Mail className="w-4 h-4" />
                            Contact Directly
                        </button>
                    </>
                )}
            </div>

            <ContactModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                recipientName={recipient.name}
                recipientRole={recipient.role}
            />
        </>
    );
}
