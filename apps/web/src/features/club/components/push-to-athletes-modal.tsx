"use client";

import { useState } from "react";
import { X, Users, List, UserPlus, CheckCircle2, Search, Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { MARKETPLACE_ATHLETES } from "@/features/marketplace/data/mock-marketplace-data";
import { CLUB_ROSTER, PRESET_LISTS, AthleteList } from "../data/mock-coaching-data";

interface PushToAthletesModalProps {
    isOpen: boolean;
    onClose: () => void;
    planTitle: string;
    clubId: string;
}

export function PushToAthletesModal({ isOpen, onClose, planTitle, clubId }: PushToAthletesModalProps) {
    const [activeTab, setActiveTab] = useState<'athletes' | 'lists'>('athletes');
    const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
    const [searchQuery, setSearchQuery] = useState("");
    const [pushSuccess, setPushSuccess] = useState(false);

    // Filter Logic
    const rosterIds = CLUB_ROSTER[clubId as keyof typeof CLUB_ROSTER] || [];
    const rosterAthletes = MARKETPLACE_ATHLETES.filter(a => rosterIds.includes(a.id));
    const filteredAthletes = rosterAthletes.filter(a =>
        a.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        a.position.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const clubLists = PRESET_LISTS.filter(l => l.clubId === clubId);

    if (!isOpen) return null;

    const handleSelectAll = () => {
        if (selectedIds.size === filteredAthletes.length) {
            setSelectedIds(new Set());
        } else {
            setSelectedIds(new Set(filteredAthletes.map(a => a.id)));
        }
    };

    const toggleSelection = (id: string) => {
        const newSet = new Set(selectedIds);
        if (newSet.has(id)) newSet.delete(id);
        else newSet.add(id);
        setSelectedIds(newSet);
    };

    const handlePush = () => {
        setPushSuccess(true);
        setTimeout(() => {
            setPushSuccess(false);
            onClose();
        }, 1500);
    };

    const handleSelectList = (list: AthleteList) => {
        // Add all athletes from this list to selection
        const newSet = new Set(selectedIds);
        list.athleteIds.forEach(id => newSet.add(id));
        setSelectedIds(newSet);
        setActiveTab('athletes'); // Switch back to view selection
    };

    if (pushSuccess) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in">
                <div className="bg-card w-full max-w-sm rounded-2xl shadow-2xl p-8 text-center animate-in zoom-in-95">
                    <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-bold mb-2">Plan Pushed!</h3>
                    <p className="text-muted-foreground">
                        "{planTitle}" has been assigned to <span className="font-bold">{selectedIds.size} athletes</span>.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-card w-full max-w-2xl rounded-2xl shadow-2xl border flex flex-col max-h-[85vh] m-4 animate-in zoom-in-95 duration-200">

                {/* Header */}
                <div className="p-6 border-b flex items-center justify-between">
                    <div>
                        <h3 className="text-xl font-bold flex items-center gap-2">
                            Designate Athletes
                        </h3>
                        <p className="text-sm text-muted-foreground">Assigning: <span className="font-medium text-foreground">{planTitle}</span></p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-muted rounded-full transition-colors">
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="px-6 pt-4 flex gap-4 border-b">
                    <button
                        onClick={() => setActiveTab('athletes')}
                        className={cn("pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2", activeTab === 'athletes' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}
                    >
                        <Users className="w-4 h-4" /> Roster ({filteredAthletes.length})
                    </button>
                    <button
                        onClick={() => setActiveTab('lists')}
                        className={cn("pb-3 text-sm font-bold border-b-2 transition-colors flex items-center gap-2", activeTab === 'lists' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground")}
                    >
                        <List className="w-4 h-4" /> Lists ({clubLists.length})
                    </button>
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-6 min-h-[300px]">

                    {activeTab === 'athletes' && (
                        <div className="space-y-4">
                            {/* Search & Select All */}
                            <div className="flex gap-3 mb-4">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                                    <input
                                        type="text"
                                        placeholder="Search by name or position..."
                                        value={searchQuery}
                                        onChange={e => setSearchQuery(e.target.value)}
                                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-muted/50 border focus:border-primary outline-none transition-colors"
                                    />
                                </div>
                                <button
                                    onClick={handleSelectAll}
                                    className="px-4 py-2 bg-muted hover:bg-muted/80 rounded-xl text-sm font-bold whitespace-nowrap transition-colors"
                                >
                                    {selectedIds.size === filteredAthletes.length ? 'Deselect All' : 'Select All'}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {filteredAthletes.map(athlete => (
                                    <div
                                        key={athlete.id}
                                        onClick={() => toggleSelection(athlete.id)}
                                        className={cn(
                                            "flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition-all hover:bg-muted/30",
                                            selectedIds.has(athlete.id) ? "border-primary bg-primary/5 ring-1 ring-primary" : "border-border"
                                        )}
                                    >
                                        <div className={cn(
                                            "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors",
                                            selectedIds.has(athlete.id) ? "bg-primary border-primary text-primary-foreground" : "border-muted-foreground/30"
                                        )}>
                                            {selectedIds.has(athlete.id) && <CheckCircle2 className="w-3 h-3" />}
                                        </div>
                                        <img src={athlete.avatar} alt={athlete.name} className="w-10 h-10 rounded-full object-cover" />
                                        <div>
                                            <div className="font-bold text-sm">{athlete.name}</div>
                                            <div className="text-xs text-muted-foreground">{athlete.position}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'lists' && (
                        <div className="space-y-4">
                            <div className="grid grid-cols-1 gap-3">
                                {clubLists.map(list => (
                                    <button
                                        key={list.id}
                                        onClick={() => handleSelectList(list)}
                                        className="flex items-center justify-between p-4 rounded-xl border bg-card hover:bg-muted/30 hover:border-primary/50 transition-all text-left"
                                    >
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 bg-indigo-500/10 text-indigo-500 rounded-lg">
                                                <List className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <div className="font-bold">{list.name}</div>
                                                <div className="text-xs text-muted-foreground">{list.athleteIds.length} Athletes</div>
                                            </div>
                                        </div>
                                        <div className="px-3 py-1.5 bg-primary/10 text-primary rounded-lg text-xs font-bold">
                                            Select Group
                                        </div>
                                    </button>
                                ))}

                                <button className="flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-dashed border-muted text-muted-foreground hover:text-foreground hover:border-primary/50 transition-colors">
                                    <Plus className="w-5 h-5" /> Create New List
                                </button>
                            </div>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-6 border-t bg-muted/10 flex justify-between items-center rounded-b-2xl">
                    <div className="text-sm font-medium">
                        <span className="font-bold text-primary">{selectedIds.size}</span> athletes selected
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onClose}
                            className="px-6 py-2.5 rounded-xl font-bold hover:bg-muted transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handlePush}
                            disabled={selectedIds.size === 0}
                            className="px-8 py-2.5 bg-primary text-primary-foreground font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                        >
                            Push Plan <CheckCircle2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
