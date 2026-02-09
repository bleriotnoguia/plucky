import { Quote } from "lucide-react";
import type { Dictionary } from "@/lib/types";

interface TestimonialsProps {
  dict: Dictionary["testimonials"];
}

export function Testimonials({ dict }: TestimonialsProps) {
  return (
    <section className="py-24 bg-[var(--bg-secondary)]" id="testimonials">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.12em] text-[var(--accent)] mb-3">
            {dict.label}
          </span>
          <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold tracking-tight mb-4">
            {dict.title}
          </h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {dict.items.map((item, i) => (
            <div
              key={item.author}
              className={`reveal stagger-${i + 1} bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl p-8 transition-all hover:border-[var(--border-hover)] hover:shadow-[var(--shadow-md)]`}
            >
              <div className="mb-4">
                <Quote className="w-7 h-7 text-[var(--accent)] opacity-50" />
              </div>
              <p className="text-base text-[var(--text-secondary)] italic leading-relaxed mb-4">
                &ldquo;{item.quote}&rdquo;
              </p>
              <span className="text-sm font-semibold text-[var(--text-primary)]">
                &mdash; {item.author}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
