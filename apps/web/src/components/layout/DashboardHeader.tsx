"use client";

import { usePathname, useRouter } from "next/navigation";
import Link from "next/link";
import { ChevronLeft, Eye, Bell, Menu, Slash, LogOut, User, Settings as SettingsIcon, CheckCircle2, MessageSquare, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
    Avatar,
    AvatarFallback,
    AvatarImage,
} from "@/components/ui/avatar";
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from "@/components/ui/popover";
import { ScrollArea } from "@/components/ui/scroll-area";

// Mock Notifications
const NOTIFICATIONS = [
    {
        id: 1,
        title: "Contract Offer Received",
        description: "Nike has sent a new endorsement proposal.",
        time: "2 hours ago",
        read: false,
        type: "offer"
    },
    {
        id: 2,
        title: "New Message",
        description: "Coach Mike sent you a training update.",
        time: "5 hours ago",
        read: false,
        type: "message"
    },
    {
        id: 3,
        title: "Profile Verified",
        description: "Your athlete profile has been verified.",
        time: "1 day ago",
        read: true,
        type: "system"
    }
];

export function DashboardHeader() {
    const pathname = usePathname();
    const router = useRouter();
    // Default to 'sarah-jenkins' for demo purposes as requested
    const [username, setUsername] = useState<string | null>('sarah-jenkins');
    const [notifications, setNotifications] = useState(NOTIFICATIONS);

    const handleSignOut = async () => {
        const supabase = createClient();
        await supabase.auth.signOut();
        router.push("/login");
        router.refresh();
    };

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, read: true })));
    };

    // Generate crumbs from pathname
    const segments = pathname.split('/').filter(Boolean);

    // Logic to construct breadcrumb paths
    const breadcrumbs = segments.map((segment, index) => {
        const href = `/${segments.slice(0, index + 1).join('/')}`;
        const title = segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');
        return { title, href };
    });

    /* 
    // TEMPORARY: Disabled dynamic storage to force demo profile 'sarah'
    useEffect(() => {
        const fetchUsername = async () => {
            try {
                const { createClient } = await import('@/lib/supabase/client');
                const supabase = createClient();
                
                const { data: { user } } = await supabase.auth.getUser();
                if (user) {
                    const { data: profile } = await supabase
                        .from('profiles')
                        .select('username')
                        .eq('id', user.id)
                        .single();
                    
                    if (profile?.username) {
                        setUsername(profile.username);
                    }
                }
            } catch (e) {
                console.error("Failed to fetch username", e);
            }
        };
        fetchUsername();
    }, []);
    */

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-6 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            {/* Mobile Menu Trigger (Hidden on Desktop) */}
            <div className="md:hidden">
                <Button variant="ghost" size="icon" className="-ml-2">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Toggle menu</span>
                </Button>
            </div>

            {/* Navigation Controls */}
            <div className="flex items-center gap-2 md:gap-4 flex-1">
                {/* Back Button */}
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => router.back()}
                    title="Go Back"
                    className="hidden md:flex"
                >
                    <ChevronLeft className="h-5 w-5" />
                </Button>

                <div className="h-6 w-px bg-border hidden md:block" />

                {/* Breadcrumbs */}
                <Breadcrumb className="hidden md:flex">
                    <BreadcrumbList>
                        {breadcrumbs.map((crumb, index) => {
                            const isLast = index === breadcrumbs.length - 1;
                            return (
                                <div key={crumb.href} className="flex items-center">
                                    <BreadcrumbItem>
                                        {isLast ? (
                                            <BreadcrumbPage>{crumb.title}</BreadcrumbPage>
                                        ) : (
                                            <Link href={crumb.href} className="transition-colors hover:text-foreground">
                                                {crumb.title}
                                            </Link>
                                        )}
                                    </BreadcrumbItem>
                                    {!isLast && (
                                        <BreadcrumbSeparator className="mx-2">
                                            <Slash />
                                        </BreadcrumbSeparator>
                                    )}
                                </div>
                            );
                        })}
                    </BreadcrumbList>
                </Breadcrumb>

                {/* Mobile Page Title if Breadcrumbs hidden */}
                <div className="md:hidden font-bold truncate">
                    {breadcrumbs[breadcrumbs.length - 1]?.title || 'Dashboard'}
                </div>
            </div>

            {/* Right Side Actions */}
            <div className="flex items-center gap-4">

                {/* Notifications Popover */}
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="ghost" size="icon" className="relative text-muted-foreground hover:text-foreground" onClick={markAsRead}>
                            <Bell className="h-5 w-5" />
                            {unreadCount > 0 && (
                                <span className="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-background animate-pulse" />
                            )}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-80 p-0" align="end">
                        <div className="p-4 border-b border-border flex justify-between items-center">
                            <h4 className="font-semibold leading-none">Notifications</h4>
                            <span className="text-xs text-muted-foreground">{unreadCount} unread</span>
                        </div>
                        <ScrollArea className="h-[300px]">
                            <div className="divide-y divide-border">
                                {notifications.map((note) => (
                                    <div key={note.id} className="p-4 hover:bg-muted/50 transition-colors flex gap-3">
                                        <div className="mt-1">
                                            {note.type === 'offer' && <AlertCircle className="w-4 h-4 text-primary" />}
                                            {note.type === 'message' && <MessageSquare className="w-4 h-4 text-blue-500" />}
                                            {note.type === 'system' && <CheckCircle2 className="w-4 h-4 text-green-500" />}
                                        </div>
                                        <div className="flex-1 space-y-1">
                                            <p className="text-sm font-medium leading-none">{note.title}</p>
                                            <p className="text-xs text-muted-foreground">{note.description}</p>
                                            <p className="text-[10px] text-muted-foreground pt-1">{note.time}</p>
                                        </div>
                                        {!note.read && (
                                            <div className="w-2 h-2 rounded-full bg-primary mt-1.5" />
                                        )}
                                    </div>
                                ))}
                            </div>
                        </ScrollArea>
                        <div className="p-2 border-t border-border text-center">
                            <Button variant="ghost" size="sm" className="w-full text-xs h-8" asChild>
                                <Link href="/dashboard/notifications">
                                    View all notifications
                                </Link>
                            </Button>
                        </div>
                    </PopoverContent>
                </Popover>

                {/* User Menu */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                            <Avatar className="h-9 w-9 border border-border">
                                <AvatarImage src="https://ui.shadcn.com/avatars/04.png" alt="Sarah" />
                                <AvatarFallback>SJ</AvatarFallback>
                            </Avatar>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56" align="end" forceMount>
                        <DropdownMenuLabel className="font-normal">
                            <div className="flex flex-col space-y-1">
                                <p className="text-sm font-medium leading-none">Sarah Jenkins</p>
                                <p className="text-xs leading-none text-muted-foreground">sarah.j@example.com</p>
                            </div>
                        </DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem asChild>
                            <Link href={`/athlete/${username || 'sarah-jenkins'}`}>
                                <User className="mr-2 h-4 w-4" />
                                <span>Public Profile</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuItem asChild>
                            <Link href="/dashboard/settings">
                                <SettingsIcon className="mr-2 h-4 w-4" />
                                <span>Settings</span>
                            </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={handleSignOut} className="text-red-600 focus:text-red-600 focus:bg-red-50">
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Sign out</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </header>
    );
}
