import { MarketplaceAthlete } from "../data/mock-marketplace-data";
import { BadgeCheck, Users, Eye, Trophy, Ruler, Shield } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface AthleteCardProps {
    athlete: MarketplaceAthlete;
}

export function AthleteCard({ athlete }: AthleteCardProps) {
    const normalizedHandle = athlete.handle.replace('@', '');

    return (
        <Link href={`/athlete/${normalizedHandle}`} className="group block bg-card hover:bg-accent/5 transition-colors border rounded-2xl overflow-hidden shadow-sm hover:shadow-md h-full flex flex-col cursor-pointer">
            {/* Cover Image & Avatar */}
            <div className="relative h-32 bg-muted">
                <img
                    src={athlete.coverImage}
                    alt="Cover"
                    className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                {/* Ranking / Badge */}
                <div className="absolute top-2 right-2 flex flex-col items-end gap-1">
                    {athlete.ranking && (
                        <div className="bg-black/50 backdrop-blur-md border border-white/10 text-white text-[10px] uppercase font-bold px-2 py-1 rounded-full flex items-center gap-1">
                            <Trophy className="w-3 h-3 text-yellow-400" />
                            {athlete.ranking}
                        </div>
                    )}
                    {athlete.league && (
                        <div className="bg-primary/90 backdrop-blur-md text-primary-foreground text-[10px] uppercase font-bold px-2 py-1 rounded-full shadow-sm">
                            {athlete.league}
                        </div>
                    )}
                </div>

                {/* Special Tags (Red Bull, etc) */}
                {athlete.tags && athlete.tags.length > 0 && (
                    <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
                        {athlete.tags.map(tag => (
                            <span key={tag} className={cn(
                                "text-[9px] font-bold px-1.5 py-0.5 rounded-sm uppercase tracking-wider",
                                tag.includes('Red Bull') ? "bg-blue-900 text-white border border-red-500" : "bg-white/90 text-black"
                            )}>
                                {tag}
                            </span>
                        ))}
                    </div>
                )}
            </div>

            {/* Profile Info */}
            <div className="px-4 pb-4 flex-1 flex flex-col relative">
                {/* Avatar Overlapping */}
                <div className="relative -mt-10 mb-3 flex justify-between items-end">
                    <div className="relative">
                        <div className="w-20 h-20 rounded-xl bg-card p-1 shadow-sm">
                            <img
                                src={athlete.avatar}
                                alt={athlete.name}
                                className="w-full h-full rounded-lg object-cover"
                            />
                        </div>
                        <div className="absolute -bottom-1 -right-1 text-xl shadow-sm filter drop-shadow hover:scale-110 transition-transform cursor-default" title={athlete.countryCode}>
                            {athlete.flag}
                        </div>
                    </div>

                    {/* Brand Sponsor Logo (Mock) */}
                    {athlete.brandSponsor && (
                        <div className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider mb-1 px-2 py-1 bg-muted rounded-md opacity-80">
                            {athlete.brandSponsor}
                        </div>
                    )}
                </div>

                {/* Name & Handle */}
                <div className="mb-4">
                    <div className="flex items-center gap-1.5">
                        <h3 className="font-bold text-lg leading-tight group-hover:text-primary transition-colors line-clamp-1">
                            {athlete.name}
                        </h3>
                        {athlete.verified && <BadgeCheck className="w-4 h-4 text-primary shrink-0" />}
                    </div>
                    <p className="text-sm text-muted-foreground">{athlete.handle}</p>
                    <div className="flex items-center gap-2 mt-1 text-xs font-medium text-foreground/80">
                        <span>{athlete.sport}</span>
                        <span className="w-1 h-1 rounded-full bg-border" />
                        <span>{athlete.position}</span>
                    </div>
                </div>

                {/* Biometrics & Club Grid */}
                <div className="grid grid-cols-2 gap-2 mb-4">
                    <div className="bg-muted/30 p-2 rounded-lg space-y-1">
                        <div className="text-[10px] text-muted-foreground uppercase font-bold flex items-center gap-1">
                            <Shield className="w-3 h-3" /> Club
                        </div>
                        <div className="text-xs font-semibold truncate">
                            {athlete.club || "Free Agent"}
                        </div>
                    </div>
                    <div className="bg-muted/30 p-2 rounded-lg space-y-1">
                        <div className="text-[10px] text-muted-foreground uppercase font-bold flex items-center gap-1">
                            <Ruler className="w-3 h-3" /> Bio
                        </div>
                        <div className="text-xs font-semibold truncate">
                            {athlete.height} • {athlete.weight} • {athlete.age}yo
                        </div>
                    </div>
                </div>

                {/* Social Stats */}
                <div className="mt-auto grid grid-cols-2 gap-4 border-t pt-3">
                    <div className="flex flex-col" title="Total followers across all platforms">
                        <span className="text-[10px] text-muted-foreground font-medium uppercase flex items-center gap-1">
                            <Users className="w-3 h-3" /> Total Follows
                        </span>
                        <span className="text-sm font-bold">{athlete.socialFollowers}</span>
                    </div>
                    <div className="flex flex-col" title="Total monthly views across all platforms">
                        <span className="text-[10px] text-muted-foreground font-medium uppercase flex items-center gap-1">
                            <Eye className="w-3 h-3" /> Total Views
                        </span>
                        <span className="text-sm font-bold">{athlete.monthlyViewers}</span>
                    </div>
                </div>
            </div>
        </Link>
    );
}
