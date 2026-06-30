interface PhaseCardProps {
  phase: string;
  title: string;
  description: string;
  items: string[];
  accent: "blue" | "indigo" | "violet";
  index: number;
}

const accentMap = {
  blue: {
    label: "text-blue-400",
    border: "border-blue-500/30 hover:border-blue-400/50",
    dot: "bg-blue-500",
    glow: "from-blue-500/10",
  },
  indigo: {
    label: "text-indigo-400",
    border: "border-indigo-500/30 hover:border-indigo-400/50",
    dot: "bg-indigo-500",
    glow: "from-indigo-500/10",
  },
  violet: {
    label: "text-violet-400",
    border: "border-violet-500/30 hover:border-violet-400/50",
    dot: "bg-violet-500",
    glow: "from-violet-500/10",
  },
};

export default function PhaseCard({ phase, title, description, items, accent, index }: PhaseCardProps) {
  const a = accentMap[accent];
  return (
    <div
      className={`card-glass rounded-2xl p-8 border ${a.border} relative overflow-hidden group animate-fade-in-up`}
      style={{ animationDelay: `${index * 0.15}s`, opacity: 0 }}
    >
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${a.glow} to-transparent`} />
      <div className={`text-xs font-semibold tracking-widest uppercase ${a.label} mb-3`}>
        {phase}
      </div>
      <h3 className="text-xl font-semibold text-slate-100 mb-3">{title}</h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-6">{description}</p>
      <ul className="space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-slate-400">
            <span className={`w-1.5 h-1.5 rounded-full ${a.dot} mt-1.5 shrink-0`} />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
