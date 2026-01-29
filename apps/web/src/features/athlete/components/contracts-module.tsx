"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import {
    ResponsiveContainer,
    AreaChart,
    Area,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid
} from "recharts";
import {
    FileText,
    TrendingUp,
    Briefcase,
    Users,
    ChevronRight,
    Download,
    ExternalLink,
    DollarSign,
    Calendar,
    Shield,
    MessageSquare,
    Plus,
    Trash2,
    Loader2,
    Wand2
} from "lucide-react";
import { cn } from "@/lib/utils";
import { getContracts, addContract, deleteContract, Contract } from "@/app/actions/contracts";
import { seedProCareer } from "@/app/actions/seed-pro-data";
import { useToast } from "@/components/ui/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useGlobalContext } from "@/context/global-context";

export function ContractsModule() {
    const { currency, convertAndFormat } = useGlobalContext();
    const { toast } = useToast();
    const [contracts, setContracts] = useState<Contract[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'overview' | 'vault'>('overview');
    const [isAddOpen, setIsAddOpen] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Fetch Data
    const loadContracts = async () => {
        setIsLoading(true);
        console.log("ContractsModule: Requesting contracts...");
        try {
            const data = await getContracts();
            console.log("ContractsModule: Received:", data);
            setContracts(data);
        } catch (err) {
            console.error("ContractsModule: Error loading", err);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        loadContracts();
    }, []);

    const handleSeed = async () => {
        try {
            setIsLoading(true);
            const result = await seedProCareer();
            if (result.error) {
                toast({ title: "Simulation Failed", description: result.error, variant: "destructive" });
            } else {
                toast({ title: "Pro Career Simulated", description: "Welcome to the big leagues! Contracts and earnings populated." });
                await loadContracts();
            }
        } catch (error) {
            console.error("Seed error:", error);
            toast({ title: "Error", description: "Something went wrong during simulation. Check console.", variant: "destructive" });
        } finally {
            setIsLoading(false);
        }
    };

    // Form Handler
    const [isScanning, setIsScanning] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [viewingContract, setViewingContract] = useState<Contract | null>(null);

    // OCR Simulation
    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        setSelectedFile(file); // Persist file selection
        setIsScanning(true);
        toast({ title: "Scanning Document...", description: "Extracting key dates and values via AI." });

        // Simulate AI Processing delay
        setTimeout(() => {
            setIsScanning(false);

            // Auto-fill form with "extracted" data if fields are empty
            const titleInput = document.querySelector('input[name="title"]') as HTMLInputElement;
            const orgInput = document.querySelector('input[name="organization"]') as HTMLInputElement;
            const valueInput = document.querySelector('input[name="value_amount"]') as HTMLInputElement;
            const startInput = document.querySelector('input[name="start_date"]') as HTMLInputElement;
            const endInput = document.querySelector('input[name="end_date"]') as HTMLInputElement;

            if (titleInput && !titleInput.value) titleInput.value = "Premier Partnership Agreement 2025";
            if (orgInput && !orgInput.value) orgInput.value = "Nike Global";
            if (valueInput && !valueInput.value) valueInput.value = "2500000";
            if (startInput && !startInput.value) startInput.value = new Date().toISOString().split('T')[0];
            if (endInput && !endInput.value) {
                const nextYear = new Date();
                nextYear.setFullYear(nextYear.getFullYear() + 2);
                endInput.value = nextYear.toISOString().split('T')[0];
            }

            toast({ title: "Scan Complete", description: "Contract details auto-filled successfully." });
        }, 1500);
    };

    const handleAddContract = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(e.currentTarget);

        // Add default status/currency if missing
        if (!formData.get('currency')) formData.set('currency', currency);
        if (!formData.get('status')) formData.set('status', 'active');

        const result = await addContract(formData);

        if (result.success) {
            toast({ title: "Contract Added", description: "Your secure vault has been updated." });
            setIsAddOpen(false);
            setSelectedFile(null); // Reset file
            loadContracts();
        } else {
            toast({ title: "Error", description: "Failed to save contract.", variant: "destructive" });
        }
        setIsSubmitting(false);
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this contract?")) return;
        const res = await deleteContract(id);
        if (res.success) {
            toast({ title: "Deleted", description: "Contract removed." });
            loadContracts();
        }
    };

    // Derived Stats
    const totalValue = contracts.reduce((sum, c) => sum + (c.value_amount || 0), 0);
    const activeContractsCount = contracts.filter(c => c.status === 'active').length;

    // Sort for Charts (Oldest first)
    const sortedForChart = [...contracts].sort((a, b) => new Date(a.start_date).getTime() - new Date(b.start_date).getTime());
    const chartData = sortedForChart.map(c => ({
        year: c.start_date.substring(0, 4),
        value: c.value_amount,
        name: c.organization
    }));

    // If no data, show mock chart data just for visual layout? Or empty state?
    // Let's keep empty state clean.

    const ContractCard = ({ contract }: { contract: Contract }) => (
        <div className="p-4 sm:p-6 hover:bg-muted/30 transition-colors group flex flex-col sm:flex-row gap-4 sm:items-center border-b last:border-0 relative">
            {/* Simple logo placeholder based on name initials */}
            <div className="flex items-center gap-4 min-w-[200px]">
                <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl shadow-sm border p-1 shrink-0 flex items-center justify-center font-black text-lg">
                    {contract.organization.substring(0, 2).toUpperCase()}
                </div>
                <div>
                    <h3 className="font-bold text-base">{contract.organization}</h3>
                    <p className="text-xs text-muted-foreground">{contract.title}</p>
                </div>
            </div>

            <div className="flex-1 flex items-center gap-2 text-sm">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                <span className="font-medium">{contract.start_date}</span>
                {contract.end_date && (
                    <>
                        <span className="text-muted-foreground mx-1">→</span>
                        <span className="font-medium">{contract.end_date}</span>
                    </>
                )}
            </div>

            <div className="flex items-center gap-6 justify-between sm:justify-end min-w-[200px]">
                <div className="text-right">
                    <p className="font-bold text-base">{convertAndFormat(contract.value_amount, contract.currency)}</p>
                    <p className="text-xs text-muted-foreground capitalize">{contract.type}</p>
                </div>

                <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide",
                    contract.status === "active"
                        ? "bg-green-500/10 text-green-600 border border-green-500/20"
                        : "bg-muted text-muted-foreground border"
                )}>
                    {contract.status}
                </span>

                <Button
                    variant="ghost"
                    size="icon"
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-red-500 hover:text-red-600 hover:bg-red-500/10"
                    onClick={() => handleDelete(contract.id)}
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );

    const handleDownload = async () => {
        if (!viewingContract) return;

        // Dynamic import to avoid SSR issues with jspdf
        const { jsPDF } = await import("jspdf");
        const doc = new jsPDF();

        // Colors
        const primaryColor = "#0f172a"; // Slate 900
        const secondaryColor = "#64748b"; // Slate 500
        const accentColor = "#22c55e"; // Green 500

        // Header
        doc.setFont("times", "bold");
        doc.setFontSize(22);
        doc.setTextColor(primaryColor);
        doc.text("OFFICIAL SERVICE AGREEMENT", 105, 20, { align: "center" });

        doc.setFontSize(10);
        doc.setFont("courier", "normal");
        doc.setTextColor(secondaryColor);
        doc.text(`REF: ${viewingContract.id.toUpperCase()}`, 105, 28, { align: "center" });

        // Watermark simulation
        doc.setTextColor(240, 240, 240);
        doc.setFontSize(60);
        doc.text("CONFIDENTIAL", 105, 150, { align: "center", angle: 45 });

        // Content Reset
        doc.setTextColor(primaryColor);
        doc.setFont("times", "normal");
        doc.setFontSize(12);

        // Sections
        let y = 50;

        // Parties
        doc.setFont("times", "bold");
        doc.text("BETWEEN:", 20, y);
        y += 10;
        doc.setFont("times", "normal");
        doc.text(`${viewingContract.organization} ("The Organization")`, 20, y);
        y += 7;
        doc.text(`AND`, 20, y);
        y += 7;
        doc.text(`The Athlete ("The Provider")`, 20, y);

        y += 20;

        // Key Terms Box (Draw rectangle)
        doc.setDrawColor(200, 200, 200);
        doc.setFillColor(250, 250, 250);
        doc.rect(15, y, 180, 50, "FD");

        y += 10;
        doc.setFont("helvetica", "bold");
        doc.setFontSize(10);
        doc.setTextColor(secondaryColor);
        doc.text("KEY TERMS SUMMARY", 20, y);

        y += 10;
        doc.setFont("times", "normal");
        doc.setTextColor(primaryColor);
        doc.setFontSize(12);

        doc.text(`Role: Professional Athlete`, 25, y);
        doc.text(`Start Date: ${viewingContract.start_date}`, 110, y);
        y += 10;
        doc.text(`Compensation: ${convertAndFormat(viewingContract.value_amount, viewingContract.currency)}`, 25, y);
        doc.text(`End Date: ${viewingContract.end_date || "Indefinite"}`, 110, y);
        y += 10;
        doc.text(`Status: ${viewingContract.status.toUpperCase()}`, 25, y);

        y += 30;

        // Legalese
        doc.text("1. SCOPE OF SERVICES.", 20, y);
        y += 7;
        doc.setFont("times", "italic");
        doc.setFontSize(11);
        doc.text("The Athlete shall perform at the highest professional level during all scheduled events.", 20, y);

        y += 15;
        doc.setFont("times", "normal");
        doc.setFontSize(12);
        doc.text("2. COMPENSATION.", 20, y);
        y += 7;
        doc.setFont("times", "italic");
        doc.setFontSize(11);
        doc.text("Payment shall be made in accordance with the schedule set forth in Exhibit B.", 20, y);

        y += 15;
        doc.setFont("times", "normal");
        doc.setFontSize(12);
        doc.text("3. CONFIDENTIALITY.", 20, y);
        y += 7;
        doc.setFont("times", "italic");
        doc.setFontSize(11);
        doc.text("Both parties agree to maintain strict confidentiality regarding terms.", 20, y);

        // Footer
        doc.setFontSize(8);
        doc.setTextColor(accentColor);
        doc.text("Verified by Athlete Forge SafeSign™", 105, 280, { align: "center" });

        // Save
        doc.save(`contract-${viewingContract.organization.toLowerCase().replace(/[^a-z0-9]/g, '-')}.pdf`);

        toast({ title: "PDF Generated", description: "Secure document downloaded successfully." });
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header Actions - EXISTING CODE... */}
            <div className="flex justify-between items-center">
                {/* Navigation Tabs */}
                <div className="flex gap-4 border-b">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={cn(
                            "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2",
                            activeTab === 'overview' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <TrendingUp className="w-4 h-4" />
                        Overview
                    </button>
                    <button
                        onClick={() => setActiveTab('vault')}
                        className={cn(
                            "pb-3 px-4 text-sm font-bold border-b-2 transition-colors flex items-center gap-2",
                            activeTab === 'vault' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                        )}
                    >
                        <FileText className="w-4 h-4" />
                        Contract Vault
                    </button>
                </div>

                <div className="flex gap-2">
                    <Button variant="outline" onClick={handleSeed} title="Simulate Pro Career Data">
                        <Wand2 className="w-4 h-4 mr-2" /> Load Demo Data
                    </Button>

                    <Button onClick={() => setIsAddOpen(true)} className="font-bold">
                        <Plus className="w-4 h-4 mr-2" /> Add Contract
                    </Button>
                </div>
            </div>

            <Dialog open={!!viewingContract} onOpenChange={(open) => !open && setViewingContract(null)}>
                <DialogContent className="max-w-4xl h-[80vh] flex flex-col p-0 overflow-hidden">
                    <div className="flex items-center justify-between p-4 border-b bg-muted/30">
                        <div>
                            <DialogTitle className="flex items-center gap-2">
                                <Shield className="w-4 h-4 text-green-600" />
                                Secure Document Viewer
                            </DialogTitle>
                            <DialogDescription className="text-xs">
                                {viewingContract?.title} • {viewingContract?.organization}
                            </DialogDescription>
                        </div>
                        <div className="flex gap-2">
                            <Button variant="outline" size="sm" onClick={handleDownload}>
                                <Download className="w-4 h-4 mr-2" /> Download
                            </Button>
                            <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 bg-green-500/10 text-green-700 text-[10px] font-bold uppercase rounded border border-green-500/20">
                                <Shield className="w-3 h-3" /> Encrypted
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 bg-slate-50 relative overflow-y-auto p-8 flex flex-col items-center">
                        {/* Mock PDF Page */}
                        <div className="bg-white shadow-xl shadow-slate-200 w-full max-w-[800px] min-h-[1000px] p-12 text-slate-800 relative">
                            {/* Watermark */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none select-none">
                                <p className="text-[120px] font-black -rotate-45">CONFIDENTIAL</p>
                            </div>

                            {/* Header */}
                            <div className="border-b-2 border-slate-900 pb-8 mb-8 flex justify-between items-start">
                                <div>
                                    <h1 className="text-3xl font-serif font-bold mb-2">Service Agreement</h1>
                                    <p className="text-slate-500 font-mono text-sm">REF: {viewingContract?.id.substring(0, 8).toUpperCase()}</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-bold text-lg">{viewingContract?.organization}</p>
                                    <p className="text-sm text-slate-500">{new Date().getFullYear()} Official Contract</p>
                                </div>
                            </div>

                            {/* Body Mock Content */}
                            <div className="space-y-6 font-serif leading-relaxed text-justify opacity-80">
                                <p>
                                    <strong>THIS AGREEMENT</strong> is made on this {viewingContract?.start_date} by and between
                                    <strong> {viewingContract?.organization}</strong> ("The Organization") and
                                    <strong> The Athlete</strong> ("The Provider").
                                </p>
                                <p>
                                    <strong>WHEREAS</strong>, the Organization desires to engage the services of the Athlete for
                                    professional representation and performance as detailed in Schedule A; and
                                </p>
                                <p>
                                    <strong>NOW, THEREFORE</strong>, in consideration of the mutual covenants contained herein,
                                    and for other good and valuable consideration, the receipt and sufficiency of which is hereby
                                    acknowledged, the parties agree as follows:
                                </p>

                                <div className="my-8 p-6 bg-slate-50 border border-slate-200 rounded">
                                    <h3 className="font-bold font-sans mb-4 text-sm uppercase tracking-wide text-slate-400">Key Terms Summary</h3>
                                    <div className="grid grid-cols-2 gap-4 text-sm font-sans">
                                        <div>
                                            <p className="text-slate-400">Total Value</p>
                                            <p className="font-bold">{convertAndFormat(viewingContract?.value_amount, viewingContract?.currency)}</p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Effective Date</p>
                                            <p className="font-bold">{viewingContract?.start_date}</p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Duration</p>
                                            <p className="font-bold">{viewingContract?.end_date ? "Fixed Term" : "Indefinite"}</p>
                                        </div>
                                        <div>
                                            <p className="text-slate-400">Status</p>
                                            <p className="font-bold uppercase">{viewingContract?.status}</p>
                                        </div>
                                    </div>
                                </div>

                                <p>
                                    1. <strong>SCOPE OF SERVICES</strong>. The Athlete shall perform at the highest professional level
                                    during all scheduled events, training sessions, and promotional activities as reasonably requested
                                    by the Organization.
                                </p>
                                <p>
                                    2. <strong>COMPENSATION</strong>. The Organization shall pay the Athlete the total sum of
                                    {convertAndFormat(viewingContract?.value_amount, viewingContract?.currency)}, payable in accordance
                                    with the schedule set forth in Exhibit B.
                                </p>
                                <p>
                                    3. <strong>CONFIDENTIALITY</strong>. Both parties agree to maintain the confidentiality of the
                                    terms of this Agreement and any proprietary information shared during the term.
                                </p>
                                <p className="text-slate-300 select-none">
                                    [...Remaining 15 pages redacted for preview...]
                                </p>
                            </div>

                            {/* Footer */}
                            <div className="mt-20 pt-8 border-t border-slate-200 flex justify-between text-sm font-mono text-slate-400">
                                <p>Page 1 of 18</p>
                                <p>Electronically Signed via Athlete Forge SafeSign™</p>
                            </div>
                        </div>
                    </div>
                </DialogContent>
            </Dialog>

            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Add New Contract</DialogTitle>
                        <DialogDescription>Securely log a new professional agreement.</DialogDescription>
                    </DialogHeader>
                    <form onSubmit={handleAddContract} className="space-y-4 py-2">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="col-span-2">
                                <Label className="mb-2 block">Upload Contract (PDF)</Label>
                                <div className={cn(
                                    "border-2 border-dashed rounded-xl p-6 flex flex-col items-center justify-center text-center transition-colors relative overflow-hidden",
                                    isScanning ? "border-primary bg-primary/5 cursor-wait" :
                                        selectedFile ? "border-green-500/50 bg-green-500/5" :
                                            "border-muted hover:border-primary/50 hover:bg-muted/50 cursor-pointer"
                                )}>
                                    {/* File Input kept for logic but hidden/managed */}
                                    <Input
                                        id="contract-file-upload"
                                        type="file"
                                        name="file"
                                        accept=".pdf,.doc,.docx"
                                        className={cn("absolute inset-0 opacity-0 z-50", selectedFile ? "hidden" : "cursor-pointer")}
                                        onChange={handleFileUpload}
                                    />

                                    <label htmlFor="contract-file-upload" className="w-full h-full flex flex-col items-center justify-center pointer-events-none">
                                        {isScanning ? (
                                            <div className="flex flex-col items-center animate-pulse">
                                                <Wand2 className="w-8 h-8 text-primary mb-2 animate-spin" />
                                                <p className="font-bold text-primary">AI Analyzing...</p>
                                                <p className="text-xs text-muted-foreground">Extracting dates & value</p>
                                            </div>
                                        ) : selectedFile ? (
                                            <div className="flex items-center justify-between w-full px-2 pointer-events-auto">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2 bg-green-500 text-white rounded-lg">
                                                        <FileText className="w-5 h-5" />
                                                    </div>
                                                    <div className="text-left">
                                                        <p className="font-bold text-sm truncate max-w-[200px]">{selectedFile.name}</p>
                                                        <p className="text-xs text-green-600 font-medium">Ready to Upload</p>
                                                    </div>
                                                </div>
                                                <Button
                                                    size="sm"
                                                    variant="ghost"
                                                    className="text-red-500 hover:text-red-600 hover:bg-red-50 z-50 relative"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        e.stopPropagation(); // Stop propagation to avoid triggering input
                                                        setSelectedFile(null);
                                                    }}
                                                >
                                                    <Trash2 className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        ) : (
                                            <>
                                                <Download className="w-8 h-8 text-muted-foreground mb-2 rotate-180" />
                                                <p className="font-medium text-sm">Drop PDF here or click to upload</p>
                                                <p className="text-xs text-muted-foreground">Auto-extracts dates to Calendar</p>
                                            </>
                                        )}
                                    </label>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label>Organization (Team/Brand)</Label>
                                <Input name="organization" placeholder="e.g. Real Madrid" required />
                            </div>
                            <div className="space-y-2">
                                <Label>Contract Title</Label>
                                <Input name="title" placeholder="e.g. 2024 Season" required />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Start Date</Label>
                                <Input type="date" name="start_date" required />
                            </div>
                            <div className="space-y-2">
                                <Label>End Date</Label>
                                <Input type="date" name="end_date" />
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label>Value</Label>
                                <Input type="number" name="value_amount" placeholder="0.00" required />
                            </div>
                            <div className="space-y-2">
                                <Label>Type</Label>
                                <Select name="type" defaultValue="professional">
                                    <SelectTrigger><SelectValue /></SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="professional">Professional</SelectItem>
                                        <SelectItem value="sponsorship">Sponsorship</SelectItem>
                                        <SelectItem value="endorsement">Endorsement</SelectItem>
                                        <SelectItem value="collaboration">Collaboration</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label>Status</Label>
                            <Select name="status" defaultValue="active">
                                <SelectTrigger><SelectValue /></SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="active">Active</SelectItem>
                                    <SelectItem value="pending">Pending</SelectItem>
                                    <SelectItem value="completed">Completed</SelectItem>
                                    <SelectItem value="expired">Expired</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>

                        <DialogFooter>
                            <Button type="submit" disabled={isSubmitting}>
                                {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : "Save Contract"}
                            </Button>
                        </DialogFooter>
                    </form>
                </DialogContent>
            </Dialog>


            {/* Overview Tab */}
            {
                activeTab === 'overview' && (
                    <div className="space-y-6 animate-in fade-in">
                        {/* Top Grid: Market Value & Current Status */}
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                            {/* Market Value Chart Card */}
                            <div className="lg:col-span-2 bg-card border rounded-2xl shadow-xl overflow-hidden flex flex-col min-h-[400px]">
                                <div className="p-6 border-b flex items-center justify-between">
                                    <div>
                                        <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
                                            <TrendingUp className="w-5 h-5 text-primary" />
                                            Contract Value Over Time
                                        </h2>
                                        <p className="text-muted-foreground text-sm">Based on your logged agreements.</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider mb-1">Total Active Value</p>
                                        <p className="text-3xl font-black tracking-tighter text-primary">
                                            {convertAndFormat(totalValue, currency)}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex-1 w-full bg-gradient-to-b from-card to-muted/20 p-4">
                                    {chartData.length > 0 ? (
                                        <ResponsiveContainer width="100%" height="100%">
                                            <AreaChart data={chartData} margin={{ top: 20, right: 20, left: 0, bottom: 0 }}>
                                                <defs>
                                                    <linearGradient id="valueGradient" x1="0" y1="0" x2="0" y2="1">
                                                        <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3} />
                                                        <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0} />
                                                    </linearGradient>
                                                </defs>
                                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                                                <XAxis dataKey="year" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                                                <Tooltip contentStyle={{ borderRadius: '8px', border: 'none' }} />
                                                <Area type="monotone" dataKey="value" stroke="hsl(var(--primary))" fill="url(#valueGradient)" strokeWidth={3} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    ) : (
                                        <div className="h-full flex flex-col items-center justify-center text-muted-foreground">
                                            <FileText className="w-12 h-12 mb-4 opacity-50" />
                                            <p>No data yet. Add a contract to see analytics.</p>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Right Column: Representation & Stats */}
                            <div className="space-y-6">
                                {/* Quick Stats */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-card border rounded-2xl p-4 flex flex-col justify-center items-center text-center">
                                        <DollarSign className="w-8 h-8 text-green-500 mb-2 bg-green-500/10 p-1.5 rounded-lg" />
                                        <p className="text-xl font-black truncate w-full">{convertAndFormat(totalValue, currency)}</p>
                                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Total Value</p>
                                    </div>
                                    <div className="bg-card border rounded-2xl p-4 flex flex-col justify-center items-center text-center">
                                        <Briefcase className="w-8 h-8 text-purple-500 mb-2 bg-purple-500/10 p-1.5 rounded-lg" />
                                        <p className="text-xl font-black">{activeContractsCount}</p>
                                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Active Contracts</p>
                                    </div>
                                </div>

                                {/* Placeholder for Agent Info (Could be made dynamic later) */}
                                <div className="bg-card border rounded-2xl shadow-sm p-6 text-center">
                                    <div className="w-16 h-16 bg-muted rounded-full mx-auto mb-3 overflow-hidden">
                                        <img src="https://ui.shadcn.com/avatars/02.png" alt="Agent" className="w-full h-full object-cover" />
                                    </div>
                                    <h3 className="font-bold">Representation</h3>
                                    <p className="text-sm text-muted-foreground mb-4">You can link your agent here.</p>
                                    <Button variant="outline" className="w-full" disabled>Link Agent (Coming Soon)</Button>
                                </div>
                            </div>
                        </div>

                        {/* Bottom Section: Contract List */}
                        <div className="bg-card border rounded-2xl shadow-xl overflow-hidden">
                            <div className="p-6 border-b flex items-center justify-between">
                                <h2 className="text-xl font-black tracking-tight flex items-center gap-2">
                                    <FileText className="w-5 h-5 text-primary" />
                                    Contract List
                                </h2>
                            </div>

                            <div className="divide-y relative min-h-[100px]">
                                {isLoading ? (
                                    <div className="absolute inset-0 flex items-center justify-center bg-background/50 z-10">
                                        <Loader2 className="w-8 h-8 animate-spin text-primary" />
                                    </div>
                                ) : contracts.length > 0 ? (
                                    contracts.map((contract) => <ContractCard key={contract.id} contract={contract} />)
                                ) : (
                                    <div className="p-8 text-center text-muted-foreground">
                                        No contracts found. Click "Add Contract" to start.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )
            }

            {/* Vault Tab (Just reuse list for now, or file view later) */}
            {
                activeTab === 'vault' && (
                    <div className="space-y-6 animate-in fade-in">
                        <div
                            onClick={() => setIsAddOpen(true)}
                            className="border-2 border-dashed border-muted-foreground/25 rounded-3xl p-10 flex flex-col items-center justify-center text-center hover:bg-muted/50 transition-colors cursor-pointer group"
                        >
                            <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Download className="w-8 h-8 rotate-180" />
                            </div>
                            <h3 className="text-lg font-black mb-2">Upload Documents</h3>
                            <p className="text-muted-foreground text-sm max-w-sm">
                                Click here to upload a new PDF contract to your secure vault.
                            </p>
                        </div>

                        <div className="bg-card border rounded-2xl shadow-xl overflow-hidden">
                            <div className="p-6 border-b">
                                <h2 className="text-xl font-black">Secure Vault</h2>
                            </div>
                            <div className="divide-y">
                                {contracts.map(c => (
                                    <div key={c.id} className="p-4 flex items-center justify-between hover:bg-muted/30">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-blue-500/10 text-blue-500 p-2 rounded-lg">
                                                <FileText className="w-4 h-4" />
                                            </div>
                                            <div>
                                                <p className="font-bold text-sm">{c.title}</p>
                                                <p className="text-xs text-muted-foreground">{c.organization}</p>
                                            </div>
                                        </div>
                                        <div className="text-xs text-muted-foreground">
                                            {c.file_url ? (
                                                <Button
                                                    variant="link"
                                                    className="text-primary h-auto p-0 font-bold"
                                                    onClick={() => setViewingContract(c)}
                                                >
                                                    View Document
                                                </Button>
                                            ) : "No File Uploaded"}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )
            }

        </div >
    );
}
