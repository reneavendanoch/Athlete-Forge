"use client";

import { useEffect, useState } from "react";
import { SubscriptionService, Transaction } from "@/lib/subscription-service";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Download, CreditCard, History } from "lucide-react";
import { Button } from "@/components/ui/button";

export function SubscriptionHistoryWidget() {
    const [history, setHistory] = useState<Transaction[]>([]);

    useEffect(() => {
        // Load initial
        setHistory(SubscriptionService.getHistory());

        // Listen for updates
        const handleUpdate = () => {
            setHistory(SubscriptionService.getHistory());
        };

        window.addEventListener('subscription-updated', handleUpdate);
        return () => window.removeEventListener('subscription-updated', handleUpdate);
    }, []);

    if (history.length === 0) return null;

    return (
        <Card className="border-border/50">
            <CardHeader>
                <div className="flex items-center gap-2">
                    <History className="w-5 h-5 text-primary" />
                    <CardTitle>Billing History</CardTitle>
                </div>
                <CardDescription>Recent transactions and invoices.</CardDescription>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Date</TableHead>
                            <TableHead>Description</TableHead>
                            <TableHead>Amount</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Invoice</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {history.map((tx) => (
                            <TableRow key={tx.id}>
                                <TableCell className="font-medium text-muted-foreground">
                                    {new Date(tx.date).toLocaleDateString()}
                                </TableCell>
                                <TableCell>{tx.description}</TableCell>
                                <TableCell>${tx.amount.toFixed(2)}</TableCell>
                                <TableCell>
                                    <Badge variant="outline" className="text-green-600 bg-green-500/10 border-green-500/20">
                                        {tx.status}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">
                                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                                        <Download className="w-4 h-4 text-muted-foreground" />
                                    </Button>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}
