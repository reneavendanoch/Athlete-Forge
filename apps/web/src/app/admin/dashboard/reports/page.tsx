"use client";

import { useState, useEffect } from "react";
import { BrainCircuit, TrendingUp, Calendar, AlertTriangle, Lightbulb, ArrowRight, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ProjectionChart } from "@/features/admin/components/reports/projection-chart";
import { getReportData, MOCK_INSIGHTS, TimeFrame, ReportDataPoint } from "@/features/admin/data/mock-bi-data";
import { cn } from "@/lib/utils";

export default function ReportsPage() {
    const [timeframe, setTimeframe] = useState<TimeFrame>("monthly");
    const [data, setData] = useState<ReportDataPoint[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setIsLoading(true);
        // Simulate calculation latency for "AI" effect
        setTimeout(() => {
            setData(getReportData(timeframe));
            setIsLoading(false);
        }, 600);
    }, [timeframe]);

    const currentRevenue = data.find(d => d.revenue !== null && d.projectedRevenue === null)?.revenue || 0;
    const finalProjection = data[data.length - 1]?.projectedRevenue || 0;
    const growthPercent = ((finalProjection - currentRevenue) / currentRevenue) * 100;

    const handleExportReport = () => {
        if (!data.length) return;

        // Convert data to CSV
        const headers = ["Date", "Revenue", "Projected Revenue", "Users", "Projected Users"];
        const rows = data.map(d => [
            d.date,
            d.revenue || "",
            d.projectedRevenue || "",
            d.users || "",
            d.projectedUsers || ""
        ]);
        const csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");

        // Create blob and clean download link
        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.setAttribute("href", url);
        link.setAttribute("download", `athlete_forge_report_${new Date().toISOString().split('T')[0]}.csv`);
        link.style.visibility = "hidden";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700 pb-20">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-black text-foreground tracking-tight flex items-center gap-3">
                        <BrainCircuit className="w-8 h-8 text-primary" />
                        Intelligence & Projections
                    </h1>
                    <p className="text-muted-foreground">AI-driven business forecasting and growth analysis.</p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" size="sm" onClick={handleExportReport} disabled={isLoading}>
                        <Download className="w-4 h-4 mr-2" />
                        Export Report
                    </Button>
                </div>
            </header>

            {/* Timeframe Selector & AI Status */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-muted/30 p-2 rounded-xl border border-border">
                <Tabs value={timeframe} onValueChange={(v) => setTimeframe(v as TimeFrame)} className="w-full md:w-auto">
                    <TabsList className="grid grid-cols-5 w-full md:w-[400px]">
                        <TabsTrigger value="daily">Daily</TabsTrigger>
                        <TabsTrigger value="weekly">Weekly</TabsTrigger>
                        <TabsTrigger value="monthly">Monthly</TabsTrigger>
                        <TabsTrigger value="yearly">Yearly</TabsTrigger>
                        <TabsTrigger value="5y" className="text-primary font-bold">5 Year</TabsTrigger>
                    </TabsList>
                </Tabs>
                <div className="flex items-center gap-2 text-xs font-medium text-muted-foreground px-4">
                    {isLoading ? (
                        <>
                            <BrainCircuit className="w-4 h-4 animate-pulse text-primary" />
                            <span>Computing Projections...</span>
                        </>
                    ) : (
                        <>
                            <div className="w-2 h-2 rounded-full bg-green-500" />
                            <span>Model Confidence: 94%</span>
                        </>
                    )}
                </div>
            </div>

            {/* Main Chart Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 border-border shadow-sm">
                    <CardHeader>
                        <CardTitle className="flex items-center justify-between">
                            <span>Revenue Trajectory</span>
                            <Badge variant={growthPercent > 0 ? "default" : "destructive"} className="ml-2">
                                {growthPercent > 0 ? "+" : ""}{growthPercent.toFixed(1)}% Growth
                            </Badge>
                        </CardTitle>
                        <CardDescription>Historical data combined with predictive AI modeling.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-0">
                        {isLoading ? (
                            <div className="h-[400px] w-full flex items-center justify-center">
                                <BrainCircuit className="w-12 h-12 text-muted-foreground/20 animate-pulse" />
                            </div>
                        ) : (
                            <ProjectionChart data={data} dataKey="revenue" color="hsl(var(--primary))" />
                        )}
                    </CardContent>
                </Card>

                {/* AI Insights Sidebar */}
                <div className="space-y-6">
                    <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-wider">AI Generated Insights</h3>
                    {MOCK_INSIGHTS.map((insight) => (
                        <Card key={insight.id} className={cn(
                            "border-l-4 transition-all hover:shadow-md",
                            insight.type === 'growth' && "border-green-500 border-t-0 border-r-0 border-b-0",
                            insight.type === 'warning' && "border-yellow-500 border-t-0 border-r-0 border-b-0",
                            insight.type === 'opportunity' && "border-blue-500 border-t-0 border-r-0 border-b-0"
                        )}>
                            <CardHeader className="p-4 pb-2">
                                <CardTitle className="text-base font-bold flex items-center gap-2">
                                    {insight.type === 'growth' && <TrendingUp className="w-4 h-4 text-green-500" />}
                                    {insight.type === 'warning' && <AlertTriangle className="w-4 h-4 text-yellow-500" />}
                                    {insight.type === 'opportunity' && <Lightbulb className="w-4 h-4 text-blue-500" />}
                                    {insight.title}
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="p-4 pt-0">
                                <p className="text-sm text-muted-foreground">{insight.description}</p>
                                <div className="mt-3 flex items-center justify-between">
                                    <Badge variant="secondary" className="text-[10px] uppercase">{insight.impact} Impact</Badge>
                                    <Button variant="ghost" size="sm" className="h-6 text-xs text-primary p-0 hover:bg-transparent">
                                        View Details <ArrowRight className="w-3 h-3 ml-1" />
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Secondary Charts / Forecast Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <Card className="border-border shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">User Growth Forecast</CardTitle>
                        <CardDescription>Projected active user base expansion.</CardDescription>
                    </CardHeader>
                    <CardContent className="pl-0 h-[200px]">
                        {!isLoading && (
                            <ProjectionChart data={data} dataKey="users" color="#8b5cf6" className="h-full" />
                        )}
                    </CardContent>
                </Card>

                <Card className="border-border shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Churn Probability</CardTitle>
                        <CardDescription>AI risk assessment per user cohort.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center p-6">
                        <div className="text-center space-y-2">
                            <div className="text-4xl font-black text-foreground">3.2%</div>
                            <div className="text-sm text-green-500 font-medium">↓ 0.4% from last month</div>
                            <p className="text-xs text-muted-foreground pt-4">Predicted to stabilize at 3.0% by EOQ.</p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-border shadow-sm">
                    <CardHeader>
                        <CardTitle className="text-lg">Projected LTV</CardTitle>
                        <CardDescription>Lifetime Value prediction.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex items-center justify-center p-6">
                        <div className="text-center space-y-2">
                            <div className="text-4xl font-black text-foreground">$845</div>
                            <div className="text-sm text-green-500 font-medium">↑ $45 projected increase</div>
                            <p className="text-xs text-muted-foreground pt-4">Driven by new "Pro" tier adoption.</p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
