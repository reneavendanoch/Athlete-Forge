import { Search, Filter, Youtube, Instagram, Twitter, Music, Mic } from "lucide-react";

export function CreatorSearch() {
    return (
        <div className="w-full max-w-3xl mx-auto mb-16">
            <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-100 via-purple-100 to-pink-100 rounded-full opacity-70 blur-lg transition duration-500"></div>
                <div className="relative flex items-center bg-white rounded-full p-2 shadow-xl shadow-black/5 border border-zinc-100 transition-shadow focus-within:shadow-2xl focus-within:shadow-blue-500/10">
                    <Search className="w-6 h-6 text-zinc-400 ml-4" />
                    <input
                        type="text"
                        placeholder="Search athletes, music, podcasts, or topics..."
                        className="w-full bg-transparent border-none focus:ring-0 text-zinc-800 placeholder:text-zinc-400 px-4 h-14 text-lg"
                    />
                    <button className="flex items-center gap-2 px-6 py-3 bg-zinc-900 text-white rounded-full font-semibold text-sm hover:bg-black transition-colors">
                        <Filter className="w-4 h-4" />
                        <span>Filter</span>
                    </button>
                </div>
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap justify-center gap-3 mt-6">
                <FilterButton icon={Youtube} label="Video" color="hover:text-red-600 hover:bg-red-50 hover:border-red-200" />
                <FilterButton icon={Instagram} label="Social" color="hover:text-pink-600 hover:bg-pink-50 hover:border-pink-200" />
                <FilterButton icon={Music} label="Music" color="hover:text-green-600 hover:bg-green-50 hover:border-green-200" />
                <FilterButton icon={Mic} label="Podcasts" color="hover:text-purple-600 hover:bg-purple-50 hover:border-purple-200" />
            </div>
        </div>
    );
}

function FilterButton({ icon: Icon, label, color }: { icon: any, label: string, color: string }) {
    return (
        <button className={`flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-zinc-600 border border-zinc-200 font-medium text-sm transition-all shadow-sm hover:shadow-md ${color}`}>
            <Icon className="w-4 h-4" /> {label}
        </button>
    );
}
