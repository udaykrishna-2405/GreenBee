import { Activity, BookOpen, Trophy, Users, Globe } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen bg-slate-950 text-white overflow-hidden font-sans">
            {/* Sidebar */}
            <aside className="w-64 border-r border-slate-800 bg-slate-900/50 backdrop-blur-sm hidden md:flex flex-col">
                <div className="p-6 border-b border-slate-800">
                    <Link href="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
                        GreenBee
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-2">
                    {[
                        { name: "Overview", icon: Activity, href: "/dashboard" },
                        { name: "My Courses", icon: BookOpen, href: "/dashboard/courses" },
                        { name: "Challenges", icon: Trophy, href: "/dashboard/challenges" },
                        { name: "Global Map", icon: Globe, href: "/dashboard/map" },
                        { name: "Community", icon: Users, href: "/dashboard/community" },
                    ].map((item) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-all group",
                                item.href === "/dashboard" && "bg-slate-800/50 text-emerald-400 shadow-lg shadow-emerald-500/5 border border-slate-700/50"
                            )}
                        >
                            <item.icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                            <span className="font-medium">{item.name}</span>
                        </Link>
                    ))}
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/50 border border-slate-700">
                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-indigo-500" />
                        <div>
                            <div className="font-medium text-sm">Alex Student</div>
                            <div className="text-xs text-slate-400">Level 5 Scholar</div>
                        </div>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 overflow-y-auto bg-grid-slate-900/[0.04]">
                {children}
            </main>
        </div>
    );
}
