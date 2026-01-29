import { useState } from "react";
import { X, Upload, Plus } from "lucide-react";
import { MarketplaceAdUnit } from "./marketplace-ad-unit";
import { AdCampaign } from "../data/mock-ads";

interface AdManagerModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSave: (ad: AdCampaign) => void;
}

export function AdManagerModal({ isOpen, onClose, onSave }: AdManagerModalProps) {
    const [formData, setFormData] = useState<Partial<AdCampaign>>({
        brandName: "",
        title: "",
        description: "",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=400",
        ctaText: "Learn More",
        ctaLink: "#",
        type: "native",
        tags: ["Sponsored"]
    });

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({
            id: `ad-${Date.now()}`,
            ...formData
        } as AdCampaign);
        onClose();
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in">
            <div className="bg-[#111827] border border-white/10 rounded-2xl w-full max-w-4xl overflow-hidden shadow-2xl flex flex-col md:flex-row h-[80vh] md:h-auto">

                {/* Left: Form */}
                <div className="flex-1 p-6 md:p-8 overflow-y-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-2xl font-black text-white">Ad Manager</h2>
                        <button onClick={onClose} className="md:hidden text-white/40">
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-white/60">Brand Name</label>
                                <input
                                    type="text"
                                    value={formData.brandName}
                                    onChange={e => setFormData({ ...formData, brandName: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                                    placeholder="e.g. Nike"
                                    required
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-white/60">Badge Label</label>
                                <input
                                    type="text"
                                    value={formData.tags?.[0] || ""}
                                    onChange={e => setFormData({ ...formData, tags: [e.target.value] })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                                    placeholder="e.g. Sponsored"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-white/60">Headline</label>
                            <input
                                type="text"
                                value={formData.title}
                                onChange={e => setFormData({ ...formData, title: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                                placeholder="Main ad title"
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-white/60">Description</label>
                            <textarea
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none h-24 resize-none"
                                placeholder="Ad copy text..."
                                required
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-xs font-bold uppercase text-white/60">Image URL</label>
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={formData.image}
                                    onChange={e => setFormData({ ...formData, image: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none text-sm font-mono"
                                    placeholder="https://..."
                                    required
                                />
                                <button type="button" className="p-2 bg-white/5 border border-white/10 rounded-lg text-white/60 hover:text-white">
                                    <Upload className="w-5 h-5" />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-white/60">CTA Text</label>
                                <input
                                    type="text"
                                    value={formData.ctaText}
                                    onChange={e => setFormData({ ...formData, ctaText: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                                    placeholder="Learn More"
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase text-white/60">Target URL</label>
                                <input
                                    type="text"
                                    value={formData.ctaLink}
                                    onChange={e => setFormData({ ...formData, ctaLink: e.target.value })}
                                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-white focus:border-indigo-500 outline-none"
                                    placeholder="https://..."
                                />
                            </div>
                        </div>

                        <div className="pt-4 flex gap-3">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-bold transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold transition-colors shadow-lg shadow-indigo-500/20 flex items-center justify-center gap-2"
                            >
                                <Plus className="w-5 h-5" />
                                Create Campaign
                            </button>
                        </div>
                    </form>
                </div>

                {/* Right: Preview */}
                <div className="w-full md:w-[400px] bg-black/40 border-l border-white/10 p-8 flex flex-col items-center justify-center relative">
                    <button
                        onClick={onClose}
                        className="absolute top-4 right-4 text-white/40 hover:text-white hidden md:block"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="mb-6 text-center">
                        <h3 className="text-white font-bold mb-1">Live Preview</h3>
                        <p className="text-xs text-white/40">This is how your ad will appear in the feed</p>
                    </div>

                    <div className="w-full max-w-[320px] aspect-[3/4]">
                        <MarketplaceAdUnit ad={formData as AdCampaign} />
                    </div>
                </div>
            </div>
        </div>
    );
}
