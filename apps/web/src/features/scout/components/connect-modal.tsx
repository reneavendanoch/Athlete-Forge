"use client";

import { useState } from "react";
import { X, Send, UserPlus, Briefcase, Info, Calendar } from "lucide-react";
import { ConnectionRequest, ConnectionType, requestConnection } from "@/actions/connections";
import { cn } from "@/lib/utils";

interface ConnectModalProps {
    isOpen: boolean;
    onClose: () => void;
    athleteName: string;
    athleteId: string;
}

const TYPE_OPTIONS: { id: ConnectionType; label: string; icon: any; desc: string }[] = [
    { id: 'recruitment', label: 'Recruitment', icon: UserPlus, desc: 'Discuss potential roster spots or representation.' },
    { id: 'trial', label: 'Trial Request', icon: Calendar, desc: 'Invite the athlete to a trial or assessment day.' },
    { id: 'introduction', label: 'Introduction', icon: Info, desc: 'General networking and introduction.' },
    { id: 'partnership', label: 'Partnership', icon: Briefcase, desc: 'Commercial or brand partnership opportunities.' },
];

export function ConnectModal({ isOpen, onClose, athleteName, athleteId }: ConnectModalProps) {
    const [selectedType, setSelectedType] = useState<ConnectionType>('recruitment');
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        const result = await requestConnection({
            athleteId,
            message,
            type: selectedType,
            subject: subject || `Connection about ${selectedType}`
        });

        setIsSubmitting(false);

        if (result.success) {
            setIsSuccess(true);
            setTimeout(() => {
                onClose();
                setIsSuccess(false);
                setMessage("");
                setSubject("");
            }, 2000);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="bg-[#111827] w-full max-w-lg rounded-2xl border border-white/10 shadow-2xl relative z-10 overflow-hidden animate-in zoom-in-95 duration-200">
                {/* Header */}
                <div className="p-6 border-b border-white/10 flex items-center justify-between bg-black/20">
                    <div>
                        <h2 className="text-xl font-bold text-white flex items-center gap-2">
                            <Send className="w-5 h-5 text-indigo-400" />
                            Connect with {athleteName}
                        </h2>
                        <p className="text-xs text-muted-foreground mt-1">Send a direct message to start a conversation.</p>
                    </div>
                    <button
                        onClick={onClose}
                        className="text-white/40 hover:text-white transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Success State */}
                {isSuccess ? (
                    <div className="p-12 text-center space-y-4">
                        <div className="w-16 h-16 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/20">
                            <Send className="w-8 h-8 text-green-500" />
                        </div>
                        <h3 className="text-2xl font-bold text-white">Request Sent!</h3>
                        <p className="text-muted-foreground">Your connection request has been delivered to {athleteName} and their representation.</p>
                    </div>
                ) : (
                    /* Form */
                    <form onSubmit={handleSubmit} className="p-6 space-y-6">
                        {/* Type Selection */}
                        <div className="grid grid-cols-2 gap-3">
                            {TYPE_OPTIONS.map((opt) => (
                                <button
                                    key={opt.id}
                                    type="button"
                                    onClick={() => setSelectedType(opt.id)}
                                    className={cn(
                                        "text-left p-3 rounded-xl border transition-all relative group",
                                        selectedType === opt.id
                                            ? "bg-indigo-600/10 border-indigo-500/50 ring-1 ring-indigo-500/50"
                                            : "bg-white/5 border-white/10 hover:bg-white/10"
                                    )}
                                >
                                    <opt.icon className={cn(
                                        "w-5 h-5 mb-2",
                                        selectedType === opt.id ? "text-indigo-400" : "text-white/60"
                                    )} />
                                    <div className={cn("font-bold text-xs mb-0.5", selectedType === opt.id ? "text-white" : "text-white/80")}>
                                        {opt.label}
                                    </div>
                                    <div className="text-[10px] text-white/40 leading-tight pr-2">
                                        {opt.desc}
                                    </div>

                                    {selectedType === opt.id && (
                                        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.6)]" />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Subject Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-white/60">Subject</label>
                            <input
                                type="text"
                                required
                                value={subject}
                                onChange={(e) => setSubject(e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm placeholder:text-white/20"
                                placeholder={`e.g. Interest in ${selectedType} discussion`}
                            />
                        </div>

                        {/* Message Input */}
                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-white/60">Message</label>
                            <textarea
                                required
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                className="w-full bg-black/20 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none min-h-[120px] resize-none text-sm placeholder:text-white/20"
                                placeholder={`Hi ${athleteName.split(' ')[0]}, I'd like to discuss...`}
                            />
                        </div>

                        {/* Footer */}
                        <div className="pt-2 flex items-center justify-between border-t border-white/10 mt-4">
                            <p className="text-[10px] text-white/40 italic flex items-center gap-1.5">
                                <Info className="w-3 h-3" />
                                This request will be logged in your professional history.
                            </p>
                            <div className="flex gap-3">
                                <button
                                    type="button"
                                    onClick={onClose}
                                    className="px-4 py-2 text-xs font-bold text-white/60 hover:text-white transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-lg text-xs font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {isSubmitting ? (
                                        <>Sending...</>
                                    ) : (
                                        <>
                                            <Send className="w-3 h-3" />
                                            Send Request
                                        </>
                                    )}
                                </button>
                            </div>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}
