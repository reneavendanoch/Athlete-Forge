"use client";

import { Check, User, Briefcase, Building2, TrendingUp } from "lucide-react";

export function PlatformPricing() {
    return (
        <section id="pricing" className="py-24 relative overflow-hidden">
            <div className="container px-4 md:px-6 mx-auto relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-4">Choose Your Forge Tier</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Whether you are building your legacy or scouting the next star, we have a plan for you.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {/* Athlete Tier */}
                    <PricingCard
                        title="Athletes"
                        price="Free / $9.99"
                        period="per month"
                        icon={User}
                        description="For players ready to level up."
                        features={[
                            "Create Profile Channel",
                            "Log Training Data",
                            "Free Forever Tier",
                            "Premium: Global Visibility",
                            "Premium: Adv. Analytics"
                        ]}
                    />

                    {/* Agent Tier */}
                    <PricingCard
                        title="Agents & Academies"
                        price="$49 - $499"
                        period="per month"
                        icon={Briefcase}
                        highlight
                        description="Professional scouting tools."
                        features={[
                            "Access Scouting Engine",
                            "View Medical Reports",
                            "Contact Athletes",
                            "Contract Management",
                            "Multi-Seat Dashboard"
                        ]}
                    />

                    {/* Club Tier */}
                    <PricingCard
                        title="Clubs & Federations"
                        price="$199 - $1999"
                        period="per month"
                        icon={Building2}
                        description="Enterprise roster management."
                        features={[
                            "Full League Scouting",
                            "White-Label Portal",
                            "API Access",
                            "Dedicated Account Mgr",
                            "Priority Verified Badge"
                        ]}
                    />

                    {/* Transaction Tier */}
                    <div className="flex flex-col p-6 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl border border-primary/20 shadow-sm relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-4 opacity-10">
                            <TrendingUp className="w-24 h-24" />
                        </div>
                        <div className="w-12 h-12 bg-primary/20 rounded-xl flex items-center justify-center mb-4 text-primary">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <h3 className="font-bold text-xl mb-2">Deal Flow</h3>
                        <div className="mb-4">
                            <span className="text-3xl font-extrabold">3-5%</span>
                            <span className="text-muted-foreground text-sm font-medium ml-1">Success Fee</span>
                        </div>
                        <p className="text-sm text-foreground/80 mb-6 font-medium">
                            We align with your success. Only pay when values acts are signed.
                        </p>
                        <ul className="space-y-3 mb-8 flex-1">
                            <li className="flex items-start gap-2 text-sm">
                                <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                <span className="text-muted-foreground">Digital Contract Escrow</span>
                            </li>
                            <li className="flex items-start gap-2 text-sm">
                                <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                <span className="text-muted-foreground">Automated Payments</span>
                            </li>
                            <li className="flex items-start gap-2 text-sm">
                                <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                                <span className="text-muted-foreground">Compliance Checks</span>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Internal Revenue Projection Hint (Hidden in Prod usually, but user asked for it) */}
                <div className="mt-16 p-8 bg-muted/30 rounded-3xl border border-dashed border-muted text-center max-w-3xl mx-auto">
                    <h4 className="font-bold text-sm uppercase tracking-wider text-muted-foreground mb-4">Projected Ecosystem Value (2026)</h4>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                        <div>
                            <div className="font-black text-xl">$5M+</div>
                            <div className="text-muted-foreground">Athlete ARR</div>
                        </div>
                        <div>
                            <div className="font-black text-xl">$2-5M</div>
                            <div className="text-muted-foreground">Agent ARR</div>
                        </div>
                        <div>
                            <div className="font-black text-xl">$3-10M</div>
                            <div className="text-muted-foreground">Club ARR</div>
                        </div>
                        <div>
                            <div className="font-black text-xl">High Upside</div>
                            <div className="text-muted-foreground">Deal Fees</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

function PricingCard({ title, price, period, features, icon: Icon, highlight, description }: any) {
    return (
        <div className={`p-6 rounded-2xl border flex flex-col ${highlight ? 'bg-card shadow-lg border-primary/40 relative' : 'bg-card/50 shadow-sm'}`}>
            {highlight && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                    Recommended
                </div>
            )}
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${highlight ? 'bg-primary text-primary-foreground' : 'bg-muted text-foreground'}`}>
                <Icon className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-xl mb-2">{title}</h3>
            <p className="text-sm text-muted-foreground mb-4 h-10">{description}</p>
            <div className="mb-6">
                <div className="text-2xl font-extrabold">{price}</div>
                <div className="text-xs text-muted-foreground font-medium">{period}</div>
            </div>
            <ul className="space-y-3 mb-8 flex-1">
                {features.map((feat: string, i: number) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                        <Check className={`w-4 h-4 mt-0.5 shrink-0 ${highlight ? 'text-primary' : 'text-muted-foreground'}`} />
                        <span className="text-muted-foreground">{feat}</span>
                    </li>
                ))}
            </ul>
            <button className={`w-full py-2.5 rounded-lg text-sm font-bold transition-colors ${highlight ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-muted hover:bg-muted/80 text-foreground'}`}>
                Get Started
            </button>
        </div>
    );
}
