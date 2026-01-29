import { Search, MapPin, Filter } from "lucide-react";

export function ClubSearchHero() {
    return (
        <div className="relative border-b bg-background h-[500px] flex items-center overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/multisport_hero_background.png"
                    alt="Multisport Complex"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            <div className="container mx-auto px-4 relative z-10 text-center space-y-8 mt-12">
                <div className="space-y-4 max-w-2xl mx-auto">
                    <h1 className="text-4xl md:text-5xl font-black tracking-tight">
                        Find Your Next Club
                    </h1>
                    <p className="text-lg text-muted-foreground">
                        Browse the global directory of regulated football clubs and academies.
                        Connect directly with technical directors and scouts.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="max-w-2xl mx-auto bg-background p-2 rounded-2xl shadow-lg border flex flex-col md:flex-row gap-2">
                    <div className="flex-1 flex items-center px-4 bg-muted/50 rounded-xl">
                        <Search className="w-5 h-5 text-muted-foreground mr-3" />
                        <input
                            type="text"
                            placeholder="Search by name, league..."
                            className="bg-transparent border-none outline-none w-full py-3 text-sm font-medium"
                        />
                    </div>
                    <div className="flex-[0.5] flex items-center px-4 bg-muted/50 rounded-xl border-l-0 md:border-l border-white/10">
                        <MapPin className="w-5 h-5 text-muted-foreground mr-3" />
                        <select className="bg-transparent border-none outline-none w-full py-3 text-sm font-medium appearance-none cursor-pointer">
                            <option>Worldwide</option>
                            <option>Europe</option>
                            <option>South America</option>
                            <option>Asia</option>
                        </select>
                    </div>
                    <button className="bg-primary text-primary-foreground px-8 py-3 rounded-xl font-bold hover:bg-primary/90 transition-colors">
                        Search
                    </button>
                </div>

                {/* Quick Filters */}
                <div className="flex flex-wrap justify-center gap-2">
                    {["Premier League", "La Liga", "Serie A", "Brasileirão", "Bundesliga", "MLS"].map((league) => (
                        <button key={league} className="px-4 py-1.5 rounded-full border bg-background/50 hover:bg-primary/5 hover:border-primary/30 text-xs font-bold transition-all">
                            {league}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
