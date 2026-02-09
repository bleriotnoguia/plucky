import {
  ShieldCheck,
  Download,
  Info,
  Monitor,
  Smartphone,
  Terminal,
} from "lucide-react";
import type { Dictionary } from "@/lib/types";

interface HeroProps {
  dict: Dictionary["hero"];
}

export function Hero({ dict }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-[120px] pb-20 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="hero-gradient" />
        <div className="hero-grid-bg" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-[800px] mx-auto px-6">
        {/* Badge */}
        <div className="animate-fade-in-up inline-flex items-center gap-2 bg-[var(--accent-light)] text-[var(--accent)] py-2 px-[18px] rounded-full text-sm font-semibold mb-8 border border-[rgba(99,102,241,0.2)]">
          <ShieldCheck className="w-4 h-4" />
          <span>{dict.badge}</span>
        </div>

        {/* Title */}
        <h1 className="animate-fade-in-up-delay-1 text-[clamp(2.5rem,5vw,4rem)] font-extrabold leading-[1.1] mb-6 tracking-tight">
          {dict.titleLine1}
          <br />
          <span className="gradient-text">{dict.titleLine2}</span>
        </h1>

        {/* Subtitle */}
        <p className="animate-fade-in-up-delay-2 text-lg text-[var(--text-secondary)] max-w-[600px] mx-auto mb-10 leading-relaxed">
          {dict.subtitle}
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up-delay-3 flex items-center justify-center gap-4 mb-12 flex-wrap">
          <a
            href="https://getplucky.net/"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 accent-gradient text-white font-semibold py-3.5 px-7 rounded-lg shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:-translate-y-0.5 transition-all"
          >
            <Download className="w-[18px] h-[18px]" />
            {dict.downloadBtn}
          </a>
          <a
            href="#about"
            className="inline-flex items-center gap-2 bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold py-3.5 px-7 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--border-hover)] transition-all"
          >
            <Info className="w-[18px] h-[18px]" />
            {dict.learnMoreBtn}
          </a>
        </div>

        {/* Platforms */}
        <div className="animate-fade-in-up-delay-4 flex items-center justify-center gap-4 flex-wrap">
          <span className="text-[var(--text-tertiary)] text-sm font-medium">
            {dict.availableOn}
          </span>
          <div className="flex gap-2.5 flex-wrap justify-center">
            {[
              { icon: Monitor, label: dict.windows },
              { icon: Monitor, label: dict.macos },
              { icon: Terminal, label: dict.linux },
              { icon: Smartphone, label: dict.android },
            ].map(({ icon: Icon, label }) => (
              <span
                key={label}
                className="inline-flex items-center gap-1.5 py-1.5 px-3.5 bg-[var(--bg-card)] border border-[var(--border)] rounded-md text-xs text-[var(--text-secondary)] font-medium"
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
