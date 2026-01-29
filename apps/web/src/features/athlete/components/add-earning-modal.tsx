"use client";

import { useActionState, useState, useEffect } from "react";
import { addEarning } from "@/app/dashboard/actions";
import { DollarSign, Calendar, Tag, FileText, Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";

const initialState = {
    message: "",
    error: "",
    success: false
};

export function AddEarningModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [state, formAction, isPending] = useActionState(addEarning, initialState);

    // Auto-close on success
    useEffect(() => {
        if (state.success) {
            const t = setTimeout(() => {
                onClose();
            }, 1000);
            return () => clearTimeout(t);
        }
    }, [state.success, onClose]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-card border text-card-foreground p-6 rounded-2xl shadow-xl w-full max-w-md animate-in zoom-in-95">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <DollarSign className="w-5 h-5 text-primary" />
                        Log Revenue
                    </h3>
                    <button onClick={onClose}><X className="w-5 h-5 text-muted-foreground" /></button>
                </div>

                <form action={formAction} className="space-y-4">
                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Amount</label>
                        <div className="relative">
                            <span className="absolute left-3 top-2.5 text-muted-foreground">$</span>
                            <input
                                name="amount"
                                type="number"
                                step="0.01"
                                required
                                className="w-full bg-background border rounded-xl py-2 pl-7 pr-4 focus:ring-2 ring-primary outline-none"
                                placeholder="0.00"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Category</label>
                            <div className="relative">
                                <Tag className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                                <select
                                    name="category"
                                    className="w-full bg-background border rounded-xl py-2 pl-9 pr-4 appearance-none focus:ring-2 ring-primary outline-none"
                                >
                                    <option value="salary">Salary</option>
                                    <option value="sponsorship">Sponsorship</option>
                                    <option value="content">Content</option>
                                    <option value="prize">Prize Money</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Date</label>
                            <div className="relative">
                                <input
                                    name="date"
                                    type="date"
                                    required
                                    className="w-full bg-background border rounded-xl py-2 px-3 focus:ring-2 ring-primary outline-none"
                                    defaultValue={new Date().toISOString().split('T')[0]}
                                    suppressHydrationWarning
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="text-xs font-bold uppercase text-muted-foreground mb-1 block">Description</label>
                        <div className="relative">
                            <FileText className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
                            <textarea
                                name="description"
                                className="w-full bg-background border rounded-xl py-2 pl-9 pr-4 focus:ring-2 ring-primary outline-none min-h-[80px]"
                                placeholder="Details..."
                            />
                        </div>
                    </div>

                    {state.error && <p className="text-red-500 text-sm bg-red-500/10 p-2 rounded">{state.error}</p>}
                    {state.success && <p className="text-green-500 text-sm bg-green-500/10 p-2 rounded">Saved successfully!</p>}

                    <button
                        type="submit"
                        disabled={isPending || state.success}
                        className={cn(
                            "w-full font-bold py-3 rounded-xl flex items-center justify-center gap-2 transition-all",
                            state.success ? "bg-green-500 text-white" : "bg-primary text-primary-foreground hover:bg-primary/90"
                        )}
                    >
                        {isPending ? "Saving..." : state.success ? "Done" : "Add Record"}
                    </button>
                </form>
            </div>
        </div>
    );
}
