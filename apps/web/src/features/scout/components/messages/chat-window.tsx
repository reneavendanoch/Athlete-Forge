"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Send, Paperclip, Phone, Video, MoreVertical, CheckCheck } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

interface Message {
    id: string;
    sender: "me" | "them";
    content: string;
    time: string;
    type: "text" | "offer" | "system";
    status: "sent" | "delivered" | "read";
}

interface ChatWindowProps {
    conversationId: string | null;
}

export function ChatWindow({ conversationId }: ChatWindowProps) {
    const [message, setMessage] = useState("");
    const bottomRef = useRef<HTMLDivElement>(null);

    // Mock Messages
    const [messages, setMessages] = useState<Message[]>([
        { id: "1", sender: "them", content: "Hi! I saw the initial proposal.", time: "10:30 AM", type: "text", status: "read" },
        { id: "2", sender: "me", content: "Great. We think you'd be a perfect fit for the 'Elite' accelerator program based on your recent ATP performance.", time: "10:32 AM", type: "text", status: "read" },
        { id: "3", sender: "them", content: "The valuation looks fair, but I'm worried about the exclusivity clause.", time: "10:35 AM", type: "text", status: "read" },
        { id: "4", sender: "me", content: "Here strictly for negotiation purposes:", time: "10:36 AM", type: "system", status: "read" }, // System/Action note
        { id: "5", sender: "me", content: "We can reduce the exclusivity period to 12 months if criteria are met.", time: "10:36 AM", type: "text", status: "read" },
    ]);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, conversationId]);

    const handleSend = () => {
        if (!message.trim()) return;
        setMessages([...messages, {
            id: Date.now().toString(),
            sender: "me",
            content: message,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            type: "text",
            status: "sent"
        }]);
        setMessage("");
    };

    if (!conversationId) {
        return (
            <div className="flex-1 flex items-center justify-center bg-slate-950 flex-col text-slate-500">
                <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center mb-4">
                    <Send className="w-8 h-8 text-slate-700" />
                </div>
                <p>Select a secure channel to begin transmission.</p>
            </div>
        );
    }

    return (
        <div className="flex-1 flex flex-col bg-slate-950 h-full overflow-hidden">

            {/* Chat Header */}
            <div className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-900/30 backdrop-blur-sm z-10">
                <div className="flex items-center gap-3">
                    <div className="font-bold text-white text-lg">Sarah Jenkins</div>
                    <div className="px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/20">
                        Top Prospect
                    </div>
                </div>
                <div className="flex items-center gap-2 text-slate-400">
                    <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/10">
                        <Phone className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/10">
                        <Video className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="hover:text-white hover:bg-white/10">
                        <MoreVertical className="w-5 h-5" />
                    </Button>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar bg-[url('/noise.png')] opacity-95">
                {messages.map((msg) => (
                    <div
                        key={msg.id}
                        className={cn(
                            "flex flex-col max-w-[70%]",
                            msg.sender === "me" ? "ml-auto items-end" : "mr-auto items-start"
                        )}
                    >
                        {msg.type === "system" ? (
                            <div className="flex items-center gap-2 my-2 text-xs text-slate-500 w-full justify-center">
                                <span className="h-px w-8 bg-slate-800" />
                                <span>{msg.content}</span>
                                <span className="h-px w-8 bg-slate-800" />
                            </div>
                        ) : (
                            <>
                                <div className={cn(
                                    "px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-lg relative group",
                                    msg.sender === "me"
                                        ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-none"
                                        : "bg-slate-800 text-slate-200 rounded-bl-none border border-slate-700"
                                )}>
                                    {msg.content}
                                </div>
                                <div className="flex items-center gap-1 mt-1 px-1">
                                    <span className="text-[10px] text-slate-500 font-mono">{msg.time}</span>
                                    {msg.sender === "me" && (
                                        <CheckCheck className={cn("w-3 h-3", msg.status === "read" ? "text-cyan-400" : "text-slate-600")} />
                                    )}
                                </div>
                            </>
                        )}
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-slate-900 border-t border-slate-800">
                <div className="flex items-end gap-2 bg-slate-950 p-2 rounded-xl border border-slate-800 focus-within:border-slate-600 transition-colors">
                    <Button variant="ghost" size="icon" className="text-slate-500 hover:text-white rounded-lg h-10 w-10">
                        <Paperclip className="w-5 h-5" />
                    </Button>
                    <textarea
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !e.shiftKey) {
                                e.preventDefault();
                                handleSend();
                            }
                        }}
                        placeholder="Type a secure message..."
                        className="flex-1 bg-transparent text-white text-sm p-2.5 max-h-32 min-h-[40px] outline-none resize-none custom-scrollbar placeholder:text-slate-600"
                        rows={1}
                    />
                    <Button
                        onClick={handleSend}
                        className={cn(
                            "h-10 w-10 rounded-lg transition-all duration-300",
                            message.trim() ? "bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_0_15px_rgba(6,182,212,0.4)]" : "bg-slate-800 text-slate-500 hover:bg-slate-700"
                        )}
                        size="icon"
                    >
                        <Send className="w-4 h-4" />
                    </Button>
                </div>
                <div className="text-center mt-2">
                    <p className="text-[10px] text-slate-600 uppercase tracking-widest flex items-center justify-center gap-1">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                        End-to-End Encrypted Channel
                    </p>
                </div>
            </div>
        </div>
    );
}
