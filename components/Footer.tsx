import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-12 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between gap-10">
          <div className="max-w-xs">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-6 h-6 relative">
                <div className="absolute inset-0 rounded-full border border-blue-400/40" />
                <div className="absolute inset-1.5 rounded-full bg-blue-500/60" />
              </div>
              <span className="text-sm font-semibold tracking-widest uppercase text-slate-300">
                Ravenn AS
              </span>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed">
              Autonomous intelligence for the worlds humans cannot reach.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">Company</p>
              <div className="flex flex-col gap-2">
                <Link href="/vision" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Vision</Link>
                <Link href="/philosophy" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Philosophy</Link>
                <Link href="/roadmap" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Roadmap</Link>
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">Systems</p>
              <div className="flex flex-col gap-2">
                <Link href="/projects" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Ravenn Inspect</Link>
                <Link href="/projects" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Ravenn Mapper</Link>
                <Link href="/projects" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Ravenn Explorer</Link>
              </div>
            </div>
            <div>
              <p className="text-xs text-slate-500 uppercase tracking-widest mb-4">Join</p>
              <div className="flex flex-col gap-2">
                <Link href="/join" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Careers</Link>
                <Link href="/join" className="text-sm text-slate-400 hover:text-slate-200 transition-colors">Contact</Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 section-divider" />
        <div className="mt-6 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-xs text-slate-600">
            © 2026 Ravenn Autonomous Systems. All rights reserved.
          </p>
          <p className="text-xs text-slate-600 tracking-wider uppercase">
            Earth is the training ground for the cosmos.
          </p>
        </div>
      </div>
    </footer>
  );
}
