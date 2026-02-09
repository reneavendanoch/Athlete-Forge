"use client";

import { Trophy, CheckCircle, Lock, Zap, Award, Flame } from "lucide-react";

export default function ChallengesPage() {
    return (
        <div className="flex-1 max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 rounded-2xl p-8 border border-yellow-500/30 mb-8">
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center border-4 border-yellow-500/30">
                        <Trophy className="w-10 h-10 text-yellow-400" />
                    </div>
                    <div>
                        <h2 className="text-3xl font-black text-white mb-2">Weekly Leaderboard</h2>
                        <p className="text-lg text-yellow-200/80">You are in the <span className="text-white font-bold">Top 5%</span> of fans this week! Keep engaging to win signed gear.</p>
                    </div>
                    <div className="ml-auto text-right md:block hidden">
                        <div className="text-sm text-yellow-500 uppercase font-bold tracking-wider mb-1">Your Rank</div>
                        <div className="text-4xl font-black text-white">#842</div>
                    </div>
                </div>
            </div>

            <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                    <Zap className="w-5 h-5 text-pink-500" />
                    Active Challenges
                </h3>
                <div className="space-y-4">
                    <ChallengeCard
                        title="Predict the Score"
                        desc="Guess the correct score for El Clásico"
                        reward="500 PTS"
                        progress={0}
                        total={1}
                        expires="2d 14h"
                        icon={Flame}
                        color="text-orange-500"
                    />
                    <ChallengeCard
                        title="Super Fan Streak"
                        desc="Like 5 posts from different athletes in one day"
                        reward="100 PTS"
                        progress={3}
                        total={5}
                        expires="12h"
                        icon={Award}
                        color="text-indigo-500"
                    />
                </div>
            </div>

            <div>
                <h3 className="text-xl font-bold mb-6 flex items-center gap-2 mt-12">
                    <CheckCircle className="w-5 h-5 text-emerald-500" />
                    Completed
                </h3>
                <div className="space-y-4 opacity-70">
                    <ChallengeCard
                        title="Welcome to the Hub"
                        desc="Create your fan profile"
                        reward="Completed"
                        progress={1}
                        total={1}
                        expires="Done"
                        icon={CheckCircle}
                        color="text-emerald-500"
                        completed
                    />
                </div>
            </div>
        </div>
    );
}

function ChallengeCard({ title, desc, reward, progress, total, expires, icon: Icon, color, completed }: any) {
    const percent = (progress / total) * 100;

    return (
        <div className={`bg-[#0f0f0f] border ${completed ? 'border-emerald-500/20' : 'border-white/10'} rounded-xl p-5 flex items-center gap-6 hover:bg-white/5 transition-colors group relative overflow-hidden`}>
            {completed && <div className="absolute inset-y-0 left-0 w-1 bg-emerald-500" />}

            <div className={`w-12 h-12 rounded-full bg-white/5 flex items-center justify-center shrink-0 ${color}`}>
                <Icon className="w-6 h-6" />
            </div>

            <div className="flex-1">
                <div className="flex justify-between items-start mb-2">
                    <h4 className={`font-bold text-lg ${completed ? 'text-zinc-400 line-through' : 'text-white'}`}>{title}</h4>
                    <span className={`text-xs font-bold px-2 py-1 rounded bg-white/10 ${completed ? 'text-emerald-500' : 'text-white'}`}>{reward}</span>
                </div>
                <p className="text-sm text-zinc-500 mb-3">{desc}</p>

                {!completed && (
                    <div className="w-full bg-zinc-800 h-2 rounded-full overflow-hidden">
                        <div className="bg-gradient-to-r from-indigo-500 to-pink-500 h-full transition-all duration-1000" style={{ width: `${percent}%` }} />
                    </div>
                )}
            </div>

            {!completed && (
                <div className="text-right shrink-0">
                    <div className="text-sm font-bold text-white mb-1">{progress}/{total}</div>
                    <div className="text-[10px] text-zinc-500">{expires} left</div>
                </div>
            )}
        </div>
    )
}
