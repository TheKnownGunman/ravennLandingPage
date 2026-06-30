"use client";

interface Milestone {
  era: string;
  title: string;
  items: string[];
  status: "now" | "near" | "mid" | "far" | "vision";
}

const statusStyles = {
  now: { dot: "bg-blue-400 shadow-[0_0_12px_rgba(96,165,250,0.8)]", label: "text-blue-400", line: "border-blue-400/40" },
  near: { dot: "bg-indigo-400 shadow-[0_0_8px_rgba(129,140,248,0.5)]", label: "text-indigo-400", line: "border-indigo-400/30" },
  mid: { dot: "bg-violet-400 shadow-[0_0_8px_rgba(167,139,250,0.4)]", label: "text-violet-400", line: "border-violet-400/20" },
  far: { dot: "bg-purple-400/70", label: "text-purple-400", line: "border-purple-400/20" },
  vision: { dot: "bg-fuchsia-400/50", label: "text-fuchsia-400", line: "border-fuchsia-400/15" },
};

const milestones: Milestone[] = [
  {
    era: "Now — 2026",
    title: "Foundation",
    status: "now",
    items: [
      "Build MVP landing page, brand identity, and technical thesis",
      "Assemble early founding team",
      "Establish Ravenn Mission Intelligence architecture",
    ],
  },
  {
    era: "Year 1 — 2027",
    title: "Intelligence Prototype",
    status: "near",
    items: [
      "Prototype Ravenn Mission Intelligence using drone footage and telemetry",
      "Build perception, localization, and anomaly detection stack",
      "First autonomous inspection demonstration",
    ],
  },
  {
    era: "Years 2–3 — 2028–2029",
    title: "Commercial Pilots",
    status: "near",
    items: [
      "Deploy inspection and mapping pilots for infrastructure and energy",
      "Ravenn Inspect: power lines, wind turbines, pipelines",
      "Ravenn Mapper: facility and terrain 3D reconstruction",
    ],
  },
  {
    era: "Years 3–5 — 2029–2031",
    title: "Harsh-Terrain Autonomy",
    status: "mid",
    items: [
      "Build autonomous mine and underground exploration systems",
      "Expand into industrial and mining markets",
      "Develop Ravenn Explorer for extreme-environment operations",
    ],
  },
  {
    era: "Years 5–10 — 2031–2036",
    title: "Extreme Earth Exploration",
    status: "far",
    items: [
      "Field-test in Arctic, Antarctic, Siberian, and volcanic analog sites",
      "Desert and deep-mine long-duration autonomous missions",
      "Develop planetary analog mission protocols",
    ],
  },
  {
    era: "10+ Years — 2036+",
    title: "Cosmic Exploration",
    status: "vision",
    items: [
      "Space-grade autonomy stack for lunar and Martian surface exploration",
      "Asteroid prospecting and autonomous science missions",
      "Distributed autonomous explorers across the solar system",
    ],
  },
];

export default function RoadmapTimeline() {
  return (
    <div className="relative max-w-3xl mx-auto">
      {/* Vertical line */}
      <div className="absolute left-6 top-4 bottom-4 w-px timeline-connector" />

      <div className="space-y-10">
        {milestones.map((m, i) => {
          const s = statusStyles[m.status];
          return (
            <div
              key={i}
              className="relative pl-16 animate-fade-in-up"
              style={{ animationDelay: `${i * 0.12}s`, opacity: 0 }}
            >
              {/* Dot */}
              <div className={`absolute left-4 top-1 w-4 h-4 rounded-full -translate-x-1/2 ${s.dot} border-2 border-slate-950 z-10`} />

              <div className={`card-glass rounded-xl p-6 border ${s.line}`}>
                <div className={`text-xs font-semibold tracking-widest uppercase ${s.label} mb-1`}>
                  {m.era}
                </div>
                <h3 className="text-lg font-semibold text-slate-100 mb-4">{m.title}</h3>
                <ul className="space-y-2">
                  {m.items.map((item, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-slate-400">
                      <span className={`w-1 h-1 rounded-full ${s.dot} mt-2 shrink-0`} />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
