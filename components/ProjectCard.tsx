interface ProjectCardProps {
  name: string;
  tagline: string;
  description: string;
  tags: string[];
  index: number;
  icon: React.ReactNode;
}

export default function ProjectCard({ name, tagline, description, tags, index, icon }: ProjectCardProps) {
  return (
    <div
      className="card-glass rounded-2xl p-8 border border-slate-800/60 hover:border-blue-500/30 group relative overflow-hidden animate-fade-in-up cursor-default"
      style={{ animationDelay: `${index * 0.15}s`, opacity: 0 }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-indigo-600/0 group-hover:from-blue-600/3 group-hover:to-indigo-600/5 transition-all duration-500" />

      <div className="w-11 h-11 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-6 text-blue-400 group-hover:border-blue-400/40 transition-colors">
        {icon}
      </div>

      <p className="text-xs font-semibold tracking-widest uppercase text-blue-500/70 mb-1.5">{name}</p>
      <h3 className="text-xl font-semibold text-slate-100 mb-3 group-hover:text-white transition-colors">
        {tagline}
      </h3>
      <p className="text-sm text-slate-400 leading-relaxed mb-6">{description}</p>

      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-500 border border-slate-700/50"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
