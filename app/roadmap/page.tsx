import StarField from "@/components/StarField";
import RoadmapTimeline from "@/components/RoadmapTimeline";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Roadmap — Ravenn Autonomous Systems",
};

export default function Roadmap() {
  return (
    <>
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <StarField count={90} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-600/5 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-500/70 mb-4 animate-fade-in">Roadmap</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold gradient-text mb-6 animate-fade-in-up">
            The Way to Cosmic Exploration
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            A disciplined, phased path from Earth-based autonomy to solar-system exploration — each stage building the intelligence stack for the next.
          </p>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <RoadmapTimeline />
        </div>
      </section>

      {/* Horizon note */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="section-divider mb-12" />
          <div className="text-center">
            <p className="text-xs font-semibold tracking-widest uppercase text-slate-600 mb-3">The North Star</p>
            <p className="text-slate-300 text-lg font-medium mb-3">
              Humanity&apos;s leader in autonomous systems for cosmic exploration.
            </p>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xl mx-auto">
              Every milestone on this roadmap is a step toward that goal. Earth is not the destination — it is the laboratory. The cosmos is where this journey ends.
            </p>
          </div>
        </div>
      </section>

      <CTASection
        title="Help Us Build This Future"
        subtitle="The roadmap is long. We need people who think in decades, work in days, and build for humanity."
        primaryLabel="Join the Mission"
        primaryHref="/join"
        secondaryLabel="Read the Philosophy"
        secondaryHref="/philosophy"
      />
    </>
  );
}
