import { Download, Github } from "lucide-react";
import type { Dictionary } from "@/lib/types";

interface CtaProps {
  dict: Dictionary["cta"];
}

export function CtaSection({ dict }: CtaProps) {
  return (
    <section className="py-24 bg-[var(--bg-secondary)] border-t border-b border-[var(--border)]">
      <div className="max-w-[600px] mx-auto px-6 text-center">
        <h2 className="text-[clamp(1.8rem,3vw,2.2rem)] font-extrabold mb-4">
          {dict.title}
        </h2>
        <p className="text-[var(--text-secondary)] text-[1.05rem] mb-8 leading-relaxed">
          {dict.subtitle}
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <a
            href="https://getplucky.net/"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 accent-gradient text-white font-semibold py-3.5 px-7 rounded-lg shadow-[0_0_20px_rgba(99,102,241,0.2)] hover:shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:-translate-y-0.5 transition-all"
          >
            <Download className="w-[18px] h-[18px]" />
            {dict.getPlucky}
          </a>
          <a
            href="https://github.com/bleriotnoguia/lockbox-local"
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 bg-[var(--bg-card)] text-[var(--text-primary)] font-semibold py-3.5 px-7 rounded-lg border border-[var(--border)] hover:bg-[var(--bg-card-hover)] hover:border-[var(--border-hover)] transition-all"
          >
            <Github className="w-[18px] h-[18px]" />
            {dict.getLockbox}
          </a>
        </div>
      </div>
    </section>
  );
}
