"use client";

import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon } from "lucide-react";
import type { Dictionary } from "@/lib/types";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface NavbarProps {
  dict: Dictionary["nav"];
  locale: string;
}

export function Navbar({ dict, locale }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const saved = localStorage.getItem("theme") || "dark";
    setTheme(saved);
    document.documentElement.setAttribute("data-theme", saved);

    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  };

  const navLinks = [
    { href: "#about", label: dict.about },
    { href: "#features", label: dict.features },
    { href: "#lockbox", label: dict.lockbox },
    { href: "#resources", label: dict.resources },
    { href: "#community", label: dict.community },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg-nav)] backdrop-blur-xl border-b border-[var(--border)] py-2.5"
          : "py-4"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 text-[var(--text-primary)] no-underline font-bold text-xl"
        >
          <span className="flex items-center justify-center w-9 h-9 accent-gradient text-white rounded-md font-extrabold text-lg">
            P
          </span>
          <span>Plucky</span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden lg:flex items-center gap-2 list-none">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-light)] text-sm font-medium py-2 px-3.5 rounded-md transition-all"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <LanguageSwitcher locale={locale} />

          <button
            onClick={toggleTheme}
            className="relative w-[38px] h-[38px] border border-[var(--border)] rounded-md bg-[var(--bg-card)] cursor-pointer flex items-center justify-center hover:border-[var(--border-hover)] hover:bg-[var(--bg-card-hover)] transition-all"
            aria-label="Toggle theme"
          >
            {theme === "dark" ? (
              <Sun className="w-[18px] h-[18px] text-[var(--text-secondary)]" />
            ) : (
              <Moon className="w-[18px] h-[18px] text-[var(--text-secondary)]" />
            )}
          </button>

          <a
            href="https://getplucky.net/"
            target="_blank"
            rel="noopener"
            className="hidden sm:inline-flex items-center gap-2 accent-gradient text-white text-sm font-semibold py-2 px-4 rounded-lg shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
          >
            {dict.getPlucky}
          </a>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden w-[38px] h-[38px] border border-[var(--border)] rounded-md bg-[var(--bg-card)] cursor-pointer flex items-center justify-center text-[var(--text-secondary)]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[var(--bg-nav)] backdrop-blur-xl border-b border-[var(--border)] px-6 py-4">
          <ul className="flex flex-col gap-1 list-none">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--accent-light)] text-sm font-medium py-3 px-4 rounded-md transition-all"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
}
