"use client";

import { DocumentVault } from "@/features/forge/components/document-vault";
import { Shield, Lock, FilePlus, Filter, Search } from "lucide-react";

export default function VaultPage() {
    return (
        <div className="max-w-7xl mx-auto space-y-8">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <Shield className="w-8 h-8 text-emerald-500" />
                        The Vault
                    </h1>
                    <p className="text-muted-foreground">Secure storage for your sensitive contracts, medical records, and financial documents.</p>
                </div>
                <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold text-sm flex items-center gap-2 hover:bg-primary/90 transition-colors shadow-lg">
                    <FilePlus className="w-4 h-4" />
                    Upload Document
                </button>
            </div>

            <div className="grid lg:grid-cols-4 gap-8">
                {/* Sidebar / Filters */}
                <div className="lg:col-span-1 space-y-6">
                    <div className="bg-card border rounded-2xl p-6 shadow-sm">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <Filter className="w-4 h-4" /> Filters
                        </h3>
                        <div className="space-y-2">
                            {['All Documents', 'Contracts', 'Medical', 'Financial', 'Legal'].map(filter => (
                                <button key={filter} className="w-full text-left px-3 py-2 rounded-lg text-sm hover:bg-muted transition-colors font-medium text-muted-foreground hover:text-foreground">
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="bg-emerald-500/5 border border-emerald-500/20 rounded-2xl p-6">
                        <div className="flex items-center gap-2 text-emerald-600 mb-2">
                            <Lock className="w-4 h-4" />
                            <span className="font-bold text-sm">Security Status</span>
                        </div>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Your vault is encrypted with AES-256 bit encryption. Access is strictly logged and monitored.
                        </p>
                        <div className="mt-4 flex items-center gap-2 text-xs font-bold text-emerald-600">
                            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                            System Secure
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Search Bar */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="text"
                            placeholder="Search documents by name, type, or date..."
                            className="w-full bg-background border rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 transition-shadow shadow-sm"
                        />
                    </div>

                    {/* Document List */}
                    <div className="bg-card border rounded-2xl p-6 shadow-sm min-h-[500px]">
                        <h2 className="text-lg font-bold mb-6">Recent Files</h2>
                        <DocumentVault />
                    </div>
                </div>
            </div>
        </div>
    );
}
