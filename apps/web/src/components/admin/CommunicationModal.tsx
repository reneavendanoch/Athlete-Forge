"use client";

import { useState, useEffect } from "react";
import { X, Send, Mail } from "lucide-react";
import { CommunicationTemplate, getCommunicationTemplates, sendAdminMessage } from "@/app/actions/admin-communication";

interface CommunicationModalProps {
    recipient: {
        id: string;
        name: string;
        email?: string;
    };
    onClose: () => void;
    onSend: () => void;
}

export function CommunicationModal({ recipient, onClose, onSend }: CommunicationModalProps) {
    const [templates, setTemplates] = useState<CommunicationTemplate[]>([]);
    const [selectedTemplateId, setSelectedTemplateId] = useState("general");

    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [isSending, setIsSending] = useState(false);

    useEffect(() => {
        const loadTemplates = async () => {
            const data = await getCommunicationTemplates();
            setTemplates(data);
            // Default to general or first
            const defaultTemplate = data.find(t => t.id === 'general') || data[0];
            if (defaultTemplate) {
                applyTemplate(defaultTemplate);
            }
        };
        loadTemplates();
    }, []);

    const applyTemplate = (template: CommunicationTemplate) => {
        setSubject(template.subject);
        setMessage(template.body.replace('{{name}}', recipient.name));
    };

    const handleTemplateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const templateId = e.target.value;
        setSelectedTemplateId(templateId);
        const template = templates.find(t => t.id === templateId);
        if (template) {
            applyTemplate(template);
        }
    };

    const handleSend = async () => {
        if (!subject || !message) return;

        setIsSending(true);
        try {
            const res = await sendAdminMessage(recipient.id, subject, message);
            if (res.success) {
                onSend();
            } else {
                alert("Failed to send message");
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred");
        } finally {
            setIsSending(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-card border border-border w-full max-w-lg rounded-xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]">
                {/* Header */}
                <div className="p-4 border-b border-border flex items-center justify-between bg-muted/30">
                    <div className="flex items-center gap-2">
                        <div className="p-2 bg-primary/10 rounded-full text-primary">
                            <Mail className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold">New Message</h3>
                            <p className="text-xs text-muted-foreground font-medium">To: <span className="text-foreground">{recipient.name}</span></p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-1 hover:bg-muted rounded-full transition-colors">
                        <X className="w-5 h-5 text-muted-foreground" />
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 space-y-4 overflow-y-auto">
                    {/* Template Selector */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Template</label>
                        <select
                            value={selectedTemplateId}
                            onChange={handleTemplateChange}
                            className="w-full bg-background border border-border rounded-lg p-2.5 text-sm"
                        >
                            {templates.map(t => (
                                <option key={t.id} value={t.id}>{t.label}</option>
                            ))}
                        </select>
                    </div>

                    {/* Subject */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Subject</label>
                        <input
                            type="text"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="w-full bg-background border border-border rounded-lg p-2.5 text-sm font-medium"
                            placeholder="Enter subject..."
                        />
                    </div>

                    {/* Message */}
                    <div className="space-y-1.5">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Message Body</label>
                        <textarea
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full h-48 bg-background border border-border rounded-lg p-3 text-sm resize-none"
                            placeholder="Write your message..."
                        />
                    </div>
                </div>

                {/* Footer */}
                <div className="p-4 border-t border-border bg-muted/30 flex justify-end gap-2">
                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors"
                    >
                        Cancel
                    </button>
                    <button
                        onClick={handleSend}
                        disabled={isSending || !subject || !message}
                        className="flex items-center gap-2 px-6 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-bold hover:opacity-90 transition-opacity disabled:opacity-50"
                    >
                        {isSending ? (
                            "Sending..."
                        ) : (
                            <>
                                <Send className="w-4 h-4" /> Send Message
                            </>
                        )}
                    </button>
                </div>
            </div>
        </div>
    );
}
