import Link from "next/link";
import { MapPin, Trophy, Users, ArrowRight } from "lucide-react";
import { Club } from "@/features/ecosystem/data/mock-ecosystem-data";
import { cn } from "@/lib/utils";

interface ClubCardProps {
    club: Club;
}

export function ClubCard({ club }: ClubCardProps) {
    return (
        <Link
            href={`/club/dashboard?clubId=${club.id}`} // Linking to dashboard for demo purposes, or public profile if we had one
            className="group relative flex flex-col bg-card border rounded-2xl overflow-hidden hover:shadow-lg transition-all hover:border-primary/50"
        >
            {/* Banner Area - Mocked Pattern if no banner */}
            <div className="h-24 bg-gradient-to-r from-muted to-muted/50 relative overflow-hidden">
                <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                {/* We could add a banner image here if the interface supported it, currently using colors */}
                <div
                    className="absolute inset-0 opacity-10"
                    style={{ backgroundColor: club.colors?.primary }}
                />
            </div>

            {/* Content */}
            <div className="p-5 pt-0 flex flex-col flex-1">
                {/* Logo - Floating up */}
                <div className="w-16 h-16 rounded-xl border-4 border-background bg-card -mt-8 mb-3 flex items-center justify-center overflow-hidden shadow-sm group-hover:scale-110 transition-transform">
                    {club.logo ? (
                        <img src={club.logo} alt={club.name} className="w-full h-full object-cover" />
                    ) : (
                        <Trophy className="w-8 h-8 text-muted-foreground" />
                    )}
                </div>

                {/* Info */}
                <div className="flex-1 space-y-2">
                    <div className="flex justify-between items-start">
                        <div>
                            <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors">
                                {club.name}
                            </h3>
                            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-1">
                                <Trophy className="w-3 h-3" />
                                <span>{club.league}</span>
                            </div>
                        </div>
                        {/* Status Badge Mock */}
                        <div className="px-2 py-1 rounded-full bg-green-500/10 text-green-600 text-[10px] font-bold uppercase tracking-wider">
                            Hiring
                        </div>
                    </div>

                    <p className="text-sm text-muted-foreground line-clamp-2 mt-2">
                        {club.description || `The official page of ${club.name}.`}
                    </p>

                    <div className="flex items-center gap-4 text-xs font-medium text-muted-foreground pt-4 mt-auto border-t border-dashed">
                        <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {club.country}
                        </div>
                        <div className="flex items-center gap-1">
                            <Users className="w-3 h-3" />
                            <span>First Team & Academy</span>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}
