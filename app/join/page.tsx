import StarField from "@/components/StarField";

export const metadata = {
  title: "Join — Ravenn Autonomous Systems",
};

const roles = [
  {
    title: "Robotics Engineers",
    description: "Mechanical and systems engineers who build the physical platforms — rovers, drones, and extreme-environment vehicles.",
    icon: "⚙️",
  },
  {
    title: "AI / ML Engineers",
    description: "Engineers who build the perception, reasoning, and planning systems that give our explorers intelligence.",
    icon: "🧠",
  },
  {
    title: "Drone & UAV Engineers",
    description: "Specialists in autonomous flight — fixed-wing, multirotor, and hybrid systems for inspection and exploration.",
    icon: "🚁",
  },
  {
    title: "SLAM & Perception Engineers",
    description: "Experts in simultaneous localization and mapping, visual odometry, LiDAR, and real-time 3D reconstruction.",
    icon: "📍",
  },
  {
    title: "Geologists & Planetary Scientists",
    description: "Scientists who help our systems understand what they're looking at — on Earth and eventually on other worlds.",
    icon: "🪨",
  },
  {
    title: "Embedded Systems Engineers",
    description: "Engineers who build reliable, low-power, high-performance systems that operate in harsh conditions.",
    icon: "💾",
  },
  {
    title: "Mission Designers",
    description: "People who design how autonomous systems plan, execute, and adapt to complex exploration missions.",
    icon: "🗺️",
  },
  {
    title: "Designers & Storytellers",
    description: "Creative people who shape how the world understands what we're building — and why it matters.",
    icon: "✏️",
  },
];

export default function Join() {
  return (
    <>
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <StarField count={100} />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-600/6 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/3 w-[300px] h-[300px] rounded-full bg-indigo-600/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-500/70 mb-4 animate-fade-in">Careers</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold gradient-text mb-6 animate-fade-in-up">
            Join the Mission
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            Ravenn needs people who want to build the intelligence layer for autonomous exploration — on Earth now, and across the solar system in the decades ahead.
          </p>
        </div>
      </section>

      {/* Roles grid */}
      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-600 text-center mb-12">Talent We Need</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {roles.map((role, i) => (
              <div
                key={role.title}
                className="card-glass rounded-xl p-6 border border-slate-800/50 hover:border-blue-500/25 group animate-fade-in-up"
                style={{ animationDelay: `${i * 0.08}s`, opacity: 0 }}
              >
                <div className="text-2xl mb-4">{role.icon}</div>
                <h3 className="text-sm font-semibold text-slate-200 mb-2 group-hover:text-white transition-colors">
                  {role.title}
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed">{role.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="py-8 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="card-glass rounded-2xl p-10 border border-blue-500/15 relative overflow-hidden text-center">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/4 to-indigo-600/4" />
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
            <div className="relative">
              <h2 className="text-2xl md:text-3xl font-semibold gradient-text mb-4">
                Help Build the Exploration Intelligence of the Future
              </h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-8 max-w-xl mx-auto">
                We are early. The team is small. The mission is long. If you want to spend your career building something that could matter for centuries — not quarters — this is where to start.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href={`mailto:mutebi69stbenjamin@gmail.com?subject=Ravenn — Joining the Mission`}
                  className="px-8 py-3.5 rounded-full btn-primary text-white font-medium text-sm tracking-wide inline-block"
                >
                  Reach Out
                </a>
              </div>

              <p className="mt-6 text-xs text-slate-600">
                No formal applications yet — just send a note about who you are and what you want to build.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="section-divider mb-12" />
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-600 text-center mb-10">What We Value</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { label: "Long-term thinking", sub: "We build for decades, not quarters." },
              { label: "Rigorous craft", sub: "Extreme environments demand excellence." },
              { label: "Purposeful ambition", sub: "Exploration in service of humanity." },
            ].map((v) => (
              <div key={v.label} className="py-6">
                <p className="text-slate-200 font-medium mb-1">{v.label}</p>
                <p className="text-sm text-slate-500">{v.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
