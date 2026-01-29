"use client";

import { useGlobalContext } from "@/context/global-context";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Scale, Calendar, AlertTriangle } from "lucide-react";
import { useToast } from "@/components/ui/use-toast";

// --- Types & Mock Data ---

type TaxInfo = {
    agency: string;
    agencyLogo?: string; // Emoji for now
    taxYearStart: string;
    deadlines: { date: string; description: string; type: 'filing' | 'payment' }[];
    regulations: { title: string; link: string }[];
    currencyCode: string;
};

const TAX_DATA: Record<string, TaxInfo> = {
    'US': {
        agency: 'IRS (Internal Revenue Service)',
        agencyLogo: '🦅',
        taxYearStart: 'Jan 1',
        currencyCode: 'USD',
        deadlines: [
            { date: 'Apr 15', description: 'Federal Tax Return (Form 1040)', type: 'filing' },
            { date: 'Jun 15', description: 'Q2 Estimated Tax Payment', type: 'payment' },
            { date: 'Oct 15', description: 'Extension Filing Deadline', type: 'filing' },
        ],
        regulations: [
            { title: 'NIL Income Reporting Guide', link: '#' },
            { title: 'Schedule C vs S-Corp', link: '#' },
        ]
    },
    'GB': {
        agency: 'HMRC (Her Majesty\'s Revenue and Customs)',
        agencyLogo: '👑',
        taxYearStart: 'Apr 6',
        currencyCode: 'GBP',
        deadlines: [
            { date: 'Jan 31', description: 'Self Assessment Online Deadline', type: 'filing' },
            { date: 'Jul 31', description: 'Second Payment on Account', type: 'payment' },
        ],
        regulations: [
            { title: 'Image Rights Taxation', link: '#' },
            { title: 'Non-Domiciled Resident Rules', link: '#' },
        ]
    },
    'ES': {
        agency: 'AEAT (Agencia Tributaria)',
        agencyLogo: '🇪🇸',
        taxYearStart: 'Jan 1',
        currencyCode: 'EUR',
        deadlines: [
            { date: 'Jun 30', description: 'Declaración de la Renta (IRPF)', type: 'filing' },
            { date: 'Oct 20', description: 'Q3 VAT Return', type: 'filing' },
        ],
        regulations: [
            { title: 'Beckham Law (Régimen de Impatriados)', link: '#' },
            { title: 'Modelo 720 (Overseas Assets)', link: '#' },
        ]
    },
    'AR': {
        agency: 'AFIP (Administración Federal)',
        agencyLogo: '🇦🇷',
        taxYearStart: 'Jan 1',
        currencyCode: 'ARS',
        deadlines: [
            { date: 'Monthly (20th)', description: 'Monotributo Payment', type: 'payment' },
            { date: 'Jun 15', description: 'Impuesto a las Ganancias', type: 'filing' },
            { date: 'Jun 15', description: 'Bienes Personales', type: 'filing' },
        ],
        regulations: [
            { title: 'Exportación de Servicios (IT/Athletes)', link: '#' },
            { title: 'Impuesto PAIS Regulation', link: '#' },
        ]
    },
    'BR': {
        agency: 'Receita Federal',
        agencyLogo: '🇧🇷',
        taxYearStart: 'Jan 1',
        currencyCode: 'BRL',
        deadlines: [
            { date: 'May 31', description: 'Declaração Anual (IRPF)', type: 'filing' },
            { date: 'Monthly', description: 'Carnê-Leão (Foreign Income)', type: 'payment' },
        ],
        regulations: [
            { title: 'Direito de Imagem vs Salário', link: '#' },
            { title: 'Tributação de Investimentos no Exterior', link: '#' },
        ]
    },
    // Default Fallback
    'DEFAULT': {
        agency: 'Local Tax Authority',
        agencyLogo: '🏛️',
        taxYearStart: 'Jan 1',
        currencyCode: 'USD',
        deadlines: [
            { date: 'Annual', description: 'Annual Income Tax Return', type: 'filing' },
        ],
        regulations: [
            { title: 'General Income Tax Guide', link: '#' }
        ]
    }
};

interface TaxRegulationManagerProps {
    countryCode: string; // ISO Code (e.g., 'US', 'AR')
    financialSummary: {
        totalMonthlyRevenue: number;
        estimatedMonthlyTax: number;
        monthlyBurn: number;
    };
}

export function TaxRegulationManager({ countryCode, financialSummary }: TaxRegulationManagerProps) {
    const { convertAndFormat, currency } = useGlobalContext();
    const { toast } = useToast();

    // Get tax info or fallback
    const taxInfo = TAX_DATA[countryCode] || TAX_DATA['DEFAULT'];

    const handleDownloadReport = () => {
        // Mock CSV Generation
        const headers = ['Date', 'Item', 'Category', 'Amount', 'Currency'];
        const rows = [
            ['2025-12-01', 'Monthly Salary', 'Income', '15000', currency],
            ['2025-12-05', 'Equipment Purchase', 'Expense', '-2500', currency],
            ['2025-12-10', 'Sponsorship Bonus', 'Income', '5000', currency],
            ['2025-12-15', 'Travel Expenses', 'Expense', '-1200', currency],
        ];

        const csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + rows.map(e => e.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `athlete_tax_report_${countryCode}_${new Date().getFullYear()}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        toast({
            title: "Report Downloaded",
            description: "Your accountant-ready CSV has been generated.",
        });
    };

    return (
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
            <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-primary/10 p-2 rounded-lg">
                            <Scale className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                            <CardTitle>Tax & Regulation: {countryCode}</CardTitle>
                            <CardDescription>
                                Managed by <span className="font-medium text-foreground">{taxInfo.agencyLogo} {taxInfo.agency}</span>
                            </CardDescription>
                        </div>
                    </div>
                    <Button variant="outline" size="sm" onClick={handleDownloadReport} className="gap-2">
                        <Download className="w-4 h-4" />
                        Accountant Pack
                    </Button>
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

                    {/* 1. Tax Vault / Liability */}
                    <div className="bg-muted/30 rounded-xl p-4 border border-border/50 space-y-4">
                        <div className="flex items-center justify-between">
                            <h4 className="font-semibold text-sm text-muted-foreground flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 text-amber-500" />
                                Est. Tax Liability
                            </h4>
                            <Badge variant="outline" className="bg-amber-500/10 text-amber-500 border-amber-500/20">
                                Unpaid
                            </Badge>
                        </div>
                        <div>
                            <div className="text-2xl font-black tracking-tight">
                                {convertAndFormat(financialSummary.estimatedMonthlyTax * 12)}
                            </div>
                            <p className="text-xs text-muted-foreground mt-1">
                                Annual estimate based on current run rate.
                            </p>
                        </div>
                        <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white" size="sm">
                            Make Payment
                        </Button>
                    </div>

                    {/* 2. Deadlines */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-primary" />
                            Upcoming Deadlines
                        </h4>
                        <div className="space-y-2">
                            {taxInfo.deadlines.map((item, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm bg-background/50 p-2 rounded-lg border border-border/50">
                                    <div className="font-bold w-12 text-center bg-muted rounded p-1 text-xs uppercase">
                                        {item.date.split(' ')[0]}<br />
                                        <span className="text-lg">{item.date.split(' ')[1] || item.date}</span>
                                    </div>
                                    <div>
                                        <div className="font-medium">{item.description}</div>
                                        <div className="text-[10px] text-muted-foreground uppercase tracking-wider">{item.type}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 3. Regulations & Guides */}
                    <div className="space-y-4">
                        <h4 className="font-semibold text-sm flex items-center gap-2">
                            <FileText className="w-4 h-4 text-blue-500" />
                            Local Regulations
                        </h4>
                        <div className="space-y-2">
                            {taxInfo.regulations.map((reg, i) => (
                                <a
                                    key={i}
                                    href={reg.link}
                                    className="block group p-2 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-border/50"
                                >
                                    <div className="text-sm font-medium group-hover:text-primary transition-colors">
                                        {reg.title}
                                    </div>
                                    <div className="text-xs text-muted-foreground flex items-center gap-1 mt-1">
                                        Read Guide <span className="text-primary opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                                    </div>
                                </a>
                            ))}
                            <div className="bg-blue-500/5 border border-blue-500/10 rounded-lg p-3 text-xs text-blue-400 mt-2">
                                💡 <strong>Tip:</strong> Keep 30% of your earnings in the "Tax Vault" to stay safe with {taxInfo.agency}.
                            </div>
                        </div>
                    </div>

                </div>
            </CardContent>
        </Card>
    );
}
