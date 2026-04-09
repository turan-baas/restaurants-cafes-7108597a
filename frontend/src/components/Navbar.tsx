"use client";

import { useState, useEffect } from "react";

const navLinks = [
  { href: "#anasayfa", label: "Ana Sayfa" },
  { href: "#hakkimizda", label: "Hakkımızda" },
  { href: "#menu", label: "Menü" },
  { href: "#yorumlar", label: "Yorumlar" },
  { href: "#iletisim", label: "İletişim" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[var(--color-bg)]/95 backdrop-blur-[12px] shadow-lg"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <a
          href="#anasayfa"
          className="font-[family-name:var(--font-playfair)] text-xl font-bold tracking-tight"
          style={{ color: scrolled ? "var(--color-primary)" : "#fff" }}
        >
          Libertea
          <span
            className="ml-1"
            style={{ color: "var(--color-accent)" }}
          >
            .
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-[0.8rem] uppercase tracking-[0.15em] font-medium transition-colors duration-300"
              style={{
                color: scrolled
                  ? "var(--color-text)"
                  : "rgba(255,255,255,0.85)",
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#iletisim"
            className="ml-4 bg-[var(--color-accent)] text-white text-[0.8rem] uppercase tracking-[0.15em] font-medium px-6 py-2.5 rounded-full transition-all duration-300 hover:scale-[1.03] hover:shadow-xl"
          >
            İletişim
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden relative z-50 w-8 h-8 flex flex-col justify-center items-center gap-1.5"
          aria-label="Menüyü aç"
        >
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "rotate-45 translate-y-[5px] bg-white"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "opacity-0"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
          <span
            className={`block w-6 h-[2px] transition-all duration-300 ${
              mobileOpen
                ? "-rotate-45 -translate-y-[5px] bg-white"
                : scrolled
                ? "bg-[var(--color-text)]"
                : "bg-white"
            }`}
          />
        </button>
      </nav>

      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 bg-[var(--color-primary)] z-40 flex flex-col items-center justify-center transition-all duration-500 md:hidden ${
          mobileOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        {navLinks.map((link, i) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMobileOpen(false)}
            className="text-white text-2xl font-[family-name:var(--font-playfair)] font-semibold mb-8 transition-all duration-500"
            style={{
              opacity: mobileOpen ? 1 : 0,
              transform: mobileOpen ? "translateY(0)" : "translateY(20px)",
              transitionDelay: mobileOpen ? `${i * 100 + 200}ms` : "0ms",
            }}
          >
            {link.label}
          </a>
        ))}
      </div>
    </header>
  );
}
