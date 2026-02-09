import {
  Globe,
  Download,
  BookOpen,
  MessagesSquare,
  Github,
  Settings,
  ArrowUpRight,
} from "lucide-react";
import type { Dictionary } from "@/lib/types";

interface ResourcesProps {
  dict: Dictionary["resources"];
}

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  globe: Globe,
  download: Download,
  "book-open": BookOpen,
  "messages-square": MessagesSquare,
  github: Github,
  settings: Settings,
};

export function Resources({ dict }: ResourcesProps) {
  return (
    <section className="py-24 bg-[var(--bg-secondary)]" id="resources">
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

        {/* Resource Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {dict.items.map((item, i) => {
            const Icon = iconMap[item.icon] ?? Globe;
            return (
              <a
                key={item.url}
                href={item.url}
                target="_blank"
                rel="noopener"
                className={`reveal stagger-${i + 1} flex flex-col bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-7 transition-all no-underline text-inherit hover:border-[var(--accent)] hover:shadow-[var(--shadow-glow)] hover:-translate-y-1 group`}
              >
                <div className="w-12 h-12 flex items-center justify-center bg-[var(--accent-light)] rounded-[10px] mb-[18px] text-[var(--accent)]">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-[1.05rem] font-bold mb-2 text-[var(--text-primary)]">
                  {item.title}
                </h3>
                <p className="text-sm text-[var(--text-secondary)] leading-relaxed flex-grow mb-4">
                  {item.text}
                </p>
                <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--accent)]">
                  {item.link}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
