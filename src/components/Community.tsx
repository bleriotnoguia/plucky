import {
  Rocket,
  MessageCircle,
  Heart,
  CreditCard,
  ArrowUpRight,
} from "lucide-react";
import type { Dictionary } from "@/lib/types";

interface CommunityProps {
  dict: Dictionary["community"];
}

export function Community({ dict }: CommunityProps) {
  return (
    <section className="py-24" id="community">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)] mb-3">
            {dict.label}
          </span>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-tight mb-4">
            {dict.title}
          </h2>
          <p className="text-[1.05rem] text-[var(--text-secondary)] max-w-[600px] mx-auto leading-relaxed">
            {dict.subtitle}
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-6 items-start">
          {/* Getting Started Card */}
          <div className="reveal bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-7">
            <div className="flex items-center gap-3 mb-4">
              <Rocket className="w-[22px] h-[22px] text-[var(--accent)]" />
              <h3 className="text-lg font-bold">{dict.gettingStartedTitle}</h3>
            </div>
            <ol className="list-none flex flex-col gap-5">
              {dict.steps.map((step, i) => (
                <li key={i} className="flex gap-4 items-start">
                  <span className="w-8 h-8 min-w-[32px] flex items-center justify-center accent-gradient text-white rounded-full font-bold text-sm">
                    {i + 1}
                  </span>
                  <div>
                    <strong className="block mb-1 text-[0.95rem]">
                      {step.title}
                    </strong>
                    <p className="text-[0.88rem] text-[var(--text-secondary)] leading-relaxed">
                      {step.text}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-5">
            {/* Help Card */}
            <div className="reveal stagger-1 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-4">
                <MessageCircle className="w-[22px] h-[22px] text-[var(--accent)]" />
                <h3 className="text-lg font-bold">{dict.helpTitle}</h3>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                {dict.helpText}
              </p>
              <a
                href="https://discourse.pluckeye.net/"
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center gap-2 w-full bg-transparent text-[var(--text-primary)] font-semibold py-2.5 px-5 rounded-[10px] border border-[var(--border)] hover:bg-[var(--accent-light)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all text-sm"
              >
                {dict.visitForum}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

            {/* Trusted By */}
            <div className="reveal stagger-2 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-4">
                <Heart className="w-[22px] h-[22px] text-[var(--accent)]" />
                <h3 className="text-lg font-bold">{dict.trustedTitle}</h3>
              </div>
              <ul className="list-none flex flex-col gap-2">
                {dict.trustedOrgs.map((org, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-2 text-sm text-[var(--text-secondary)] py-1.5 border-b border-[var(--border)] last:border-b-0"
                  >
                    <span className="w-1.5 h-1.5 bg-[var(--accent)] rounded-full shrink-0" />
                    {org}
                  </li>
                ))}
              </ul>
            </div>

            {/* Pricing */}
            <div className="reveal stagger-3 bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-7">
              <div className="flex items-center gap-3 mb-4">
                <CreditCard className="w-[22px] h-[22px] text-[var(--accent)]" />
                <h3 className="text-lg font-bold">{dict.pricingTitle}</h3>
              </div>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-4">
                {dict.pricingText}
              </p>
              <a
                href="https://pluckyfilter.com/#pricing"
                target="_blank"
                rel="noopener"
                className="flex items-center justify-center gap-2 w-full bg-transparent text-[var(--text-primary)] font-semibold py-2.5 px-5 rounded-[10px] border border-[var(--border)] hover:bg-[var(--accent-light)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all text-sm"
              >
                {dict.viewPricing}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
