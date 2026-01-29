"use client";

import { useState } from "react";
import { Camera, Image as ImageIcon, Video, Upload, Save, Play, X, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { Club } from "@/features/ecosystem/data/mock-ecosystem-data";

interface ClubProfileManagerProps {
    club: Club;
    onUpdate?: (updatedClub: Club) => void;
    onClose?: () => void;
}

export function ClubProfileManager({ club: initialClub, onUpdate, onClose }: ClubProfileManagerProps) {
    const [club, setClub] = useState(initialClub);
    const [activeTab, setActiveTab] = useState<'info' | 'branding' | 'media'>('info');

    // Mock Upload Logic
    const handleImageUpload = () => {
        alert("Upload functionality would open file picker here. Mocking a new image.");
        // Simulating upload
        setClub(prev => ({
            ...prev,
            gallery: [...(prev.gallery || []), "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&q=80&w=800"]
        }));
    };

    const handleSave = () => {
        // In a real app, this would be an API call
        onUpdate?.(club);
        alert("Configuration saved successfully!");
        onClose?.();
    };

    return (
        <div className="bg-background fixed inset-0 z-50 overflow-y-auto sm:static sm:z-auto sm:inset-auto sm:overflow-visible">
            <div className="min-h-screen sm:min-h-0 bg-background sm:bg-card sm:border sm:rounded-2xl sm:shadow-sm">

                {/* Header (Mobile Fullscreen / Desktop Modal-ish) */}
                <div className="sticky top-0 z-10 bg-background/95 backdrop-blur border-b p-4 flex items-center justify-between">
                    <h2 className="font-bold text-xl flex items-center gap-2">
                        <SettingsIcon tab={activeTab} />
                        {activeTab === 'info' && "Edit Profile"}
                        {activeTab === 'branding' && "Branding & Assets"}
                        {activeTab === 'media' && "Media Gallery"}
                    </h2>
                    <div className="flex gap-2">
                        <button
                            onClick={onClose}
                            className="p-2 hover:bg-muted rounded-full transition-colors sm:hidden"
                        >
                            <X className="w-5 h-5" />
                        </button>
                        <div className="hidden sm:flex items-center gap-2">
                            <button
                                onClick={onClose}
                                className="px-4 py-2 text-muted-foreground font-bold text-sm hover:text-foreground hover:bg-muted rounded-lg transition-colors"
                            >
                                Discard
                            </button>
                            <button
                                onClick={handleSave}
                                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-bold rounded-lg hover:bg-primary/90 transition-colors shadow-lg shadow-primary/20"
                            >
                                <Save className="w-4 h-4" /> Save Changes
                            </button>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex border-b overflow-x-auto">
                    <TabButton id="info" label="General Info" active={activeTab} onClick={setActiveTab} />
                    <TabButton id="branding" label="Branding" active={activeTab} onClick={setActiveTab} />
                    <TabButton id="media" label="Gallery & Video" active={activeTab} onClick={setActiveTab} />
                </div>

                {/* Content */}
                <div className="p-6 space-y-8 animate-in fade-in duration-300">

                    {/* --- GENERAL INFO TAB --- */}
                    {activeTab === 'info' && (
                        <div className="space-y-6 max-w-2xl">
                            <div className="grid gap-4">
                                <label className="space-y-1">
                                    <span className="text-sm font-bold">Club Name</span>
                                    <input
                                        type="text"
                                        value={club.name}
                                        onChange={(e) => setClub({ ...club, name: e.target.value })}
                                        className="w-full p-2 rounded-lg border bg-muted/30 focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    />
                                </label>
                                <div className="grid grid-cols-2 gap-4">
                                    <label className="space-y-1">
                                        <span className="text-sm font-bold">Country</span>
                                        <input
                                            type="text"
                                            value={club.country}
                                            disabled
                                            className="w-full p-2 rounded-lg border bg-muted text-muted-foreground cursor-not-allowed"
                                        />
                                    </label>
                                    <label className="space-y-1">
                                        <span className="text-sm font-bold">Founded</span>
                                        <input
                                            type="text"
                                            value={club.founded}
                                            onChange={(e) => setClub({ ...club, founded: e.target.value })}
                                            className="w-full p-2 rounded-lg border bg-muted/30 outline-none"
                                        />
                                    </label>
                                </div>
                                <label className="space-y-1">
                                    <span className="text-sm font-bold">Description / Bio</span>
                                    <textarea
                                        value={club.description}
                                        onChange={(e) => setClub({ ...club, description: e.target.value })}
                                        rows={4}
                                        className="w-full p-2 rounded-lg border bg-muted/30 focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                    />
                                </label>
                            </div>
                        </div>
                    )}

                    {/* --- BRANDING TAB --- */}
                    {activeTab === 'branding' && (
                        <div className="space-y-8">
                            {/* Logo */}
                            <div className="flex flex-col sm:flex-row gap-6 items-start">
                                <div className="space-y-2">
                                    <div className="text-sm font-bold">Official Seal</div>
                                    <div className="w-32 h-32 rounded-full border-4 border-muted relative group cursor-pointer overflow-hidden">
                                        <img src={club.logo} alt="Logo" className="w-full h-full object-cover" />
                                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <Camera className="w-8 h-8 text-white" />
                                        </div>
                                    </div>
                                    <button className="text-xs text-primary font-bold hover:underline">Remove / Reset</button>
                                </div>
                                <div className="flex-1 space-y-4">
                                    <div className="p-4 rounded-xl bg-muted/30 border border-dashed text-center">
                                        <div className="text-sm font-bold mb-1">Banner Image</div>
                                        <div className="text-xs text-muted-foreground mb-3">1200x400px recommended</div>
                                        <button className="px-4 py-2 bg-background border rounded-lg text-xs font-bold shadow-sm hover:bg-muted transition-colors">
                                            Upload Banner
                                        </button>
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold mb-2">Club Colors</div>
                                        <div className="flex gap-4">
                                            <div className="space-y-1">
                                                <div className="w-12 h-12 rounded-lg shadow-sm border" style={{ backgroundColor: club.colors?.primary }} />
                                                <div className="text-xs font-mono text-muted-foreground">{club.colors?.primary}</div>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="w-12 h-12 rounded-lg shadow-sm border" style={{ backgroundColor: club.colors?.secondary }} />
                                                <div className="text-xs font-mono text-muted-foreground">{club.colors?.secondary}</div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* --- MEDIA TAB --- */}
                    {activeTab === 'media' && (
                        <div className="space-y-10">

                            {/* Gallery Section */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-lg flex items-center gap-2">
                                            <ImageIcon className="w-5 h-5 text-indigo-500" /> Photo Gallery
                                        </h3>
                                        <p className="text-sm text-muted-foreground">Match photos, facilities, and events.</p>
                                    </div>
                                    <button
                                        onClick={handleImageUpload}
                                        className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/10 text-indigo-600 rounded-lg text-xs font-bold hover:bg-indigo-500/20 transition-colors"
                                    >
                                        <Upload className="w-3 h-3" /> Upload Photos
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                    {club.gallery?.map((img, idx) => (
                                        <div key={idx} className="aspect-square rounded-xl overflow-hidden bg-muted relative group cursor-pointer">
                                            <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                                            <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-2">
                                                <button className="p-1 bg-red-500 text-white rounded-md hover:bg-red-600 transition-colors">
                                                    <X className="w-3 h-3" />
                                                </button>
                                            </div>
                                        </div>
                                    ))}
                                    <button
                                        onClick={handleImageUpload}
                                        className="aspect-square rounded-xl border-2 border-dashed border-muted-foreground/20 flex flex-col items-center justify-center text-muted-foreground hover:text-primary hover:border-primary/50 transition-colors bg-muted/10 hover:bg-muted/30"
                                    >
                                        <Plus className="w-6 h-6 mb-1" />
                                        <span className="text-xs font-bold">Add Photo</span>
                                    </button>
                                </div>
                            </div>

                            <hr className="border-border/50" />

                            {/* Video Section */}
                            <div className="space-y-4">
                                <div className="flex justify-between items-center">
                                    <div>
                                        <h3 className="font-bold text-lg flex items-center gap-2">
                                            <Video className="w-5 h-5 text-red-500" /> Video Archive
                                        </h3>
                                        <p className="text-sm text-muted-foreground">Match replays, highlights, and interviews.</p>
                                    </div>
                                    <button className="flex items-center gap-2 px-3 py-1.5 bg-red-500/10 text-red-600 rounded-lg text-xs font-bold hover:bg-red-500/20 transition-colors">
                                        <Upload className="w-3 h-3" /> Upload Video
                                    </button>
                                </div>

                                <div className="space-y-3">
                                    {club.videos?.map((vid) => (
                                        <div key={vid.id} className="flex gap-4 p-3 rounded-xl border bg-card hover:border-red-500/30 transition-colors group cursor-pointer">
                                            <div className="w-32 h-20 bg-black rounded-lg relative overflow-hidden flex-shrink-0">
                                                <img src={vid.thumbnail} alt={vid.title} className="w-full h-full object-cover opacity-80" />
                                                <div className="absolute inset-0 flex items-center justify-center">
                                                    <div className="w-8 h-8 bg-white/20 backdrop-blur rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                                        <Play className="w-3 h-3 text-white fill-current ml-0.5" />
                                                    </div>
                                                </div>
                                                <div className="absolute bottom-1 right-1 px-1 py-0.5 bg-black/60 rounded text-[10px] text-white font-mono font-bold">
                                                    {vid.duration}
                                                </div>
                                            </div>
                                            <div className="flex-1 min-w-0 py-1">
                                                <div className="font-bold truncate">{vid.title}</div>
                                                <div className="text-xs text-muted-foreground mt-1">Uploaded on {vid.date}</div>
                                                <div className="flex gap-2 mt-2">
                                                    <button className="text-[10px] font-bold text-primary hover:underline">Edit</button>
                                                    <button className="text-[10px] font-bold text-red-500 hover:underline">Delete</button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                    {(!club.videos || club.videos.length === 0) && (
                                        <div className="p-8 text-center border-2 border-dashed rounded-xl text-muted-foreground text-sm italic">
                                            No videos uploaded yet.
                                        </div>
                                    )}
                                </div>
                            </div>

                        </div>
                    )}
                </div>

                {/* Mobile Floating Save (If needed, currently header suffices) */}
            </div>
        </div>
    );
}

function TabButton({ id, label, active, onClick }: { id: string, label: string, active: string, onClick: (id: any) => void }) {
    return (
        <button
            onClick={() => onClick(id)}
            className={cn(
                "px-6 py-3 text-sm font-bold border-b-2 transition-colors whitespace-nowrap",
                active === id
                    ? "border-primary text-primary"
                    : "border-transparent text-muted-foreground hover:text-foreground hover:border-border"
            )}
        >
            {label}
        </button>
    );
}

function SettingsIcon({ tab }: { tab: string }) {
    if (tab === 'info') return <Save className="w-5 h-5 text-primary" />;
    if (tab === 'branding') return <Camera className="w-5 h-5 text-orange-500" />;
    if (tab === 'media') return <ImageIcon className="w-5 h-5 text-indigo-500" />;
    return null;
}
