import Link from "next/link";

interface CTASectionProps {
  title: string;
  subtitle: string;
  primaryLabel: string;
  primaryHref: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}

export default function CTASection({
  title,
  subtitle,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
}: CTASectionProps) {
  return (
    <section className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center">
        <div className="card-glass rounded-3xl p-12 border border-blue-500/15 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-indigo-600/5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-px bg-gradient-to-r from-transparent via-blue-400/50 to-transparent" />
          <div className="relative">
            <h2 className="text-3xl md:text-4xl font-semibold gradient-text mb-4">{title}</h2>
            <p className="text-slate-400 mb-10 max-w-xl mx-auto leading-relaxed">{subtitle}</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href={primaryHref}
                className="px-8 py-3.5 rounded-full btn-primary text-white font-medium text-sm tracking-wide"
              >
                {primaryLabel}
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="px-8 py-3.5 rounded-full btn-outline text-slate-300 text-sm tracking-wide"
                >
                  {secondaryLabel}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
