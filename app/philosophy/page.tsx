import StarField from "@/components/StarField";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Philosophy — Ravenn Autonomous Systems",
};

const principles = [
  {
    number: "01",
    title: "Exploration must serve human safety.",
    body: "Every autonomous system we build exists first to protect human life — removing people from dangerous environments while expanding what humanity can know and reach.",
  },
  {
    number: "02",
    title: "Autonomy must increase human capability, not replace human purpose.",
    body: "Machines that explore and report give humans more information, more reach, and more time. The goal is never to eliminate human judgment — it is to extend it beyond the limits of the human body.",
  },
  {
    number: "03",
    title: "The unknown should be approached with discipline, courage, and humility.",
    body: "Extreme environments do not forgive overconfidence. Every system we build is designed for rigor, tested against failure, and honest about what it does not yet know.",
  },
  {
    number: "04",
    title: "Machines should become scientific companions in the expansion of civilization.",
    body: "An autonomous explorer that discovers, reasons, and reports is not just a tool — it is a new kind of collaborator. We build systems that science can trust.",
  },
  {
    number: "05",
    title: "Earth is the training ground for the cosmos.",
    body: "Every mine we map, every pipeline we inspect, every Arctic field mission we complete — each one trains the systems that will one day operate on the Moon, Mars, and beyond.",
  },
];

export default function Philosophy() {
  return (
    <>
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <StarField count={90} />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-violet-600/5 blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-[300px] h-[300px] rounded-full bg-blue-600/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-500/70 mb-4 animate-fade-in">Philosophy</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold gradient-text mb-6 animate-fade-in-up">
            The Spirit of Ravenn
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            Ravenn exists because humanity is approaching a new frontier. We build the machines that go before us — discovering, protecting, and expanding the reach of human civilization.
          </p>
        </div>
      </section>

      {/* Opening statement */}
      <section className="py-8 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="card-glass rounded-2xl p-10 border border-slate-800/60 relative overflow-hidden animate-fade-in-up delay-300">
            <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500/80 to-violet-500/30 rounded-l-2xl" />
            <p className="text-slate-200 text-lg md:text-xl leading-relaxed font-light">
              Ravenn exists because humanity is approaching a new frontier. The question is not only how far we can go, but whether we can build machines wise enough to{" "}
              <span className="text-blue-400 font-medium">go before us</span>,{" "}
              <span className="text-indigo-400 font-medium">protect us</span>,{" "}
              <span className="text-violet-400 font-medium">discover for us</span>, and expand the reach of human civilization.
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-600 text-center mb-12">Core Principles</p>
          <div className="space-y-6">
            {principles.map((p, i) => (
              <div
                key={p.number}
                className="card-glass rounded-xl p-8 border border-slate-800/50 hover:border-blue-500/25 group transition-all animate-fade-in-up"
                style={{ animationDelay: `${i * 0.1}s`, opacity: 0 }}
              >
                <div className="flex items-start gap-6">
                  <span className="text-3xl font-semibold text-slate-800 group-hover:text-slate-700 transition-colors shrink-0 font-mono">
                    {p.number}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-slate-200 mb-2 group-hover:text-white transition-colors leading-snug">
                      {p.title}
                    </h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{p.body}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Build With Purpose"
        subtitle="We're assembling a team of people who believe exploration is one of humanity's highest callings — and that machines can help us go further."
        primaryLabel="Join the Mission"
        primaryHref="/join"
        secondaryLabel="See the Vision"
        secondaryHref="/vision"
      />
    </>
  );
}
