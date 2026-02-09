import {
  Github,
  Download,
  ShieldCheck,
  Timer,
  Lock,
  KeyRound,
  FolderOpen,
  SunMoon,
  Check,
  X,
} from "lucide-react";
import type { Dictionary } from "@/lib/types";

interface LockboxProps {
  dict: Dictionary["lockbox"];
}

const lockboxFeatureIcons = [ShieldCheck, Timer, Lock, KeyRound, FolderOpen, SunMoon];

export function LockboxSection({ dict }: LockboxProps) {
  return (
    <section className="py-24" id="lockbox">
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

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Left: Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">{dict.infoTitle}</h3>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
              {dict.infoText1BeforeLink}
              <a
                href="https://lockbox.pluckeye.net/help"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[var(--accent)] font-medium underline underline-offset-2 hover:opacity-90"
              >
                {dict.infoText1LinkText}
              </a>
              {dict.infoText1AfterLink}
            </p>
            <p className="text-[var(--text-secondary)] mb-4 leading-relaxed">
              {dict.infoText2}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-6">
              {["React 19", "TypeScript", "Tauri 2.0", "Rust", "SQLite", "AES-256-GCM"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="inline-flex py-1.5 px-3.5 bg-[var(--accent-light)] text-[var(--accent)] border border-[rgba(99,102,241,0.2)] rounded-full text-xs font-semibold font-mono"
                  >
                    {tech}
                  </span>
                )
              )}
            </div>

            {/* CTA */}
            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/bleriotnoguia/lockbox-local"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 accent-gradient text-white font-semibold py-2.5 px-5 rounded-lg shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all text-sm"
              >
                <Github className="w-[18px] h-[18px]" />
                {dict.viewOnGithub}
              </a>
              <a
                href="https://github.com/bleriotnoguia/lockbox-local/releases"
                target="_blank"
                rel="noopener"
                className="inline-flex items-center gap-2 bg-transparent text-[var(--text-primary)] font-semibold py-2.5 px-5 rounded-lg border border-[var(--border)] hover:bg-[var(--accent-light)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all text-sm"
              >
                <Download className="w-[18px] h-[18px]" />
                {dict.download}
              </a>
            </div>
          </div>

          {/* Right: Feature List */}
          <div className="flex flex-col gap-5">
            {dict.features.map((feature, i) => {
              const Icon = lockboxFeatureIcons[i] ?? ShieldCheck;
              return (
                <div
                  key={feature.title}
                  className={`reveal-right stagger-${i + 1} flex gap-4 items-start p-4 bg-[var(--bg-card)] border border-[var(--border)] rounded-[10px] transition-all hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover)]`}
                >
                  <div className="w-10 h-10 min-w-[40px] flex items-center justify-center bg-[var(--accent-light)] rounded-md text-[var(--accent)]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-[0.95rem] font-semibold mb-1">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                      {feature.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Comparison Table */}
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-6">{dict.comparisonTitle}</h3>
          <div className="overflow-x-auto rounded-2xl border border-[var(--border)]">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[var(--bg-tertiary)]">
                <tr>
                  {dict.comparisonHeaders.map((header) => (
                    <th
                      key={header}
                      className="py-4 px-6 font-bold text-sm text-[var(--text-primary)] border-b border-[var(--border)]"
                    >
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dict.comparisonRows.map((row, i) => (
                  <tr
                    key={i}
                    className="hover:bg-[var(--bg-card-hover)] transition-colors"
                  >
                    <td className="py-3.5 px-6 text-sm text-[var(--text-secondary)] border-b border-[var(--border)]">
                      {row[0] as string}
                    </td>
                    <td className="py-3.5 px-6 text-sm border-b border-[var(--border)] align-middle">
                      {typeof row[1] === "boolean" ? (
                        row[1] ? (
                          <Check className="w-5 h-5 text-green-500" />
                        ) : (
                          <X className="w-5 h-5 text-red-500" />
                        )
                      ) : (
                        <span className="inline-flex py-1 px-3 rounded-full text-xs font-semibold bg-red-500/10 text-red-500">
                          {row[1] as string}
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-6 text-sm border-b border-[var(--border)] align-middle">
                      {typeof row[2] === "boolean" ? (
                        row[2] ? (
                          <Check className="w-5 h-5 text-green-500" />
                        ) : (
                          <X className="w-5 h-5 text-red-500" />
                        )
                      ) : (
                        <span className="inline-flex py-1 px-3 rounded-full text-xs font-semibold bg-green-500/10 text-green-500">
                          {row[2] as string}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
