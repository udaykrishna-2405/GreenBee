import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white overflow-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-emerald-900/20 rounded-full blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
          GreenBee
        </div>
        <div className="hidden md:flex gap-8 text-sm font-medium text-slate-300">
          <Link href="#" className="hover:text-emerald-400 transition">For Students</Link>
          <Link href="#" className="hover:text-emerald-400 transition">For Schools</Link>
          <Link href="#" className="hover:text-emerald-400 transition">Resources</Link>
        </div>
        <div className="flex gap-4">
          <button className="text-slate-300 hover:text-white transition">Log In</button>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2 rounded-full font-medium transition shadow-lg shadow-emerald-500/20">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 container mx-auto px-6 pt-20 pb-32 text-center">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-slate-800 bg-slate-900/50 backdrop-blur-sm text-xs font-medium text-emerald-400">
          🚀 The Future of Education is Here
        </div>
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Learn. Compete. <br />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
            Conquer the World.
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10">
          GreenBee transforms learning into a global strategy game. Master subjects, climb leaderboards, and build your academic empire.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 rounded-full font-bold text-lg transition shadow-xl shadow-emerald-500/25">
            Start Your Journey
          </button>
          <button className="bg-slate-800 hover:bg-slate-700 text-white px-8 py-4 rounded-full font-bold text-lg transition border border-slate-700">
            Watch Demo
          </button>
        </div>

        {/* Dashboard Mockup Placeholder */}
        <div className="mt-20 relative mx-auto max-w-5xl rounded-xl border border-slate-800 bg-slate-900/50 backdrop-blur shadow-2xl overflow-hidden aspect-video">
          <div className="absolute inset-0 flex items-center justify-center text-slate-600">
            <span className="text-2xl font-mono">Interactive Global Dashboard Loading...</span>
            {/* We will replace this with a real screenshot or component later */}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="relative z-10 container mx-auto px-6 py-24">
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: "Real-time Battles", desc: "Compete against students worldwide in live academic challenges." },
            { title: "Security First", desc: "Enterprise-grade protection with advanced rate limiting and encryption." },
            { title: "Gamified Learning", desc: "Earn badges, unlock tiers, and showcase your achievements." }
          ].map((feature, i) => (
            <div key={i} className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30 hover:bg-slate-800/50 transition duration-300">
              <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
              <p className="text-slate-400">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
