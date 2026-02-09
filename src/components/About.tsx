import { EyeOff, Timer, Lock, ExternalLink } from "lucide-react";
import type { Dictionary } from "@/lib/types";

interface AboutProps {
  dict: Dictionary["about"];
}

export function About({ dict }: AboutProps) {
  const cards = [
    { icon: EyeOff, title: dict.card1Title, text: dict.card1Text },
    { icon: Timer, title: dict.card2Title, text: dict.card2Text },
    { icon: Lock, title: dict.card3Title, text: dict.card3Text },
  ];

  return (
    <section className="py-24" id="about">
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

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {cards.map((card, i) => (
            <div
              key={card.title}
              className={`reveal stagger-${i + 1} bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-8 transition-all hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-1`}
            >
              <div className="w-12 h-12 flex items-center justify-center bg-[var(--accent-light)] rounded-[10px] mb-5 text-[var(--accent)]">
                <card.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold mb-2.5">{card.title}</h3>
              <p className="text-[var(--text-secondary)] text-[0.95rem] leading-relaxed">
                {card.text}
              </p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div className="mb-12">
          <blockquote className="bg-[var(--bg-card)] border-l-4 border-l-[var(--accent)] rounded-[10px] py-7 px-8 max-w-[700px] mx-auto">
            <p className="text-[var(--text-secondary)] text-[1.05rem] italic leading-relaxed">
              &ldquo;{dict.quote}&rdquo;
            </p>
          </blockquote>
        </div>

        {/* Philosophy */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-bold mb-4">{dict.whyTitle}</h3>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
              {dict.whyText1}
            </p>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
              {dict.whyText2}
            </p>
            <a
              href="https://pluckyfilter.com/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-2 mt-2 bg-transparent text-[var(--text-primary)] font-semibold py-2.5 px-5 rounded-[10px] border border-[var(--border)] hover:bg-[var(--accent-light)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all text-sm"
            >
              {dict.learnMoreBtn}
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-3 gap-4">
            {[
              { number: "100+", label: dict.statCountries },
              { number: "$0-15", label: dict.statPrice },
              { number: "30", label: dict.statTrial },
            ].map((stat) => (
              <div
                key={stat.label}
                className="text-center bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl py-7 px-4"
              >
                <span className="block text-[2rem] font-extrabold gradient-text mb-1">
                  {stat.number}
                </span>
                <span className="text-xs text-[var(--text-tertiary)] font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
