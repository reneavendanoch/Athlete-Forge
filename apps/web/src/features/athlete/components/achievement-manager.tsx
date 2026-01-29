"use client";

import { useState } from "react";
import {
    Trophy,
    Plus,
    Search,
    MoreHorizontal,
    Medal,
    FileText,
    Star,
    MapPin,
    Calendar,
    Award,
    Trash2,
    Crown,
    Filter
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DialogFooter
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
    SelectLabel,
    SelectGroup, // Added
    SelectSeparator
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { Achievement, INITIAL_ACHIEVEMENTS, MilestoneType, CompetitionLevel, CareerMilestone } from "@/features/athlete/data/achievement-data";
import { AchievementVault, getLevelColor } from "@/features/athlete/components/achievement-vault";
import { useToast } from "@/components/ui/use-toast";
import { getAchievements, createAchievement, updateAchievement, deleteAchievement } from "@/app/actions/achievements"; // Server Actions
import { useEffect } from "react";

const DEFAULT_FORM_DATA: Partial<CareerMilestone> = {
    type: 'medal',
    level: 'national',
    year: new Date().getFullYear(),
    month: 'May',
    title: '',
    event: '',
    location: '',
    points: 0,
    rank: 1,
    description: '',
    organization: ''
};

export function AchievementManager() {
    const { toast } = useToast();
    const [achievements, setAchievements] = useState<CareerMilestone[]>([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [isAddModalOpen, setIsAddModalOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    // Fetch Data
    useEffect(() => {
        loadAchievements();
    }, []);

    const loadAchievements = async () => {
        setIsLoading(true);
        try {
            const data = await getAchievements();
            setAchievements(data);
        } catch (error) {
            console.error("Failed to load achievements", error);
            toast({ title: "Error", description: "Failed to load achievements", variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    };

    const [formData, setFormData] = useState<Partial<CareerMilestone>>(DEFAULT_FORM_DATA);
    const [editingId, setEditingId] = useState<string | null>(null);

    const filteredAchievements = achievements.filter(a =>
        a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (a.event && a.event.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const handleSave = async () => {
        try {
            if (editingId) {
                // Optimistic Update
                setAchievements(prev => prev.map(a => a.id === editingId ? { ...formData as CareerMilestone, id: editingId } : a));

                await updateAchievement(editingId, formData);
                toast({
                    title: "Achievement Updated",
                    description: "Changes saved successfully.",
                });
            } else {
                // Optimistic Add (Temporary ID)
                const tempId = Math.random().toString(36).substr(2, 9);
                const newAchievement = { ...formData as CareerMilestone, id: tempId };
                setAchievements(prev => [newAchievement, ...prev]);

                await createAchievement(formData);
                toast({
                    title: "Achievement Added",
                    description: "Your new achievement has been saved to the vault.",
                });

                // Refresh data to get real ID
                loadAchievements();
            }

            setIsAddModalOpen(false);
            setEditingId(null);
            setFormData(DEFAULT_FORM_DATA);
        } catch (error) {
            console.error(error);
            toast({ title: "Error", description: "Failed to save achievement", variant: "destructive" });
            loadAchievements(); // Revert optimistic
        }
    };

    const handleEdit = (id: string) => {
        const item = achievements.find(a => a.id === id);
        if (item) {
            setFormData(item);
            setEditingId(id);
            setIsAddModalOpen(true);
        }
    };

    const closeDialog = (open: boolean) => {
        setIsAddModalOpen(open);
        if (!open) {
            setEditingId(null);
            setFormData(DEFAULT_FORM_DATA);
        }
    };

    const handleDelete = async (id: string) => {
        // Optimistic Delete
        const previousAchievements = [...achievements];
        setAchievements(prev => prev.filter(a => a.id !== id));

        try {
            await deleteAchievement(id);
            toast({
                title: "Achievement Deleted",
                description: "The achievement has been removed.",
                variant: "destructive"
            });
        } catch (error) {
            console.error(error);
            setAchievements(previousAchievements); // Revert
            toast({ title: "Error", description: "Failed to delete achievement", variant: "destructive" });
        }
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700 h-full flex flex-col">
            {/* Action Bar */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between shrink-0">
                <div className="relative w-full sm:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                        placeholder="Search achievements..."
                        className="pl-9 bg-background"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                {/* Add Dialog */}
                <Dialog open={isAddModalOpen} onOpenChange={closeDialog}>
                    <DialogContent className="sm:max-w-2xl">
                        <DialogHeader>
                            <DialogTitle>{editingId ? "Edit Achievement" : "Add New Achievement"}</DialogTitle>
                        </DialogHeader>
                        <div className="grid gap-6 py-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Title</Label>
                                    <Input
                                        placeholder="e.g. State Champion"
                                        value={formData.title}
                                        onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Event Name</Label>
                                    <Input
                                        placeholder="e.g. Texas 6A Finals"
                                        value={formData.event}
                                        onChange={(e) => setFormData({ ...formData, event: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label>Type</Label>
                                    <Select
                                        value={formData.type}
                                        onValueChange={(val: any) => setFormData({ ...formData, type: val })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Highlights</SelectLabel>
                                                <SelectItem value="medal">Medal / Win</SelectItem>
                                                <SelectItem value="trophy">Trophy</SelectItem>
                                                <SelectItem value="match_result">Game/Match Result</SelectItem>
                                                <SelectItem value="training_pr">Training PR / Record</SelectItem>
                                                <SelectItem value="viral">Viral Moment</SelectItem>
                                            </SelectGroup>
                                            <SelectSeparator />
                                            <SelectGroup>
                                                <SelectLabel>Career & Business</SelectLabel>
                                                <SelectItem value="contract">Contract Signed</SelectItem>
                                                <SelectItem value="team_history">Team Transfer/Join</SelectItem>
                                                <SelectItem value="press">Press / Media</SelectItem>
                                                <SelectItem value="education">Education / Cert</SelectItem>
                                                <SelectItem value="injury">Injury / Recovery</SelectItem>
                                                <SelectItem value="equipment">Equipment / Sponsorship</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="space-y-2">
                                    <Label>Level (Prestige)</Label>
                                    <Select
                                        value={formData.level}
                                        onValueChange={(val: any) => setFormData({ ...formData, level: val })}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="local">Local</SelectItem>
                                            <SelectItem value="state">State</SelectItem>
                                            <SelectItem value="national">National</SelectItem>
                                            <SelectItem value="international">International</SelectItem>
                                            <SelectItem value="pro_league">Pro League</SelectItem>
                                            <SelectItem value="olympic">Olympic</SelectItem>
                                            <SelectItem value="career_defining">Career Defining</SelectItem>
                                            <SelectItem value="milestone">Milestone</SelectItem>
                                            <SelectItem value="viral">Viral</SelectItem>
                                            <SelectItem value="personal_best">Personal Best</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <Label>Year</Label>
                                    <Input
                                        type="number"
                                        value={formData.year}
                                        onChange={(e) => setFormData({ ...formData, year: parseInt(e.target.value) })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Month</Label>
                                    <Input
                                        placeholder="e.g. May"
                                        value={formData.month}
                                        onChange={(e) => setFormData({ ...formData, month: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label>Points Value</Label>
                                    <Input
                                        type="number"
                                        value={formData.points}
                                        onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) })}
                                    />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <Label>Location</Label>
                                <Input
                                    placeholder="e.g. Houston, TX"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Organization / Team / Brand</Label>
                                <Input
                                    placeholder="e.g. Nike, Austin FC, Red Bull"
                                    value={formData.organization}
                                    onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                                />
                            </div>

                            <div className="space-y-2">
                                <Label>Description / Context</Label>
                                <Input
                                    placeholder="Brief details... (e.g. 'Scored w/ left foot', '3 year deal')"
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                />
                            </div>
                        </div>
                        <DialogFooter>
                            <Button variant="ghost" onClick={() => closeDialog(false)}>Cancel</Button>
                            <Button onClick={handleSave} className="bg-indigo-600 text-white">
                                {editingId ? "Update Achievement" : "Save Achievement"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/* Visual Vault */}
            <div className="flex-1 min-h-0">
                <AchievementVault
                    achievements={filteredAchievements}
                    editable
                    onAdd={() => setIsAddModalOpen(true)}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                />
            </div>
        </div>
    );
}

