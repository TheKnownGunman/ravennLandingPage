import ProjectCard from "@/components/ProjectCard";
import CTASection from "@/components/CTASection";
import StarField from "@/components/StarField";

export const metadata = {
  title: "Projects — Ravenn Autonomous Systems",
};

const projects = [
  {
    name: "Ravenn Inspect",
    tagline: "Autonomous Infrastructure Inspection",
    description:
      "Autonomous inspection for dangerous infrastructure. Ravenn Inspect deploys intelligent drones to inspect power lines, wind turbines, industrial sites, pipelines, and mines — eliminating human risk and compressing inspection timelines from days to hours.",
    tags: ["UAV / Drone", "Computer Vision", "Anomaly Detection", "Infrastructure", "Safety"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
  {
    name: "Ravenn Mapper",
    tagline: "Autonomous Terrain & Facility Mapping",
    description:
      "Autonomous terrain and facility mapping using drones, rovers, SLAM, visual intelligence, and 3D reconstruction. Ravenn Mapper produces high-fidelity world models of any environment — underground mines, industrial complexes, or remote terrain.",
    tags: ["SLAM", "3D Reconstruction", "LiDAR", "Photogrammetry", "Rovers"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z" />
      </svg>
    ),
  },
  {
    name: "Ravenn Explorer",
    tagline: "Extreme-Environment Exploration System",
    description:
      "Extreme-environment exploration for mines, Arctic/Antarctic terrain, Siberia, deserts, volcanic zones, and future planetary analog missions. Ravenn Explorer is built to operate in conditions hostile to human presence — autonomously, for extended durations.",
    tags: ["Extreme Environments", "Arctic / Antarctic", "Mine Exploration", "Planetary Analog", "Long Endurance"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5c-3.162 0-6.133-.815-8.716-2.247m0 0A9.015 9.015 0 013 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
  },
  {
    name: "Ravenn Mission Intelligence",
    tagline: "The Software Brain of Autonomous Exploration",
    description:
      "The intelligence core: perception, localization, world models, mission planning, anomaly detection, and exploration reporting. Ravenn Mission Intelligence is the unified software stack powering every Ravenn system — from Earth to space.",
    tags: ["Perception AI", "Localization", "World Modeling", "Mission Planning", "Anomaly Detection"],
    icon: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 3v1.5M4.5 8.25H3m18 0h-1.5M4.5 12H3m18 0h-1.5m-15 3.75H3m18 0h-1.5M8.25 19.5V21M12 3v1.5m0 15V21m3.75-18v1.5m0 15V21m-9-1.5h10.5a2.25 2.25 0 002.25-2.25V6.75a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 6.75v10.5a2.25 2.25 0 002.25 2.25zm.75-12h9v9h-9v-9z" />
      </svg>
    ),
  },
];

export default function Projects() {
  return (
    <>
      <section className="relative pt-36 pb-20 px-6 overflow-hidden">
        <StarField count={70} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-indigo-600/6 blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          <p className="text-xs font-semibold tracking-widest uppercase text-blue-500/70 mb-4">Systems</p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold gradient-text mb-6 animate-fade-in-up">
            Starting Projects
          </h1>
          <p className="text-slate-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
            Four interconnected systems sharing one intelligence stack — designed to evolve from Earth operations to cosmic exploration.
          </p>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <ProjectCard key={p.name} {...p} index={i} />
          ))}
        </div>
      </section>

      {/* Intelligence stack note */}
      <section className="py-12 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="section-divider mb-12" />
          <p className="text-xs font-semibold tracking-widest uppercase text-slate-600 mb-3">Architecture</p>
          <p className="text-slate-300 text-lg font-medium mb-3">One Intelligence Stack. Every World.</p>
          <p className="text-sm text-slate-500 leading-relaxed">
            All four systems run on Ravenn Mission Intelligence — the same perception, localization, and planning core. Systems proven in mines inform lunar exploration. Systems proven in Arctic terrain inform Mars operations. Every environment is training data for the next.
          </p>
        </div>
      </section>

      <CTASection
        title="Build the Systems That Explore the Unknown"
        subtitle="We're looking for engineers, scientists, and builders who want their work to matter — on Earth and beyond."
        primaryLabel="Join the Mission"
        primaryHref="/join"
        secondaryLabel="View Roadmap"
        secondaryHref="/roadmap"
      />
    </>
  );
}
