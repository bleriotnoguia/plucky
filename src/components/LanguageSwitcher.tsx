"use client";

import { usePathname } from "next/navigation";
import { Languages } from "lucide-react";

interface LanguageSwitcherProps {
  locale: string;
}

export function LanguageSwitcher({ locale }: LanguageSwitcherProps) {
  const pathname = usePathname();

  const switchTo = locale === "en" ? "fr" : "en";
  const switchLabel = locale === "en" ? "FR" : "EN";

  // Replace the locale prefix in the current path
  const newPath = pathname.replace(`/${locale}`, `/${switchTo}`);

  return (
    <a
      href={newPath}
      className="flex items-center gap-1.5 h-[38px] px-3 border border-[var(--border)] rounded-md bg-[var(--bg-card)] text-[var(--text-secondary)] text-sm font-semibold hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover)] hover:text-[var(--accent)] transition-all no-underline"
      title={locale === "en" ? "Passer en français" : "Switch to English"}
    >
      <Languages className="w-4 h-4" />
      <span>{switchLabel}</span>
    </a>
  );
}
