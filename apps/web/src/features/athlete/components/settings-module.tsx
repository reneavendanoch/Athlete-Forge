"use client";

import { useState } from "react";
import {
    User,
    Shield,
    Users,
    Mail,
    Lock,
    Save,
    Plus,
    X,
    Check,
    AlertCircle,
    Smartphone,
    Globe,
    Camera,
    Activity,
    CreditCard
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SubscriptionHistoryWidget } from "@/features/athlete/components/subscription-history-widget";

export function SettingsModule() {
    const [activeTab, setActiveTab] = useState<'profile' | 'account' | 'team' | 'billing'>('profile');

    const [profileForm, setProfileForm] = useState({
        name: "Sarah Jenkins",
        headline: "Professional Volleyball Player | Olympian",
        bio: "Passionate about health, fitness, and helping others achieve their peak performance. 2x Olympic Gold Medalist.",
        location: "Los Angeles, CA",
        website: "www.sarahjenkins.com"
    });

    const [inviteEmail, setInviteEmail] = useState("");
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false);

    const [managers, setManagers] = useState([
        { id: '1', name: 'Alex Thompson', email: 'alex@talent-agency.com', role: 'Manager', avatar: null, status: 'active' },
        { id: '2', name: 'Sarah Jenkins', email: 'sarah.j@example.com', role: 'Owner', avatar: 'https://ui.shadcn.com/avatars/04.png', status: 'active' }
    ]);

    const handleInvite = (e: React.FormEvent) => {
        e.preventDefault();
        if (!inviteEmail) return;

        // Mock invite logic
        const newManager = {
            id: Date.now().toString(),
            name: inviteEmail.split('@')[0], // Fallback name
            email: inviteEmail,
            role: 'Manager',
            avatar: null,
            status: 'pending'
        };

        setManagers([...managers, newManager]);
        setInviteEmail("");
        setIsInviteModalOpen(false);
    };

    const removeManager = (id: string) => {
        setManagers(managers.filter(m => m.id !== id));
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">

            {/* Navigation Tabs */}
            <div className="flex gap-4 border-b overflow-x-auto">
                <button
                    onClick={() => setActiveTab('profile')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        activeTab === 'profile' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <User className="w-4 h-4" />
                    Public Profile
                </button>

                <button
                    onClick={() => setActiveTab('account')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        activeTab === 'account' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Shield className="w-4 h-4" />
                    Account & Security
                </button>
                <button
                    onClick={() => setActiveTab('team')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        activeTab === 'team' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <Users className="w-4 h-4" />
                    Team Access
                </button>
                <button
                    onClick={() => setActiveTab('billing')}
                    className={cn(
                        "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2 whitespace-nowrap",
                        activeTab === 'billing' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                    )}
                >
                    <CreditCard className="w-4 h-4" />
                    Billing & History
                </button>
            </div>

            {/* Profile Settings */}
            {activeTab === 'profile' && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in">
                    <div className="lg:col-span-2 space-y-6">
                        <div className="bg-card border rounded-2xl p-6 space-y-4">
                            <h3 className="font-bold text-lg">Basic Information</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-muted-foreground">Full Name</label>
                                    <input
                                        type="text"
                                        value={profileForm.name}
                                        onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                        className="w-full bg-muted/50 border rounded-xl px-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-muted-foreground">Headline</label>
                                    <input
                                        type="text"
                                        value={profileForm.headline}
                                        onChange={(e) => setProfileForm({ ...profileForm, headline: e.target.value })}
                                        className="w-full bg-muted/50 border rounded-xl px-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-muted-foreground">Bio</label>
                                <textarea
                                    rows={4}
                                    value={profileForm.bio}
                                    onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                                    className="w-full bg-muted/50 border rounded-xl px-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all resize-none"
                                />
                                <p className="text-xs text-muted-foreground text-right">0 / 500 characters</p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-muted-foreground">Location</label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                        <input
                                            type="text"
                                            value={profileForm.location}
                                            onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                                            className="w-full bg-muted/50 border rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-muted-foreground">Website</label>
                                    <div className="relative">
                                        <Globe className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                        <input
                                            type="text"
                                            value={profileForm.website}
                                            onChange={(e) => setProfileForm({ ...profileForm, website: e.target.value })}
                                            className="w-full bg-muted/50 border rounded-xl pl-10 pr-4 py-2.5 text-sm font-medium focus:ring-2 focus:ring-primary/20 outline-none transition-all"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="flex justify-end">
                            <button className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 transition-transform active:scale-95">
                                <Save className="w-4 h-4" /> Save Changes
                            </button>
                        </div>
                    </div>

                    {/* Sidebar / Visuals */}
                    <div className="space-y-6">
                        <div className="bg-card border rounded-2xl p-6">
                            <h3 className="font-bold text-lg mb-4">Profile Picture</h3>
                            <div className="flex flex-col items-center gap-4">
                                <div className="relative size-32 rounded-full overflow-hidden border-4 border-background shadow-xl">
                                    <img src="https://ui.shadcn.com/avatars/04.png" alt="Profile" className="w-full h-full object-cover" />
                                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity cursor-pointer">
                                        <Camera className="w-8 h-8 text-white" />
                                    </div>
                                </div>
                                <button className="text-sm font-bold text-primary hover:underline">Change Photo</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Account Settings */}
            {activeTab === 'account' && (
                <div className="max-w-2xl bg-card border rounded-2xl p-6 space-y-8 animate-in fade-in">
                    <div>
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <Mail className="w-5 h-5 text-primary" /> Email Address
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">The email address associated with your account.</p>
                        <div className="flex gap-3">
                            <input
                                type="email"
                                value="sarah.j@example.com"
                                disabled
                                className="flex-1 bg-muted/30 border rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground"
                            />
                            <button className="bg-muted hover:bg-muted/80 text-foreground px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
                                Update
                            </button>
                        </div>
                    </div>

                    <div className="border-t pt-8">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <Lock className="w-5 h-5 text-primary" /> Password
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">Change your password if you feel it's been compromised.</p>
                        <button className="border border-input hover:bg-muted text-foreground px-4 py-2.5 rounded-xl text-sm font-bold transition-colors">
                            Change Password
                        </button>
                    </div>

                    <div className="border-t pt-8">
                        <h3 className="font-bold text-lg flex items-center gap-2">
                            <Smartphone className="w-5 h-5 text-primary" /> Two-Factor Authentication
                        </h3>
                        <p className="text-sm text-muted-foreground mb-4">Add an extra layer of security to your account.</p>
                        <div className="flex items-center justify-between bg-green-500/10 border border-green-500/20 p-4 rounded-xl">
                            <div className="flex items-center gap-3">
                                <div className="bg-green-500 text-white p-1 rounded-full">
                                    <Check className="w-3 h-3" />
                                </div>
                                <span className="text-sm font-bold text-green-700">2FA is enabled</span>
                            </div>
                            <button className="text-xs font-bold text-green-700 hover:underline">Configure</button>
                        </div>
                    </div>
                </div>
            )}

            {/* Team Access Settings */}
            {activeTab === 'team' && (
                <div className="space-y-6 animate-in fade-in">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 rounded-2xl">
                        <div>
                            <h3 className="font-bold text-lg text-primary">Managed Access</h3>
                            <p className="text-sm text-muted-foreground max-w-xl">
                                Delegate access to your profile to managers, agents, or family members.
                                They can manage offers, shop products, and schedule, but <strong>you retain full ownership.</strong>
                            </p>
                        </div>
                        <button
                            onClick={() => setIsInviteModalOpen(true)}
                            className="bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2.5 rounded-xl text-sm font-bold flex items-center gap-2 shadow-sm transition-transform active:scale-95"
                        >
                            <Plus className="w-4 h-4" /> Invite Manager
                        </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4">
                        {managers.map((manager) => (
                            <div key={manager.id} className="flex items-center justify-between bg-card border rounded-xl p-4 hover:shadow-sm transition-shadow">
                                <div className="flex items-center gap-4">
                                    <div className="size-10 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                                        {manager.avatar ? (
                                            <img src={manager.avatar} alt={manager.name} className="w-full h-full object-cover" />
                                        ) : (
                                            <span className="font-bold text-muted-foreground">{manager.name[0]}</span>
                                        )}
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h4 className="font-bold text-sm">{manager.name}</h4>
                                            {manager.role === 'Owner' && <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-bold">Owner</span>}
                                            {manager.role === 'Manager' && <span className="text-[10px] bg-purple-500/10 text-purple-600 px-2 py-0.5 rounded-full font-bold">Manager</span>}
                                            {manager.status === 'pending' && <span className="text-[10px] bg-yellow-500/10 text-yellow-600 px-2 py-0.5 rounded-full font-bold">Invite Sent</span>}
                                        </div>
                                        <p className="text-xs text-muted-foreground">{manager.email}</p>
                                    </div>
                                </div>

                                {manager.role !== 'Owner' && (
                                    <div className="flex items-center gap-2">
                                        <button className="text-xs font-bold text-muted-foreground hover:text-foreground px-3 py-1.5 rounded-lg transition-colors">
                                            Edit Permissions
                                        </button>
                                        <button
                                            onClick={() => removeManager(manager.id)}
                                            className="text-xs font-bold text-red-600 bg-red-500/10 hover:bg-red-500 hover:text-white px-3 py-1.5 rounded-lg transition-colors"
                                        >
                                            Revoke
                                        </button>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {/* Billing & History Settings */}
            {activeTab === 'billing' && (
                <div className="space-y-6 animate-in fade-in">
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Billing & History</h2>
                        <p className="text-muted-foreground">Manage your subscription and view payment history.</p>
                    </div>
                    <SubscriptionHistoryWidget />
                </div>
            )}

            {/* Invite Modal */}
            {isInviteModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                    <div className="bg-card w-full max-w-md p-6 rounded-2xl shadow-2xl border space-y-6 m-4 animate-in zoom-in-95">
                        <div className="flex justify-between items-center">
                            <h3 className="text-xl font-black">Invite Manager</h3>
                            <button onClick={() => setIsInviteModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <form onSubmit={handleInvite} className="space-y-4">
                            <div className="space-y-2">
                                <label className="text-sm font-bold">Email Address</label>
                                <input
                                    type="email"
                                    required
                                    value={inviteEmail}
                                    onChange={(e) => setInviteEmail(e.target.value)}
                                    placeholder="friend@example.com"
                                    className="w-full bg-muted/50 border rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-primary/20 outline-none"
                                />
                            </div>

                            <div className="bg-blue-500/10 border border-blue-500/20 p-4 rounded-xl flex gap-3">
                                <AlertCircle className="w-5 h-5 text-blue-600 shrink-0" />
                                <div className="space-y-1">
                                    <p className="text-xs font-bold text-blue-700">Access Level: Manager</p>
                                    <p className="text-xs text-blue-600/80 leading-relaxed">
                                        They will be able to edit your profile, manage shop items, and view offers. They cannot delete your account or change your password.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-2">
                                <button
                                    type="button"
                                    onClick={() => setIsInviteModalOpen(false)}
                                    className="flex-1 bg-muted hover:bg-muted/80 text-foreground font-bold py-3 rounded-xl transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground font-bold py-3 rounded-xl transition-colors shadow-lg shadow-primary/20"
                                >
                                    Send Invite
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

        </div>
    );
}
