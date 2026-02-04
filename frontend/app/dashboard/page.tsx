export default function DashboardPage() {
    return (
        <div className="p-8 max-w-7xl mx-auto">
            <header className="mb-10">
                <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Alex! 👋</h1>
                <p className="text-slate-400">Ready to conquer the academic world today?</p>
            </header>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                {[
                    { label: "Global Rank", value: "#4,291", color: "from-purple-500/20 to-purple-500/5" },
                    { label: "Score", value: "12,450", color: "from-emerald-500/20 to-emerald-500/5" },
                    { label: "Questions Solved", value: "842", color: "from-blue-500/20 to-blue-500/5" },
                    { label: "Active Streak", value: "12 Days", color: "from-orange-500/20 to-orange-500/5" },
                ].map((stat, i) => (
                    <div key={i} className={`p-6 rounded-2xl border border-slate-800 bg-gradient-to-br ${stat.color} backdrop-blur-sm`}>
                        <div className="text-slate-400 text-sm font-medium mb-1">{stat.label}</div>
                        <div className="text-3xl font-bold text-white tracking-tight">{stat.value}</div>
                    </div>
                ))}
            </div>

            {/* Main Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 space-y-6">
                    <h2 className="text-xl font-bold text-white">Recent Missions</h2>
                    <div className="space-y-4">
                        {[1, 2, 3].map((_, i) => (
                            <div key={i} className="group flex items-center gap-4 p-4 rounded-xl bg-slate-900/50 border border-slate-800 hover:border-emerald-500/50 transition cursor-pointer">
                                <div className="w-12 h-12 rounded-lg bg-emerald-900/30 flex items-center justify-center text-emerald-400 font-bold border border-emerald-500/20">
                                    {i === 0 ? 'A+' : 'B'}
                                </div>
                                <div className="flex-1">
                                    <h3 className="font-bold text-slate-200 group-hover:text-emerald-400 transition">Calculus: Limits & Continuity</h3>
                                    <div className="text-xs text-slate-500 flex gap-2 mt-1">
                                        <span>Mathematics</span>
                                        <span>•</span>
                                        <span>2 hours ago</span>
                                    </div>
                                </div>
                                <button className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-emerald-600 hover:text-white text-slate-300 text-sm font-medium transition">
                                    Review
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Leaderboard Snippet */}
                <div className="bg-slate-900/50 border border-slate-800 rounded-2xl p-6">
                    <h2 className="text-xl font-bold text-white mb-6">Top Performers</h2>
                    <div className="space-y-4">
                        {['Sarah Jenkins', 'Mike Chen', 'Emma Wilson', 'Alex Student'].map((name, i) => (
                            <div key={i} className={`flex items-center gap-3 pb-3 border-b border-slate-800/50 last:border-0 ${name === 'Alex Student' ? 'bg-emerald-500/10 -mx-2 px-2 py-2 rounded-lg border-none' : ''}`}>
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i < 3 ? 'bg-yellow-500/20 text-yellow-500' : 'bg-slate-800 text-slate-400'}`}>
                                    {i + 1}
                                </div>
                                <div className="flex-1 text-sm font-medium text-slate-300">{name}</div>
                                <div className="text-xs font-mono text-emerald-400">14,20{9 - i} XP</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
