"use client";

import { useState, useRef, useEffect } from "react";
import {
    Search,
    MoreVertical,
    Phone,
    Video,
    Image as ImageIcon,
    Paperclip,
    Mic,
    Send,
    Users,
    User,
    Shield,
    Globe,
    Briefcase,
    Check,
    CheckCheck,
    Clock,
    Circle,
    MessageSquare
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock Data Types
interface Message {
    id: string;
    sender: "me" | "other";
    text: string;
    time: string;
    status: "sent" | "delivered" | "read";
}

interface Contact {
    id: string;
    name: string;
    role: string;
    avatar: string;
    status: "online" | "offline" | "away";
    lastMessage: string;
    lastMessageTime: string;
    unread: number;
    channel: "scout" | "staff" | "coach" | "public";
}

// Mock Data
const CONTACTS: Contact[] = [
    {
        id: "1",
        name: "Michael Ross",
        role: "Head Scout",
        avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=100&h=100",
        status: "online",
        lastMessage: "The data from last match looks incredible. Let's discuss.",
        lastMessageTime: "10:30 AM",
        unread: 1,
        channel: "scout"
    },
    {
        id: "2",
        name: "Jessica Williams",
        role: "Team Physio",
        avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=100&h=100",
        status: "away",
        lastMessage: "Remember to ice your shoulder after training.",
        lastMessageTime: "Yesterday",
        unread: 0,
        channel: "staff"
    },
    {
        id: "3",
        name: "Coach Anderson",
        role: "Head Coach",
        avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=100&h=100",
        status: "online",
        lastMessage: "Great intensity in practice today.",
        lastMessageTime: "2:15 PM",
        unread: 3,
        channel: "coach"
    },
    {
        id: "4",
        name: "Sarah Vlogs Fan Club",
        role: "Public Community",
        avatar: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=100&h=100",
        status: "online",
        lastMessage: "Can we get a meet & greet soon?? 😍",
        lastMessageTime: "11:05 AM",
        unread: 12,
        channel: "public"
    },
    {
        id: "5",
        name: "Apex Management",
        role: "Agency Staff",
        avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=100&h=100",
        status: "offline",
        lastMessage: "Contract renewal draft is ready for review.",
        lastMessageTime: "Mon",
        unread: 0,
        channel: "staff"
    },
    {
        id: "6",
        name: "Euro Volley Scout",
        role: "Independent Scout",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=100&h=100",
        status: "online",
        lastMessage: "Would you be open to playing in Italy next season?",
        lastMessageTime: "Sun",
        unread: 0,
        channel: "scout"
    }
];

const INITIAL_MESSAGES: Record<string, Message[]> = {
    "1": [
        { id: "m1", sender: "other", text: "Hey Sarah, I've been reviewing your jump serve metrics.", time: "10:28 AM", status: "read" },
        { id: "m2", sender: "other", text: "The vertical velocity has improved by 4% since last month. Top tier stuff.", time: "10:29 AM", status: "read" },
        { id: "m3", sender: "other", text: "The data from last match looks incredible. Let's discuss.", time: "10:30 AM", status: "read" },
    ],
    "3": [
        { id: "c1", sender: "me", text: "Coach, I'm feeling good about the rotation changes.", time: "2:10 PM", status: "read" },
        { id: "c2", sender: "other", text: "Glad to hear it. You looked more comfortable out there.", time: "2:14 PM", status: "read" },
        { id: "c3", sender: "other", text: "Great intensity in practice today.", time: "2:15 PM", status: "delivered" },
    ]
};

const CHANNELS = [
    { id: "scout", label: "Scouts", icon: Shield, color: "text-blue-500", bg: "bg-blue-500/10" },
    { id: "staff", label: "Staff", icon: Briefcase, color: "text-purple-500", bg: "bg-purple-500/10" },
    { id: "coach", label: "Coaches", icon: Users, color: "text-green-500", bg: "bg-green-500/10" },
    { id: "public", label: "Public", icon: Globe, color: "text-orange-500", bg: "bg-orange-500/10" },
];

export function MessagesModule() {
    const [selectedChannel, setSelectedChannel] = useState<string>("scout");
    const [selectedContactId, setSelectedContactId] = useState<string | null>("1");
    const [messageInput, setMessageInput] = useState("");
    const [messages, setMessages] = useState(INITIAL_MESSAGES);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const filteredContacts = CONTACTS.filter(c => c.channel === selectedChannel);
    const activeContact = CONTACTS.find(c => c.id === selectedContactId);
    const currentMessages = selectedContactId ? (messages[selectedContactId] || []) : [];

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [currentMessages, selectedContactId]);

    const handleSendMessage = () => {
        if (!messageInput.trim() || !selectedContactId) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            sender: "me",
            text: messageInput.trim(),
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            status: "delivered"
        };

        setMessages(prev => ({
            ...prev,
            [selectedContactId]: [...(prev[selectedContactId] || []), newMessage]
        }));
        setMessageInput("");
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    return (
        <div className="flex h-[calc(100vh-8rem)] bg-card border rounded-2xl shadow-xl overflow-hidden animate-in fade-in zoom-in-95 duration-300">

            {/* SIDEBAR: Channels & Contacts */}
            <div className="w-80 border-r flex flex-col bg-muted/10">
                {/* Search Header */}
                <div className="p-4 border-b bg-card">
                    <h2 className="text-xl font-black tracking-tight mb-4">Messages</h2>
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search conversations..."
                            className="w-full pl-9 pr-4 py-2 bg-muted rounded-xl text-sm outline-none ring-offset-background focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all"
                        />
                    </div>
                </div>

                {/* Channel Tabs */}
                <div className="flex p-2 gap-1 border-b bg-card/50 overflow-x-auto no-scrollbar">
                    {CHANNELS.map(channel => (
                        <button
                            key={channel.id}
                            onClick={() => setSelectedChannel(channel.id)}
                            className={cn(
                                "flex flex-col items-center justify-center p-2 rounded-xl min-w-[60px] transition-all relative",
                                selectedChannel === channel.id
                                    ? "bg-primary/10 text-primary scale-105"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <div className={cn(
                                "p-2 rounded-full mb-1",
                                selectedChannel === channel.id ? channel.bg : "bg-muted"
                            )}>
                                <channel.icon className={cn("w-4 h-4", selectedChannel === channel.id ? channel.color : "")} />
                            </div>
                            <span className="text-[10px] font-bold uppercase tracking-wider">{channel.label}</span>

                            {/* Unread dot simulation */}
                            {["scout", "coach", "public"].includes(channel.id) && (
                                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 border-2 border-card rounded-full" />
                            )}
                        </button>
                    ))}
                </div>

                {/* Contact List */}
                <div className="flex-1 overflow-y-auto p-2 space-y-1">
                    {filteredContacts.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-40 text-center p-4 text-muted-foreground">
                            <Users className="w-8 h-8 mb-2 opacity-20" />
                            <p className="text-sm">No conversations in this channel yet.</p>
                        </div>
                    ) : (
                        filteredContacts.map(contact => (
                            <button
                                key={contact.id}
                                onClick={() => setSelectedContactId(contact.id)}
                                className={cn(
                                    "flex items-start gap-3 p-3 w-full text-left rounded-xl transition-all border border-transparent",
                                    selectedContactId === contact.id
                                        ? "bg-card shadow-sm border-border"
                                        : "hover:bg-card/50 hover:shadow-sm"
                                )}
                            >
                                <div className="relative shrink-0">
                                    <img
                                        src={contact.avatar}
                                        alt={contact.name}
                                        className="w-12 h-12 rounded-full object-cover ring-2 ring-muted"
                                    />
                                    <span className={cn(
                                        "absolute bottom-0 right-0 w-3.5 h-3.5 border-2 border-background rounded-full",
                                        contact.status === "online" ? "bg-green-500" :
                                            contact.status === "away" ? "bg-yellow-500" : "bg-gray-400"
                                    )} />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center justify-between mb-0.5">
                                        <h4 className={cn("font-bold text-sm truncate", selectedContactId === contact.id ? "text-primary" : "")}>
                                            {contact.name}
                                        </h4>
                                        <span className="text-[10px] text-muted-foreground whitespace-nowrap">{contact.lastMessageTime}</span>
                                    </div>
                                    <p className="text-xs text-muted-foreground truncate font-medium">
                                        {contact.role}
                                    </p>
                                    <p className={cn(
                                        "text-xs truncate max-w-[160px] mt-1",
                                        contact.unread > 0 ? "text-foreground font-semibold" : "text-muted-foreground"
                                    )}>
                                        {contact.lastMessage}
                                    </p>
                                </div>
                                {contact.unread > 0 && (
                                    <div className="shrink-0 flex items-center justify-center w-5 h-5 bg-primary text-primary-foreground text-[10px] font-bold rounded-full mt-2">
                                        {contact.unread}
                                    </div>
                                )}
                            </button>
                        ))
                    )}
                </div>
            </div>

            {/* MAIN CHAT AREA */}
            <div className="flex-1 flex flex-col bg-background relative">
                {activeContact ? (
                    <>
                        {/* Chat Header */}
                        <div className="h-16 border-b flex items-center justify-between px-6 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <img
                                        src={activeContact.avatar}
                                        alt={activeContact.name}
                                        className="w-10 h-10 rounded-full object-cover"
                                    />
                                    <span className={cn(
                                        "absolute bottom-0 right-0 w-3 h-3 border-2 border-background rounded-full",
                                        activeContact.status === "online" ? "bg-green-500" :
                                            activeContact.status === "away" ? "bg-yellow-500" : "bg-gray-400"
                                    )} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-sm flex items-center gap-2">
                                        {activeContact.name}
                                        {activeContact.channel === "scout" && <Shield className="w-3 h-3 text-blue-500" />}
                                        {activeContact.channel === "public" && <Globe className="w-3 h-3 text-orange-500" />}
                                    </h3>
                                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                                        {activeContact.role} • <span className={cn(
                                            activeContact.status === "online" ? "text-green-600" :
                                                activeContact.status === "away" ? "text-yellow-600" : "text-muted-foreground"
                                        )}>{activeContact.status === "online" ? "Online" : activeContact.status === "away" ? "Away" : "Last seen recently"}</span>
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <button className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-primary">
                                    <Phone className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground hover:text-primary">
                                    <Video className="w-5 h-5" />
                                </button>
                                <div className="w-px h-6 bg-border mx-1" />
                                <button className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground">
                                    <Search className="w-5 h-5" />
                                </button>
                                <button className="p-2 hover:bg-muted rounded-full transition-colors text-muted-foreground">
                                    <MoreVertical className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        {/* Messages Feed */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/50 dark:bg-zinc-900/10">
                            {/* Date Separator */}
                            <div className="flex items-center justify-center">
                                <span className="bg-muted px-3 py-1 rounded-full text-[10px] font-bold text-muted-foreground uppercase tracking-wider">
                                    Today
                                </span>
                            </div>

                            {currentMessages.length > 0 ? (
                                currentMessages.map((msg) => (
                                    <div
                                        key={msg.id}
                                        className={cn(
                                            "flex w-full mb-4",
                                            msg.sender === "me" ? "justify-end" : "justify-start"
                                        )}
                                    >
                                        <div className={cn(
                                            "flex max-w-[70%] md:max-w-[60%] gap-3",
                                            msg.sender === "me" ? "flex-row-reverse" : "flex-row"
                                        )}>
                                            {/* Avatar only for other person */}
                                            {msg.sender === "other" && (
                                                <img
                                                    src={activeContact.avatar}
                                                    alt={activeContact.name}
                                                    className="w-8 h-8 rounded-full object-cover self-end mb-1"
                                                />
                                            )}

                                            <div className={cn(
                                                "group relative px-4 py-3 rounded-2xl shadow-sm text-sm",
                                                msg.sender === "me"
                                                    ? "bg-primary text-primary-foreground rounded-tr-sm"
                                                    : "bg-white dark:bg-muted text-foreground rounded-tl-sm border"
                                            )}>
                                                <p className="leading-relaxed">{msg.text}</p>
                                                <div className={cn(
                                                    "flex items-center gap-1 mt-1 text-[10px]",
                                                    msg.sender === "me" ? "text-primary-foreground/70 justify-end" : "text-muted-foreground justify-start"
                                                )}>
                                                    <span>{msg.time}</span>
                                                    {msg.sender === "me" && (
                                                        msg.status === "read" ? <CheckCheck className="w-3 h-3" /> : <Check className="w-3 h-3" />
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                                    <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mb-4">
                                        <ImageIcon className="w-8 h-8 opacity-20" />
                                    </div>
                                    <p>No messages yet.</p>
                                    <p className="text-sm">Start the conversation with {activeContact.name}!</p>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-card border-t">
                            <div className="flex items-end gap-2 bg-muted/30 p-2 rounded-2xl border focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary/50 transition-all">
                                <button className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-xl transition-colors shrink-0">
                                    <Paperclip className="w-5 h-5" />
                                </button>
                                <textarea
                                    value={messageInput}
                                    onChange={(e) => setMessageInput(e.target.value)}
                                    onKeyDown={handleKeyDown}
                                    placeholder={`Message ${activeContact.name}...`}
                                    className="flex-1 bg-transparent border-none outline-none resize-none max-h-32 min-h-[44px] py-2.5 text-sm"
                                    rows={1}
                                />
                                {messageInput.trim().length > 0 ? (
                                    <button
                                        onClick={handleSendMessage}
                                        className="p-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-all shadow-md shrink-0"
                                    >
                                        <Send className="w-5 h-5" />
                                    </button>
                                ) : (
                                    <button className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-xl transition-colors shrink-0">
                                        <Mic className="w-5 h-5" />
                                    </button>
                                )}
                            </div>
                        </div>
                    </>
                ) : (
                    /* Empty State - No Chat Selected */
                    <div className="flex-1 flex flex-col items-center justify-center bg-muted/5 p-8 text-center">
                        <div className="w-32 h-32 bg-primary/5 rounded-full flex items-center justify-center mb-6">
                            <MessageSquare className="w-16 h-16 text-primary/20" />
                        </div>
                        <h3 className="text-2xl font-black tracking-tight mb-2">Your Messages</h3>
                        <p className="text-muted-foreground max-w-sm mb-8">
                            Select a conversation from the sidebar to chat with scouts, staff, coaches, or your public community.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
