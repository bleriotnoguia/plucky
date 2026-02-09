import {
  Shield,
  Clock,
  CalendarClock,
  Users,
  Import,
  MonitorSmartphone,
  Search,
  LifeBuoy,
} from "lucide-react";
import type { Dictionary } from "@/lib/types";

interface FeaturesProps {
  dict: Dictionary["features"];
}

const featureIcons = [
  Shield,
  Clock,
  CalendarClock,
  Users,
  Import,
  MonitorSmartphone,
  Search,
  LifeBuoy,
];

export function Features({ dict }: FeaturesProps) {
  return (
    <section className="py-24 bg-[var(--bg-secondary)]" id="features">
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

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {dict.items.map((item, i) => {
            const Icon = featureIcons[i] ?? Shield;
            return (
              <div
                key={item.title}
                className={`reveal stagger-${i + 1} bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-7 transition-all hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)] hover:-translate-y-1`}
              >
                <div className="w-11 h-11 flex items-center justify-center bg-[var(--accent-light)] rounded-[10px] mb-[18px] text-[var(--accent)]">
                  <Icon className="w-[22px] h-[22px]" />
                </div>
                <h3 className="text-base font-bold mb-2">{item.title}</h3>
                <p className="text-[var(--text-secondary)] text-[0.88rem] leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
