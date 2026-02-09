import type { Dictionary } from "@/lib/types";

interface FooterProps {
  dict: Dictionary["footer"];
}

export function Footer({ dict }: FooterProps) {
  return (
    <footer className="bg-[var(--bg-primary)] border-t border-[var(--border)] pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] gap-10 mb-12">
          {/* Brand */}
          <div>
            <a
              href="#"
              className="flex items-center gap-2.5 text-[var(--text-primary)] no-underline font-bold text-xl mb-3"
            >
              <span className="flex items-center justify-center w-9 h-9 accent-gradient text-white rounded-md font-extrabold text-lg">
                P
              </span>
              <span>Plucky</span>
            </a>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-[280px]">
              {dict.brandText}
            </p>
          </div>

          {/* Plucky Links */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-[var(--text-primary)]">
              {dict.plucky}
            </h4>
            <ul className="list-none flex flex-col gap-2.5">
              <li>
                <a
                  href="https://pluckyfilter.com/"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.pluckyLinks.officialSite}
                </a>
              </li>
              <li>
                <a
                  href="https://getplucky.net/"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.pluckyLinks.download}
                </a>
              </li>
              <li>
                <a
                  href="https://docs.pluckeye.net/"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.pluckyLinks.documentation}
                </a>
              </li>
              <li>
                <a
                  href="https://discourse.pluckeye.net/"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.pluckyLinks.forum}
                </a>
              </li>
            </ul>
          </div>

          {/* Lockbox Links */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-[var(--text-primary)]">
              {dict.lockboxLocal}
            </h4>
            <ul className="list-none flex flex-col gap-2.5">
              <li>
                <a
                  href="https://github.com/bleriotnoguia/lockbox-local"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.lockboxLinks.github}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/bleriotnoguia/lockbox-local/releases"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.lockboxLinks.releases}
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/bleriotnoguia/lockbox-local/issues"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.lockboxLinks.issues}
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h4 className="text-sm font-bold mb-4 text-[var(--text-primary)]">
              {dict.resourcesTitle}
            </h4>
            <ul className="list-none flex flex-col gap-2.5">
              <li>
                <a
                  href="https://docs.pluckeye.net/figs"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.resourcesLinks.configGuide}
                </a>
              </li>
              <li>
                <a
                  href="https://docs.pluckeye.net/howto"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.resourcesLinks.howToVideos}
                </a>
              </li>
              <li>
                <a
                  href="https://docs.pluckeye.net/troubleshooting"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.resourcesLinks.troubleshooting}
                </a>
              </li>
              <li>
                <a
                  href="https://docs.pluckeye.net/faq"
                  target="_blank"
                  rel="noopener"
                  className="text-[var(--text-secondary)] text-[0.88rem] hover:text-[var(--accent)] transition-colors"
                >
                  {dict.resourcesLinks.faq}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="text-center pt-8 border-t border-[var(--border)]">
          <p className="text-[var(--text-tertiary)] text-sm">
            &copy; 2026 {dict.copyright}{" "}
            <a
              href="https://github.com/bleriotnoguia"
              target="_blank"
              rel="noopener"
              className="text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors"
            >
              {dict.authorName}
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
