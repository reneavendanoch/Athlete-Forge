"use client";

import { useState } from "react";
import { Upload, X, Image as ImageIcon, Video, Music, Mic, Film, Globe, Lock, Users } from "lucide-react";
import { cn } from "@/lib/utils";

export function ContentUploader() {
    const [dragActive, setDragActive] = useState(false);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [contentType, setContentType] = useState<"post" | "story">("post");
    const [visibility, setVisibility] = useState<"public" | "connections" | "private">("public");

    const handleDrag = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        if (e.type === "dragenter" || e.type === "dragover") {
            setDragActive(true);
        } else if (e.type === "dragleave") {
            setDragActive(false);
        }
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setDragActive(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            handleFile(e.dataTransfer.files[0]);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        e.preventDefault();
        if (e.target.files && e.target.files[0]) {
            handleFile(e.target.files[0]);
        }
    };

    const handleFile = (file: File) => {
        setSelectedFile(file);
        const url = URL.createObjectURL(file);
        setPreviewUrl(url);
    };

    const clearFile = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center gap-4 bg-muted/30 p-1 rounded-lg w-fit border">
                <button
                    onClick={() => setContentType("post")}
                    className={cn(
                        "px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                        contentType === "post" ? "bg-background text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"
                    )}
                >
                    <ImageIcon className="w-4 h-4" /> New Post
                </button>
                <button
                    onClick={() => setContentType("story")}
                    className={cn(
                        "px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2",
                        contentType === "story" ? "bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-sm" : "text-muted-foreground hover:text-foreground"
                    )}
                >
                    <div className={cn("w-4 h-4 rounded-full border-2 border-current", contentType !== "story" && "border-muted-foreground")} />
                    Add Story
                </button>
            </div>

            <div
                className={cn(
                    "relative h-64 border-2 border-dashed rounded-xl flex flex-col items-center justify-center transition-colors",
                    dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25 hover:border-primary/50",
                    previewUrl ? "border-transparent" : ""
                )}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
            >
                <input
                    type="file"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    onChange={handleChange}
                    accept="image/*,video/*"
                />

                {previewUrl ? (
                    <div className="relative w-full h-full rounded-xl overflow-hidden group">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={previewUrl} alt="Preview" className="w-full h-full object-cover" />
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                e.preventDefault(); // Stop creating a new file dialog
                                clearFile();
                            }}
                            className="absolute top-2 right-2 p-2 bg-black/50 text-white rounded-full hover:bg-red-500 transition-colors z-30"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                ) : (
                    <div className="text-center space-y-2 pointer-events-none">
                        <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-2">
                            <Upload className="w-6 h-6 text-muted-foreground" />
                        </div>
                        <p className="font-medium">Drag and drop or click to upload</p>
                        <p className="text-xs text-muted-foreground uppercase tracking-wider">
                            Images, Videos, or Audio
                        </p>
                    </div>
                )}
            </div>

            <div className="space-y-4">
                <div>
                    <label className="text-sm font-medium mb-1.5 block">Caption</label>
                    <textarea
                        className="flex min-h-[100px] w-full rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Write something engaging..."
                    />
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm font-medium mb-1.5 block">Category</label>
                        <select className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50">
                            <option>Training</option>
                            <option>Lifestyle</option>
                            <option>Gameday</option>
                            <option>Sponsorship</option>
                        </select>
                    </div>
                    <div>
                        <label className="text-sm font-medium mb-1.5 block">Visibility</label>
                        <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-md border">
                            <button
                                onClick={() => setVisibility("public")}
                                className={cn("flex-1 text-xs py-1.5 rounded flex items-center justify-center gap-1 transition-colors", visibility === "public" ? "bg-background shadow-sm" : "hover:bg-background/50")}
                            >
                                <Globe className="w-3 h-3" /> Public
                            </button>
                            <button
                                onClick={() => setVisibility("connections")}
                                className={cn("flex-1 text-xs py-1.5 rounded flex items-center justify-center gap-1 transition-colors", visibility === "connections" ? "bg-background shadow-sm" : "hover:bg-background/50")}
                            >
                                <Users className="w-3 h-3" /> Connects
                            </button>
                            <button
                                onClick={() => setVisibility("private")}
                                className={cn("flex-1 text-xs py-1.5 rounded flex items-center justify-center gap-1 transition-colors", visibility === "private" ? "bg-background shadow-sm" : "hover:bg-background/50")}
                            >
                                <Lock className="w-3 h-3" /> Private
                            </button>
                        </div>
                    </div>
                </div>

                <div className="pt-4 flex items-center justify-end gap-3">
                    <button className="text-sm font-medium text-muted-foreground hover:text-foreground">
                        Drafts
                    </button>
                    <button className="bg-primary text-primary-foreground px-8 py-2.5 rounded-lg font-bold hover:bg-primary/90 transition-all shadow-lg hover:shadow-primary/25">
                        Publish {contentType === "story" ? "Story" : "Post"}
                    </button>
                </div>
            </div>
        </div>
    );
}
