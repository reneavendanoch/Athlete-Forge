"use client";

import { useState } from "react";
import {
    Instagram,
    Twitter,
    Youtube,
    Twitch,
    Music,
    Activity,
    Link as LinkIcon,
    Plus,
    Trash2,
    Save,
    Smartphone,
    Globe,
    Radio
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogClose } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface Connection {
    id: string;
    platform: string;
    username: string;
    url: string;
    type: 'social' | 'biometric' | 'media' | 'streaming';
    icon?: any;
    isConnected: boolean;
    isCustom?: boolean;
}

const INITIAL_CONNECTIONS: Connection[] = [
    { id: '1', platform: 'Instagram', username: '@sarah.jenkins', url: 'https://instagram.com/sarah.jenkins', type: 'social', icon: Instagram, isConnected: true },
    { id: '2', platform: 'Twitter', username: '@sarahvolleyball', url: 'https://twitter.com/sarahvolleyball', type: 'social', icon: Twitter, isConnected: true },
    { id: '3', platform: 'Whoop', username: 'Connected', url: '#', type: 'biometric', icon: Activity, isConnected: true },
    { id: '4', platform: 'Oura', username: '', url: '#', type: 'biometric', icon: Activity, isConnected: false },
    { id: '5', platform: 'Spotify', username: 'Sarah\'s Gameday Mix', url: '#', type: 'media', icon: Music, isConnected: true },
    { id: '6', platform: 'YouTube', username: '', url: '#', type: 'media', icon: Youtube, isConnected: false },
    { id: '7', platform: 'Twitch', username: '', url: '#', type: 'streaming', icon: Twitch, isConnected: false },
];

export function LivePulseManager() {
    const [connections, setConnections] = useState<Connection[]>(INITIAL_CONNECTIONS);
    const [isEditing, setIsEditing] = useState<string | null>(null);
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [newLink, setNewLink] = useState<Partial<Connection>>({
        type: 'social',
        icon: Globe
    });

    const handleToggleConnection = (id: string) => {
        setConnections(prev => prev.map(c =>
            c.id === id ? { ...c, isConnected: !c.isConnected } : c
        ));
    };

    const handleUpdateConnection = (id: string, updates: Partial<Connection>) => {
        setConnections(prev => prev.map(c =>
            c.id === id ? { ...c, ...updates } : c
        ));
        setIsEditing(null);
    };

    const handleDeleteConnection = (id: string) => {
        setConnections(prev => prev.filter(c => c.id !== id));
    };

    const handleAddLink = () => {
        if (!newLink.platform || !newLink.url) return;

        const linkToAdd: Connection = {
            id: Date.now().toString(),
            platform: newLink.platform,
            username: newLink.username || '',
            url: newLink.url,
            type: newLink.type as any || 'social',
            isConnected: true,
            isCustom: true,
            icon: Globe // Default icon for custom links
        };

        setConnections([...connections, linkToAdd]);
        setNewLink({ type: 'social', icon: Globe });
        setIsAddModalOpen(false);
    };

    const sections = [
        { id: 'social', title: 'Social Media', icon: Globe, description: 'Connect your public profiles for fans to follow.' },
        { id: 'biometric', title: 'Biometrics & Health', icon: Activity, description: 'Share public health stats or activity streaks (Whoop, Oura, Strava).', comingSoon: false },
        { id: 'media', title: 'Music & Video', icon: Music, description: 'Showcase your playlists and video content.' },
        { id: 'streaming', title: 'Live Streaming', icon: Radio, description: 'Link your Twitch or other streaming channels.' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b pb-6 gap-4">
                <div>
                    <h2 className="text-2xl font-black flex items-center gap-2">
                        <Activity className="w-6 h-6 text-primary" />
                        Live Pulse
                    </h2>
                    <p className="text-muted-foreground mt-1">Manage your digital ecosystem. These connections appear on your public profile.</p>
                </div>

                <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
                    <DialogTrigger asChild>
                        <Button className="font-bold rounded-xl flex items-center gap-2">
                            <Plus className="w-4 h-4" /> Add Custom Link
                        </Button>
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add Custom Link</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Platform Name</label>
                                <Input
                                    placeholder="e.g. My Blog"
                                    value={newLink.platform || ''}
                                    onChange={(e) => setNewLink({ ...newLink, platform: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">URL</label>
                                <Input
                                    placeholder="https://..."
                                    value={newLink.url || ''}
                                    onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Username / Label (Optional)</label>
                                <Input
                                    placeholder="@username"
                                    value={newLink.username || ''}
                                    onChange={(e) => setNewLink({ ...newLink, username: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium">Category</label>
                                <div className="grid grid-cols-2 gap-2">
                                    {sections.map(s => (
                                        <div
                                            key={s.id}
                                            onClick={() => setNewLink({ ...newLink, type: s.id as any })}
                                            className={cn(
                                                "cursor-pointer border rounded-lg p-3 text-sm font-medium transition-all flex items-center gap-2",
                                                newLink.type === s.id ? "border-primary bg-primary/5 text-primary" : "hover:bg-muted"
                                            )}
                                        >
                                            <s.icon className="w-4 h-4" />
                                            {s.title}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
                            <Button onClick={handleAddLink} disabled={!newLink.platform || !newLink.url}>Save Link</Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sections.map((section) => (
                    <div key={section.id} className="bg-card border rounded-2xl p-6 shadow-sm hover:shadow-md transition-all">
                        <div className="flex items-start gap-4 mb-6">
                            <div className="p-3 bg-primary/10 rounded-xl text-primary">
                                <section.icon className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">{section.title}</h3>
                                <p className="text-xs text-muted-foreground leading-relaxed">{section.description}</p>
                            </div>
                        </div>

                        <div className="space-y-3">
                            {connections.filter(c => c.type === section.id).map((connection) => (
                                <div key={connection.id} className="flex items-center gap-3 p-3 rounded-xl bg-muted/30 border hover:border-primary/30 transition-colors group">
                                    <div className={cn(
                                        "w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                                        connection.isConnected ? "bg-white shadow-sm text-foreground" : "bg-muted text-muted-foreground"
                                    )}>
                                        {connection.icon ? <connection.icon className="w-5 h-5" /> : <LinkIcon className="w-5 h-5" />}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-bold text-sm">{connection.platform}</h4>
                                        </div>
                                        {isEditing === connection.id ? (
                                            <input
                                                autoFocus
                                                className="w-full bg-background border rounded px-2 py-0.5 text-xs mt-1"
                                                defaultValue={connection.username}
                                                onBlur={(e) => handleUpdateConnection(connection.id, { username: e.target.value })}
                                                onKeyDown={(e) => e.key === 'Enter' && handleUpdateConnection(connection.id, { username: e.currentTarget.value })}
                                            />
                                        ) : (
                                            <p
                                                className="text-xs text-muted-foreground truncate cursor-pointer hover:text-primary transition-colors flex items-center gap-1"
                                                onClick={() => setIsEditing(connection.id)}
                                                title="Click to edit username"
                                            >
                                                {connection.isConnected ? (connection.username || "Connected") : "Not connected"}
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => handleToggleConnection(connection.id)}
                                            className={cn(
                                                "px-3 py-1.5 rounded-lg text-xs font-bold transition-all",
                                                connection.isConnected
                                                    ? "bg-green-500/10 text-green-600 hover:bg-green-500/20"
                                                    : "bg-muted hover:bg-muted/80 text-muted-foreground"
                                            )}
                                        >
                                            {connection.isConnected ? "Linked" : "Connect"}
                                        </button>

                                        {connection.isCustom && (
                                            <button
                                                onClick={() => handleDeleteConnection(connection.id)}
                                                className="p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors opacity-0 group-hover:opacity-100"
                                                title="Delete connection"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                            {connections.filter(c => c.type === section.id).length === 0 && (
                                <div className="text-center p-4 border border-dashed rounded-xl text-muted-foreground text-xs">
                                    No connections yet
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
