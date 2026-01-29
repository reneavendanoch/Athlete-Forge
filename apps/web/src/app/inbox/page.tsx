"use client";

import { Search, MoreVertical, Phone, Video, Info, Paperclip, Smile, Send, Check, CheckCheck } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

const CONVERSATIONS = [
    {
        id: '1',
        user: { name: 'Nike Running', avatar: '', status: 'online' },
        lastMessage: 'We would love to discuss the sponsorship...',
        time: '10:42 AM',
        unread: 1,
        type: 'brand'
    },
    {
        id: '2',
        user: { name: 'Coach Mike', avatar: '', status: 'offline' },
        lastMessage: 'Great session today. Rest up.',
        time: 'Yesterday',
        unread: 0,
        type: 'coach'
    },
    {
        id: '3',
        user: { name: 'Red Bull', avatar: '', status: 'online' },
        lastMessage: 'Are you available for the shoot on Friday?',
        time: 'Tue',
        unread: 0,
        type: 'brand'
    }
];

const MESSAGES = [
    { id: 1, sender: 'them', text: 'Hi Sarah! We have been following your season and are incredibly impressed.', time: '10:30 AM' },
    { id: 2, sender: 'them', text: 'Nike wants to offer you a Tier 1 partnership for the upcoming championship.', time: '10:31 AM' },
    { id: 3, sender: 'me', text: 'Hi! That sounds amazing. I have been a fan of the brand forever.', time: '10:40 AM' },
    { id: 4, sender: 'them', text: 'We would love to discuss the sponsorship details. Are you free for a call?', time: '10:42 AM' },
];

export default function InboxPage() {
    const [activeChat, setActiveChat] = useState<any>(null);
    const [newMessage, setNewMessage] = useState("");
    const [chatHistory, setChatHistory] = useState<any[]>([]);
    const [conversations, setConversations] = useState<any[]>([]);

    useEffect(() => {
        async function fetchInbox() {
            try {
                const res = await fetch('/api/inbox');
                const data = await res.json();

                if (data && Array.isArray(data)) {
                    // Transform API data to UI shape
                    const mapped = data.map((c: any) => ({
                        id: c.id,
                        user: c.metadata?.user || { name: 'Unknown', avatar: '', status: 'offline' },
                        lastMessage: c.messages?.[0]?.content || 'No messages',
                        time: new Date(c.updated_at).toLocaleDateString([], { weekday: 'short' }),
                        unread: c.messages?.some((m: any) => !m.is_read) ? 1 : 0,
                        type: c.metadata?.user?.type || 'brand',
                        messages: c.messages?.map((m: any) => ({
                            id: Math.random(), // mock id for list key
                            sender: 'them', // simplified for mock
                            text: m.content,
                            time: new Date(m.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        })) || []
                    }));
                    setConversations(mapped);
                    if (mapped.length > 0) {
                        setActiveChat(mapped[0]);
                        setChatHistory(mapped[0].messages || []);
                    }
                }
            } catch (error) {
                console.error("Failed to load inbox", error);
                // Fallback to static if API fails
                setConversations(CONVERSATIONS);
                setActiveChat(CONVERSATIONS[0]);
                setChatHistory(MESSAGES);
            }
        }
        fetchInbox();
    }, []);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;
        setChatHistory([...chatHistory, {
            id: Date.now(),
            sender: 'me',
            text: newMessage,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
        setNewMessage("");
    };

    return (
        <div className="h-screen bg-background border-t flex flex-col md:flex-row overflow-hidden">
            {/* Sidebar: Conversations */}
            <div className="w-full md:w-80 border-r bg-muted/10 flex flex-col">
                <div className="p-4 border-b">
                    <h1 className="font-bold text-xl mb-4">Messages</h1>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search chats..."
                            className="w-full pl-9 pr-4 py-2 rounded-lg bg-background border text-sm"
                        />
                    </div>
                </div>

                <div className="flex-1 overflow-y-auto">
                    {conversations.map(chat => (
                        <div
                            key={chat.id}
                            onClick={() => { setActiveChat(chat); setChatHistory(chat.messages || []); }}
                            className={cn(
                                "p-4 border-b hover:bg-muted/50 cursor-pointer transition-colors flex gap-3",
                                activeChat?.id === chat.id ? "bg-muted/50 border-r-4 border-r-primary" : ""
                            )}
                        >
                            <div className="relative shrink-0">
                                <div className="w-12 h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                                    {chat.user.name[0]}
                                </div>
                                {chat.user.status === 'online' && (
                                    <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-background" />
                                )}
                            </div>
                            <div className="flex-1 min-w-0 pr-1">
                                <div className="flex justify-between items-start mb-1">
                                    <span className="font-bold truncate">{chat.user.name}</span>
                                    <span className="text-xs text-muted-foreground whitespace-nowrap">{chat.time}</span>
                                </div>
                                <p className="text-sm text-muted-foreground truncate">{chat.lastMessage}</p>
                            </div>
                            {chat.unread > 0 && (
                                <div className="shrink-0 flex items-center">
                                    <span className="w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                                        {chat.unread}
                                    </span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>

            {/* Main Chat Area */}
            <div className="flex-1 flex flex-col h-full bg-background relative">
                {/* Chat Header */}
                {!activeChat ? (
                    <div className="flex-1 flex items-center justify-center text-muted-foreground">Select a conversation</div>
                ) : (
                    <>
                        <div className="h-16 border-b flex items-center justify-between px-6 shrink-0 bg-background/80 backdrop-blur top-0 z-10">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-slate-200 flex items-center justify-center font-bold text-slate-500">
                                    {activeChat.user.name[0]}
                                </div>
                                <div>
                                    <h2 className="font-bold leading-none">{activeChat.user.name}</h2>
                                    <span className="text-xs text-green-500 font-medium">Active now</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <button className="p-2 hover:bg-muted rounded-full"><Phone className="w-5 h-5" /></button>
                                <button className="p-2 hover:bg-muted rounded-full"><Video className="w-5 h-5" /></button>
                                <button className="p-2 hover:bg-muted rounded-full"><Info className="w-5 h-5" /></button>
                            </div>
                        </div>

                        {/* Connection Request Banner (Mock) */}
                        {activeChat.type === 'brand' && (
                            <div className="bg-blue-50 border-b border-blue-100 p-4 flex items-center justify-between animate-in slide-in-from-top-2">
                                <div className="flex items-center gap-3">
                                    <Info className="w-5 h-5 text-blue-600" />
                                    <div>
                                        <p className="text-sm font-bold text-blue-900">{activeChat.user.name} wants to connect.</p>
                                        <p className="text-xs text-blue-700">They want to discuss a sponsorship opportunity.</p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <button className="px-4 py-1.5 bg-white border border-blue-200 text-blue-700 font-bold text-xs rounded-lg hover:bg-blue-50">Decline</button>
                                    <button className="px-4 py-1.5 bg-blue-600 text-white font-bold text-xs rounded-lg hover:bg-blue-700 shadow-sm">Accept Request</button>
                                </div>
                            </div>
                        )}

                        {/* Messages List */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            <div className="flex justify-center">
                                <span className="text-xs text-muted-foreground bg-muted/30 px-3 py-1 rounded-full">Today</span>
                            </div>
                            {chatHistory.map((msg) => (
                                <div key={msg.id} className={cn("flex", msg.sender === 'me' ? "justify-end" : "justify-start")}>
                                    <div className={cn(
                                        "max-w-[70%] rounded-2xl px-4 py-3 shadow-sm",
                                        msg.sender === 'me'
                                            ? "bg-[#0084FF] text-white rounded-br-none"
                                            : "bg-muted text-foreground rounded-bl-none"
                                    )}>
                                        <p className="text-sm">{msg.text}</p>
                                        <div className={cn(
                                            "text-[10px] mt-1 flex items-center gap-1 justify-end opacity-70",
                                            msg.sender === 'me' ? "text-white/80" : "text-muted-foreground"
                                        )}>
                                            {msg.time}
                                            {msg.sender === 'me' && <CheckCheck className="w-3 h-3" />}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Input Area */}
                        <div className="p-4 border-t bg-background shrink-0">
                            <form onSubmit={handleSend} className="flex items-center gap-2 max-w-4xl mx-auto">
                                <button type="button" className="p-2 text-muted-foreground hover:bg-muted rounded-full"><Paperclip className="w-5 h-5" /></button>
                                <div className="flex-1 relative">
                                    <input
                                        type="text"
                                        placeholder="Type a message..."
                                        className="w-full pl-4 pr-10 py-3 rounded-full bg-muted/50 border-transparent focus:bg-background focus:ring-1 focus:ring-primary focus:border-primary transition-all shadow-sm"
                                        value={newMessage}
                                        onChange={(e) => setNewMessage(e.target.value)}
                                    />
                                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"><Smile className="w-5 h-5" /></button>
                                </div>
                                <button
                                    type="submit"
                                    disabled={!newMessage.trim()}
                                    className="bg-primary hover:bg-primary/90 text-white p-3 rounded-full transition-transform hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 shadow-md"
                                >
                                    <Send className="w-5 h-5 ml-0.5" />
                                </button>
                            </form>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}
