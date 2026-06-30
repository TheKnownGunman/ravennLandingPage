import Link from "next/link";
import StarField from "@/components/StarField";
import CTASection from "@/components/CTASection";
import PhaseCard from "@/components/PhaseCard";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden">
        <StarField count={120} />

        {/* Radial glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/8 blur-3xl" />
          <div className="absolute bottom-0 left-1/4 w-64 h-64 rounded-full bg-indigo-600/6 blur-3xl" />
        </div>

        {/* Drone silhouette SVG */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden opacity-10">
          <svg viewBox="0 0 800 400" className="w-full max-w-4xl animate-drift" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Body */}
            <rect x="360" y="175" width="80" height="50" rx="8" fill="#60a5fa" />
            {/* Arms */}
            <rect x="200" y="192" width="160" height="6" rx="3" fill="#60a5fa" />
            <rect x="440" y="192" width="160" height="6" rx="3" fill="#60a5fa" />
            <rect x="360" y="130" width="6" height="60" rx="3" fill="#60a5fa" />
            <rect x="434" y="130" width="6" height="60" rx="3" fill="#60a5fa" />
            {/* Rotors */}
            <ellipse cx="200" cy="192" rx="50" ry="10" fill="#93c5fd" opacity="0.6" />
            <ellipse cx="600" cy="192" rx="50" ry="10" fill="#93c5fd" opacity="0.6" />
            <ellipse cx="363" cy="128" rx="50" ry="10" fill="#93c5fd" opacity="0.6" />
            <ellipse cx="437" cy="128" rx="50" ry="10" fill="#93c5fd" opacity="0.6" />
            {/* Camera */}
            <circle cx="400" cy="245" r="10" fill="#3b82f6" />
            {/* Lines from drone suggesting scanning */}
            <line x1="390" y1="260" x2="340" y2="320" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="400" y1="260" x2="400" y2="330" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="410" y1="260" x2="460" y2="320" stroke="#60a5fa" strokeWidth="1" strokeDasharray="4 4" />
          </svg>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-blue-500/25 bg-blue-500/8 text-blue-400 text-xs font-medium tracking-widest uppercase mb-8 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
            Ravenn Autonomous Systems
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold leading-tight mb-6 animate-fade-in-up delay-100">
            <span className="gradient-text">Autonomous Intelligence</span>
            <br />
            <span className="text-slate-300">for the Worlds</span>
            <br />
            <span className="text-slate-100">Humans Cannot Reach</span>
          </h1>

          <p className="text-base md:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed mb-12 animate-fade-in-up delay-300">
            Ravenn builds autonomous exploration systems that learn, navigate, inspect, discover, and report in extreme environments — from industrial sites on Earth to future missions across the cosmos.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-500">
            <Link href="/vision" className="px-8 py-3.5 rounded-full btn-primary text-white font-medium text-sm tracking-wide">
              Explore the Vision
            </Link>
            <Link href="/roadmap" className="px-8 py-3.5 rounded-full btn-outline text-slate-300 text-sm tracking-wide">
              See the Roadmap
            </Link>
            <Link href="/join" className="px-8 py-3.5 rounded-full btn-outline text-slate-300 text-sm tracking-wide">
              Join the Mission
            </Link>
          </div>
        </div>

        {/* Cosmic map lines */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none">
          <svg viewBox="0 0 1440 128" className="w-full h-full opacity-20" fill="none">
            <path d="M0 80 Q360 40 720 70 Q1080 100 1440 60" stroke="#3b82f6" strokeWidth="1" />
            <path d="M0 100 Q400 60 800 90 Q1100 110 1440 80" stroke="#6366f1" strokeWidth="0.5" />
            <circle cx="720" cy="70" r="3" fill="#60a5fa" />
            <circle cx="360" cy="45" r="2" fill="#818cf8" />
            <circle cx="1080" cy="95" r="2" fill="#60a5fa" />
          </svg>
        </div>
      </section>

      {/* Vision teaser */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-semibold tracking-widest uppercase text-blue-500/70 mb-3">Long-term vision</p>
            <h2 className="text-3xl md:text-4xl font-semibold gradient-text mb-4">
              Humanity&apos;s Leader in Autonomous Systems<br />for Cosmic Exploration
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-sm leading-relaxed">
              We start on Earth by solving dangerous inspection and exploration problems, then evolve toward autonomous solar-system and cosmic exploration.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PhaseCard
              phase="Phase 1"
              title="Autonomous Earth Exploration"
              description="Infrastructure inspection, mine mapping, mineral exploration, and Arctic/Siberia field systems."
              items={["Power lines & wind turbines", "Mine mapping & exploration", "Mineral prospecting", "Hostile terrain navigation"]}
              accent="blue"
              index={0}
            />
            <PhaseCard
              phase="Phase 2"
              title="Autonomous Solar Exploration"
              description="Lunar explorers, asteroid prospecting, Mars field autonomy, and autonomous science missions."
              items={["Lunar surface exploration", "Asteroid prospecting", "Mars field autonomy", "Autonomous science missions"]}
              accent="indigo"
              index={1}
            />
            <PhaseCard
              phase="Phase 3"
              title="Autonomous Cosmic Exploration"
              description="Distributed autonomous explorers capable of discovering, reasoning, mapping, and reporting across unknown worlds."
              items={["Multi-planet explorer networks", "Deep-space autonomous systems", "Distributed world mapping", "AI-driven scientific discovery"]}
              accent="violet"
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="py-12 px-6 border-y border-white/5">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "3", label: "Exploration Phases" },
            { value: "4", label: "Starting Projects" },
            { value: "∞", label: "Unknown Worlds" },
            { value: "1", label: "Core Mission" },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="text-3xl font-semibold gradient-text mb-1">{stat.value}</div>
              <div className="text-xs text-slate-500 uppercase tracking-widest">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      <CTASection
        title="The Exploration Intelligence of the Future"
        subtitle="Ravenn exists because the question is not only how far we can go, but whether we can build machines wise enough to go before us."
        primaryLabel="Explore Projects"
        primaryHref="/projects"
        secondaryLabel="Read the Philosophy"
        secondaryHref="/philosophy"
      />
    </>
  );
}
