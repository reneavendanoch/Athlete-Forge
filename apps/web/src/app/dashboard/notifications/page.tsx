"use client";

import { useState, useEffect } from "react";
import { getNotifications, markAllNotificationsRead, markNotificationRead, type Notification } from "@/app/actions/notifications";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AlertCircle, CheckCircle2, MessageSquare, Bell, Check } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";
import { useToast } from "@/components/ui/use-toast";

export default function NotificationsPage() {
    const [notifications, setNotifications] = useState<Notification[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
    const { toast } = useToast();

    useEffect(() => {
        loadNotifications();
    }, []);

    const loadNotifications = async () => {
        setIsLoading(true);
        try {
            const data = await getNotifications();
            setNotifications(data);
        } catch (error) {
            toast({
                title: "Error",
                description: "Failed to load notifications.",
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleMarkAllRead = async () => {
        await markAllNotificationsRead();
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
        toast({
            title: "Success",
            description: "All notifications marked as read.",
        });
    };

    const handleMarkRead = async (id: number) => {
        await markNotificationRead(id);
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const getIcon = (type: Notification['type']) => {
        switch (type) {
            case 'offer': return <AlertCircle className="h-5 w-5 text-primary" />;
            case 'message': return <MessageSquare className="h-5 w-5 text-blue-500" />;
            case 'system': return <CheckCircle2 className="h-5 w-5 text-green-500" />;
            case 'alert': return <Bell className="h-5 w-5 text-red-500" />;
            default: return <Bell className="h-5 w-5" />;
        }
    };

    const FilteredList = ({ filter }: { filter: 'all' | 'unread' | 'offer' | 'system' }) => {
        const filtered = notifications.filter(n => {
            if (filter === 'all') return true;
            if (filter === 'unread') return !n.read;
            return n.type === filter;
        });

        if (filtered.length === 0) {
            return (
                <div className="text-center py-12 text-muted-foreground">
                    No notifications found.
                </div>
            );
        }

        return (
            <div className="space-y-4">
                {filtered.map((notification) => (
                    <Card
                        key={notification.id}
                        className={cn(
                            "transition-all cursor-pointer hover:shadow-md hover:border-primary/50",
                            !notification.read && "bg-muted/30 border-primary/20"
                        )}
                        onClick={() => {
                            setSelectedNotification(notification);
                            if (!notification.read) handleMarkRead(notification.id);
                        }}
                    >
                        <div className="flex items-start p-6 gap-4">
                            <div className="mt-1">
                                {getIcon(notification.type)}
                            </div>
                            <div className="flex-1 space-y-1">
                                <div className="flex items-center justify-between">
                                    <h4 className="font-semibold">{notification.title}</h4>
                                    <span className="text-xs text-muted-foreground">{notification.time}</span>
                                </div>
                                <p className="text-sm text-muted-foreground line-clamp-2">{notification.description}</p>
                            </div>
                            {!notification.read && (
                                <div className="h-2 w-2 rounded-full bg-primary mt-2" />
                            )}
                        </div>
                    </Card>
                ))}
            </div>
        );
    };

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Notifications</h2>
                    <p className="text-muted-foreground">Stay updated with your latest offers and alerts.</p>
                </div>
                <Button variant="outline" onClick={handleMarkAllRead}>
                    Mark all as read
                </Button>
            </div>

            <Tabs defaultValue="all" className="space-y-4">
                <TabsList>
                    <TabsTrigger value="all">All</TabsTrigger>
                    <TabsTrigger value="unread">Unread</TabsTrigger>
                    <TabsTrigger value="offer">Offers</TabsTrigger>
                    <TabsTrigger value="system">System</TabsTrigger>
                </TabsList>

                <TabsContent value="all" className="space-y-4">
                    <FilteredList filter="all" />
                </TabsContent>
                <TabsContent value="unread" className="space-y-4">
                    <FilteredList filter="unread" />
                </TabsContent>
                <TabsContent value="offer" className="space-y-4">
                    <FilteredList filter="offer" />
                </TabsContent>
                <TabsContent value="system" className="space-y-4">
                    <FilteredList filter="system" />
                </TabsContent>
            </Tabs>

            <Dialog open={!!selectedNotification} onOpenChange={(open) => !open && setSelectedNotification(null)}>
                <DialogContent className="sm:max-w-[600px]">
                    <DialogHeader>
                        <div className="flex items-center gap-2 mb-2">
                            {selectedNotification && getIcon(selectedNotification.type)}
                            <span className="text-sm text-muted-foreground">{selectedNotification?.time}</span>
                        </div>
                        <DialogTitle>{selectedNotification?.title}</DialogTitle>
                        <DialogDescription>
                            {selectedNotification?.description}
                        </DialogDescription>
                    </DialogHeader>

                    <div className="mt-4 text-sm leading-relaxed">
                        {selectedNotification?.details ? (
                            <div dangerouslySetInnerHTML={{ __html: selectedNotification.details }} />
                        ) : (
                            <p className="text-muted-foreground italic">No additional details.</p>
                        )}
                    </div>

                    <DialogFooter>
                        <Button onClick={() => setSelectedNotification(null)}>Close</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
