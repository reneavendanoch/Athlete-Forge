import { cn } from "@/lib/utils";

interface StoryCircleProps {
    username: string;
    avatarUrl: string;
    isViewed: boolean;
    onClick: () => void;
}

export function StoryCircle({ username, avatarUrl, isViewed, onClick }: StoryCircleProps) {
    return (
        <button
            onClick={onClick}
            className="flex flex-col items-center gap-1 group"
        >
            <div className={cn(
                "p-[3px] rounded-full transition-all duration-300",
                isViewed
                    ? "bg-zinc-800"
                    : "bg-gradient-to-tr from-yellow-400 via-orange-500 to-purple-600 group-hover:scale-105"
            )}>
                <div className="p-[2px] bg-black rounded-full">
                    <img
                        src={avatarUrl}
                        alt={username}
                        className="w-16 h-16 rounded-full object-cover border-2 border-black"
                    />
                </div>
            </div>
            <span className="text-xs text-zinc-400 font-medium truncate w-20 text-center">
                {username}
            </span>
        </button>
    );
}
