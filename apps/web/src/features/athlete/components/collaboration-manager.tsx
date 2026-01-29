"use client";

import { Handshake, Zap, ChevronRight, Info, CheckCircle, ShieldCheck, Mail, DollarSign, Calendar } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { BookingCalendar } from "./booking-calendar";

// Mock Express Offers (Pro Feature)
const EXPRESS_OFFERS = [
    {
        id: '1',
        title: "Social Post",
        description: "Dedicated post on Instagram feed + story.",
        price: 500,
        delivery: "3 Days",
        icon: Zap
    },
    {
        id: '2',
        title: "Product Review",
        description: "Unboxing & honest review video (TikTok/Reels).",
        price: 750,
        delivery: "5 Days",
        icon: ShieldCheck
    },
    {
        id: '3',
        title: "Brand Ambassador",
        description: "Monthly content + bio link (3 month min).",
        price: 2000,
        delivery: "Monthly",
        icon: Handshake,
        requiresScheduling: false
    },
    {
        id: '4',
        title: "Event Appearance",
        description: "2-hour appearance, meet & greet, or speaking.",
        price: 1500,
        delivery: "Local",
        icon: Calendar,
        requiresScheduling: true
    }
];

export function CollaborationManager({ athleteId }: { athleteId: string }) {
    const [step, setStep] = useState<'terms' | 'selection' | 'scheduling' | 'form'>('terms');
    const [selectedOffer, setSelectedOffer] = useState<string | null>(null);
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [budget, setBudget] = useState<number>(0);
    const [isBudgetValid, setIsBudgetValid] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // ... (keep state and handlers) ...
    // Mock "Athlete Settings" for filtering
    const MINIMUM_BUDGET = 250;
    const BLOCKED_CATEGORIES = ["Gambling", "Alcohol", "Tobacco"];

    const handleAcceptTerms = () => {
        setStep('selection');
    };

    const handleSelectOffer = (id: string) => {
        const offer = EXPRESS_OFFERS.find(o => o.id === id);
        setSelectedOffer(id);

        if (offer?.requiresScheduling) {
            setStep('scheduling');
        } else {
            setStep('form');
        }
    };

    const handleDateSelect = (date: Date) => {
        setSelectedDate(date);
    };

    const handleCustomInquiry = () => {
        setSelectedOffer(null);
        setStep('form');
    };

    const handleBudgetChange = (val: number) => {
        setBudget(val);
        // Simple "Pro" filter feedback
        if (val > 0 && val < MINIMUM_BUDGET) {
            setIsBudgetValid(false);
        } else {
            setIsBudgetValid(true);
        }
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setIsSubmitting(true);

        const formData = new FormData(e.currentTarget);
        const data = {
            athlete_id: athleteId,
            brand_name: formData.get('brand_name'),
            contact_email: formData.get('email'), // This name needs to match input name
            offer_amount: budget,
            message: formData.get('message'),
        };

        try {
            const res = await fetch('/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });

            if (res.ok) {
                alert("Proposal Sent Successfully!");
                // Reset or close modal logic could go here via callback
            } else {
                const err = await res.json();
                alert(`Error: ${err.error || 'Failed to send'}`);
            }
        } catch (error) {
            alert("Network error occurred.");
        } finally {
            setIsSubmitting(false);
        }
    };

    // ... (Keep render logic for steps 'terms', 'selection', 'scheduling')

    if (step === 'terms') {
        // ... (Keep existing JSX for terms)
        return (
            <div className="space-y-6 animate-in slide-in-from-right fade-in duration-300">
                <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex gap-3">
                    <Info className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                    <div className="space-y-1">
                        <h4 className="font-bold text-sm text-blue-600">Before we connect...</h4>
                        <p className="text-xs text-muted-foreground leading-relaxed">
                            Thanks for your interest! To ensure a great partnership, please review my collaboration guidelines.
                        </p>
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="font-bold text-lg flex items-center gap-2">
                        <ShieldCheck className="w-5 h-5 text-green-600" />
                        My Rules of Engagement
                    </h3>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-3 bg-card p-3 rounded-lg border">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                            <div className="text-sm">
                                <span className="font-bold block text-foreground">Authenticity First</span>
                                <span className="text-muted-foreground">I only promote products I actually use and believe in.</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3 bg-card p-3 rounded-lg border">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                            <div className="text-sm">
                                <span className="font-bold block text-foreground">No Conflicting Sponsors</span>
                                <span className="text-muted-foreground">Please check my existing partners (Nike, Gatorade) for conflicts.</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3 bg-card p-3 rounded-lg border">
                            <CheckCircle className="w-4 h-4 text-green-500 mt-1 shrink-0" />
                            <div className="text-sm">
                                <span className="font-bold block text-foreground">Restricted Categories</span>
                                <span className="text-muted-foreground">I do not work with: {BLOCKED_CATEGORIES.join(", ")}.</span>
                            </div>
                        </li>
                    </ul>
                </div>

                <button
                    onClick={handleAcceptTerms}
                    className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                    I Understand & Agree
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        );
    }

    if (step === 'selection') {
        // ... (Keep existing JSX for selection)
        return (
            <div className="space-y-6 animate-in slide-in-from-right fade-in duration-300">
                <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold">How would you like to work together?</h3>
                    <p className="text-sm text-muted-foreground">Choose an express option for faster turnaround or submit a custom proposal.</p>
                </div>

                <div className="grid gap-4">
                    {EXPRESS_OFFERS.map((offer) => (
                        <button
                            key={offer.id}
                            onClick={() => handleSelectOffer(offer.id)}
                            className="bg-card border-2 border-transparent hover:border-primary/50 text-left p-4 rounded-xl shadow-sm hover:shadow-md transition-all group relative overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 p-2 bg-primary/10 rounded-bl-xl">
                                <offer.icon className="w-4 h-4 text-primary" />
                            </div>
                            <div className="flex justify-between items-start mb-2">
                                <h4 className="font-bold text-lg">{offer.title}</h4>
                                <div className="font-mono font-bold text-primary">${offer.price}</div>
                            </div>
                            <p className="text-sm text-muted-foreground mb-3">{offer.description}</p>
                            <div className="text-xs font-medium bg-muted inline-block px-2 py-1 rounded">
                                Delivery: {offer.delivery}
                            </div>
                        </button>
                    ))}

                    <button
                        onClick={handleCustomInquiry}
                        className="bg-muted/30 border-2 border-dashed border-muted hover:border-foreground/20 p-4 rounded-xl text-center group transition-colors"
                    >
                        <Mail className="w-6 h-6 mx-auto mb-2 text-muted-foreground group-hover:text-foreground transition-colors" />
                        <h4 className="font-bold text-foreground">Custom Proposal</h4>
                        <p className="text-xs text-muted-foreground">For unique campaigns, events, or long-term partnerships.</p>
                    </button>
                </div>
            </div>
        );
    }

    if (step === 'scheduling') {
        // ... (Keep existing JSX for scheduling)
        return (
            <div className="space-y-6 animate-in slide-in-from-right fade-in duration-300">
                <div className="flex items-center gap-2 mb-2">
                    <button onClick={() => setStep('selection')} className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
                        <ChevronRight className="w-4 h-4 rotate-180" /> Back
                    </button>
                    <div className="h-4 w-px bg-border" />
                    <span className="text-sm font-bold">Pick a Date</span>
                </div>

                <div className="text-center space-y-2 mb-4">
                    <h3 className="text-xl font-bold">When is your event?</h3>
                    <p className="text-sm text-muted-foreground">Select a tentative date for the appearance. I'll confirm availability shortly.</p>
                </div>

                <BookingCalendar
                    selectedDate={selectedDate}
                    onSelectDate={handleDateSelect}
                />

                <button
                    onClick={() => setStep('form')}
                    disabled={!selectedDate}
                    className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Confirm Date & Continue
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-in slide-in-from-right fade-in duration-300">
            <div className="flex items-center gap-2 mb-4">
                <button onClick={() => setStep(selectedOffer && EXPRESS_OFFERS.find(o => o.id === selectedOffer)?.requiresScheduling ? 'scheduling' : 'selection')} className="text-sm text-muted-foreground hover:text-foreground flex items-center gap-1">
                    <ChevronRight className="w-4 h-4 rotate-180" /> Back
                </button>
                <div className="h-4 w-px bg-border" />
                <span className="text-sm font-bold">
                    {selectedOffer ? 'Express Checkout' : 'Custom Proposal'}
                </span>
            </div>

            <form className="space-y-4" onSubmit={handleSubmit}>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Brand Name</label>
                        <input name="brand_name" type="text" placeholder="Acme Corp" className="w-full p-3 rounded-xl border bg-background" required />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-muted-foreground">Contact Email</label>
                        <input name="email" type="email" placeholder="contact@brand.com" className="w-full p-3 rounded-xl border bg-background" required />
                    </div>
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Budget Range (USD)</label>
                    <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <input
                            type="number"
                            placeholder="e.g. 5000"
                            className={cn(
                                "w-full p-3 pl-9 rounded-xl border bg-background transition-colors",
                                !isBudgetValid ? "border-red-500 focus:ring-red-500" : ""
                            )}
                            onChange={(e) => handleBudgetChange(parseFloat(e.target.value))}
                            defaultValue={selectedOffer ? EXPRESS_OFFERS.find(o => o.id === selectedOffer)?.price : ''}
                            readOnly={!!selectedOffer}
                        />
                    </div>
                    {!isBudgetValid && (
                        <p className="text-xs text-red-500 font-medium animate-in slide-in-from-top-1">
                            Note: This budget is below my typical engagement range ({MINIMUM_BUDGET}+).
                        </p>
                    )}
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold uppercase text-muted-foreground">Campaign Details</label>
                    <textarea
                        name="message"
                        className="w-full p-3 rounded-xl border bg-background min-h-[120px]"
                        placeholder={selectedDate ? `Event details for ${selectedDate.toLocaleDateString()}...` : "Tell me about your goals, timelines, and creative vision..."}
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:opacity-90 transition-opacity flex items-center justify-center gap-2 disabled:opacity-50"
                >
                    <Mail className="w-4 h-4" />
                    {isSubmitting ? 'Sending...' : (selectedOffer ? 'Request Booking' : 'Send Proposal')}
                </button>
            </form>
        </div>
    );
}
