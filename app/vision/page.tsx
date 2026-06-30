import StarField from "@/components/StarField";
import PhaseCard from "@/components/PhaseCard";
import CTASection from "@/components/CTASection";

export const metadata = {
  title: "Vision — Ravenn Autonomous Systems",
};

export default function Vision() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <StarField count={80} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-blue-600/6 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-500/70 mb-4 animate-fade-in">Vision</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold gradient-text mb-6 animate-fade-in-up">
            From Earth Exploration<br />to Cosmic Discovery
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            Ravenn begins with autonomous systems for human safety — inspection drones, mapping robots, and hostile-environment explorers. The same intelligence stack will later power autonomous exploration of Antarctica, deserts, mines, the Moon, Mars, asteroids, and beyond.
          </p>
        </div>
      </section>

      {/* Phase cards */}
      <section className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <PhaseCard
              phase="Phase 1 — Now"
              title="Autonomous Earth Exploration"
              description="We start where the need is most immediate: dangerous, expensive, or inaccessible places on Earth where autonomous intelligence saves lives, reduces cost, and unlocks new data."
              items={[
                "Infrastructure inspection (power, pipelines, turbines)",
                "Mine mapping and mineral exploration",
                "Arctic and Antarctic field systems",
                "Volcanic and desert terrain exploration",
              ]}
              accent="blue"
              index={0}
            />
            <PhaseCard
              phase="Phase 2 — Near Future"
              title="Autonomous Solar Exploration"
              description="Earth-proven autonomy evolves into space-grade systems. The same perception, navigation, and reasoning stack that works in mines and Arctic terrain adapts to vacuum, low gravity, and radiation."
              items={[
                "Lunar surface exploration and mapping",
                "Asteroid prospecting missions",
                "Mars field autonomy and science",
                "Autonomous orbital inspection",
              ]}
              accent="indigo"
              index={1}
            />
            <PhaseCard
              phase="Phase 3 — Long Horizon"
              title="Autonomous Cosmic Exploration"
              description="The final frontier — distributed autonomous explorers designed to function without real-time human guidance, capable of reasoning, discovering, and reporting from worlds not yet visited."
              items={[
                "Distributed multi-body explorer networks",
                "Deep-space autonomous science missions",
                "AI-driven discovery and anomaly detection",
                "Unknown world mapping and reporting",
              ]}
              accent="violet"
              index={2}
            />
          </div>
        </div>
      </section>

      {/* Mission statement */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="section-divider mb-16" />
          <blockquote className="text-2xl md:text-3xl font-medium text-slate-200 leading-relaxed mb-6">
            &ldquo;The question is not only how far we can go, but whether we can build machines wise enough to go{" "}
            <span className="gradient-text">before us</span>,{" "}
            protect us, discover for us, and expand the reach of human civilization.&rdquo;
          </blockquote>
          <p className="text-sm text-slate-500 tracking-widest uppercase">— The Spirit of Ravenn</p>
        </div>
      </section>

      <CTASection
        title="The Intelligence Stack for Every World"
        subtitle="One unified autonomy framework — from Earth to the cosmos. Built for the places humans cannot go."
        primaryLabel="See the Projects"
        primaryHref="/projects"
        secondaryLabel="View the Roadmap"
        secondaryHref="/roadmap"
      />
    </>
  );
}
