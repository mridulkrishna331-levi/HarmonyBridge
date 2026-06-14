// client/src/pages/LandingPage.jsx
import { Link } from "react-router-dom";

const FEATURES = [
  {
    icon: "🎙️",
    title: "AI Skill Analysis",
    desc: "Upload a 30-second clip. Our AI tags your BPM, harmonic key, and complexity level instantly.",
  },
  {
    icon: "🤝",
    title: "Smart Jam Matching",
    desc: "Get paired with complementary musicians — a drummer finds a guitarist, a bassist finds a pianist.",
  },
  {
    icon: "🏆",
    title: "Jam Quests",
    desc: "Social peer-to-peer music challenges. Learn together, grow together, for free.",
  },
  {
    icon: "🎧",
    title: "Virtual Jam Rooms",
    desc: "Real-time sessions with low-latency WebRTC audio. Play together, anywhere in the world.",
  },
];

const STATS = [
  { value: "50M+", label: "Aspiring musicians globally" },
  { value: "Free", label: "Always — no paywall" },
  { value: "30s", label: "To analyze your playing" },
  { value: "0ms", label: "Compromise on your music" },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-dark text-white overflow-hidden">

      {/* ── Navbar ─────────────────────────────────────── */}
      <header className="fixed top-0 w-full z-50 bg-dark/70 backdrop-blur border-b border-white/5">
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🎵</span>
            <span className="font-bold text-lg">HarmonyBridge</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm text-white/60 hover:text-white transition-colors">
              Log in
            </Link>
            <Link to="/register" className="btn-primary text-sm py-1.5">
              Join Free
            </Link>
          </div>
        </div>
      </header>

      {/* ── Hero ───────────────────────────────────────── */}
      <section className="relative pt-32 pb-24 px-6 text-center overflow-hidden">
        {/* Glowing orb background */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/10 blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-accent/10 blur-[80px] pointer-events-none" />

        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 text-sm text-primary mb-6">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            Now open for musicians worldwide
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight mb-6">
            Stop practicing
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              alone.
            </span>
          </h1>

          <p className="text-lg text-white/60 max-w-xl mx-auto mb-10">
            HarmonyBridge analyzes your playing, finds your perfect jam partners,
            and brings musicians together in real-time — completely free.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/register" className="btn-primary text-base px-8 py-3 rounded-2xl">
              Start Jamming — It's Free
            </Link>
            <Link to="/login" className="btn-outline text-base px-8 py-3 rounded-2xl">
              I already have an account
            </Link>
          </div>
        </div>
      </section>

      {/* ── Stats Strip ────────────────────────────────── */}
      <section className="border-y border-white/5 bg-surface/50">
        <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {STATS.map((s) => (
            <div key={s.label}>
              <div className="text-3xl md:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-primary to-accent">
                {s.value}
              </div>
              <div className="text-sm text-muted mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── How It Works ───────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
            From practice to performance
          </h2>
          <p className="text-center text-white/50 mb-14 max-w-lg mx-auto">
            Four steps between you and your next jam session.
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              { step: "01", icon: "🎸", title: "Record", desc: "Upload a 30-second clip of your playing — any instrument, any level." },
              { step: "02", icon: "🧠", title: "Analyze", desc: 'AI tags your clip: "90 BPM | E-Minor | Intermediate." No judgement, just data.' },
              { step: "03", icon: "🔍", title: "Match", desc: "We find musicians whose style and skill complement yours perfectly." },
              { step: "04", icon: "🎶", title: "Jam", desc: "Enter a Virtual Room with a synced metronome and play together live." },
            ].map((item) => (
              <div key={item.step} className="card flex gap-4">
                <div className="text-xs font-bold text-primary/50 w-8 flex-shrink-0 pt-1">
                  {item.step}
                </div>
                <div>
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="font-semibold text-white text-lg">{item.title}</h3>
                  <p className="text-sm text-muted mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features ───────────────────────────────────── */}
      <section className="py-20 px-6 bg-surface/30">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-14">
            Everything you need to grow
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="card text-center hover:scale-[1.02] transition-transform">
                <div className="text-4xl mb-3">{f.icon}</div>
                <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ─────────────────────────────────── */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold mb-4">
            Ready to play together?
          </h2>
          <p className="text-white/50 mb-8">
            Join thousands of musicians already jamming on HarmonyBridge.
          </p>
          <Link to="/register" className="btn-primary text-base px-10 py-3 rounded-2xl">
            Create Your Free Account
          </Link>
        </div>
      </section>

      {/* ── Footer ─────────────────────────────────────── */}
      <footer className="border-t border-white/5 py-8 px-6 text-center text-sm text-muted">
        🎵 HarmonyBridge — Built by Kartikey, Parag & Mridul &nbsp;·&nbsp; Free forever
      </footer>
    </div>
  );
}
