"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Footer() {
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 400);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    {
      label: "IG",
      href: "#",
      ariaLabel: "Instagram",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <rect x="2" y="2" width="20" height="20" rx="5" />
          <circle cx="12" cy="12" r="5" />
          <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
        </svg>
      ),
    },
    {
      label: "WB",
      href: "#",
      ariaLabel: "Weibo",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
          <path d="M10.098 20.323c-3.977.391-7.414-1.406-7.672-4.02-.259-2.609 2.759-5.047 6.74-5.441 3.979-.394 7.413 1.404 7.671 4.018.259 2.6-2.759 5.049-6.739 5.443zM12.525 1c.181.148.281.406.227.629l-.238.898c6.693 1.416 11.614 6.34 12.443 12.476l.857-.252c.206-.061.44.035.567.218.126.184.094.434-.072.582l-.305.26c-.72 3.237-3.58 5.65-7.025 6.088C13.08 23.14 7.08 24 2.928 20.904c-3.313-2.49-3.444-6.028-.598-9.042 1.247-1.595 3.27-3.132 5.132-4.045.037-.21.091-.435.167-.677.004-.01.008-.021.012-.031.39-1.09.988-1.898 1.723-2.295.727-.399 1.592-.454 2.444-.069.849.385 1.492 1.103 1.85 2.028.034.084.064.163.09.237.246-.087.502-.156.766-.207a.282.282 0 0 1 .274.075c.07.072.09.182.053.275-.162.428-.29.884-.382 1.367a.218.218 0 0 0 .269.253c4.423-1.059 7.18-3.018 7.18-5.158 0-2.432-3.942-4.434-8.676-4.556a.28.28 0 0 1-.217-.128.285.285 0 0 1-.032-.248l.168-.464a.286.286 0 0 1 .27-.188c.105 0 .203.038.277.107zM7.593 13.225c-1.141.449-1.798 1.535-1.469 2.425.33.89 1.471 1.25 2.612.8 1.142-.449 1.799-1.535 1.469-2.425-.33-.89-1.47-1.25-2.612-.8z" />
        </svg>
      ),
    },
    {
      label: "XHS",
      href: "#",
      ariaLabel: "Xiaohongshu",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5">
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
        </svg>
      ),
    },
  ];

  return (
    <>
      <footer className="bg-[var(--color-bg-secondary)] border-t border-[var(--color-border)] py-12">
        <div className="max-w-[1280px] mx-auto px-8">
          <div className="flex flex-col items-center gap-8">
            <Link
              href="/"
              className="font-[var(--font-heading)] text-2xl text-[var(--color-text-primary)]"
            >
              Lumina<span className="text-[var(--color-accent)]">.</span>
            </Link>

            <div className="flex gap-4">
              {socialLinks.map((s) => (
                <a
                  key={s.ariaLabel}
                  href={s.href}
                  aria-label={s.ariaLabel}
                  className="flex items-center justify-center w-12 h-12 rounded-full border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-all duration-300 hover:text-[var(--color-accent)] hover:border-[var(--color-accent)] hover:-translate-y-0.5"
                >
                  {s.icon}
                </a>
              ))}
            </div>

            <div className="w-full pt-6 border-t border-[var(--color-border)] text-center">
              <p className="text-base text-[var(--color-text-secondary)]">
                &copy; {new Date().getFullYear()} Lumina. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>

      {/* Back to Top */}
      <button
        onClick={scrollToTop}
        aria-label="Back to top"
        className={`fixed bottom-7 right-7 z-40 w-11 h-11 rounded-full border border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-text-secondary)] text-lg flex items-center justify-center cursor-pointer transition-all duration-300 hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)] hover:border-[var(--color-accent)] ${
          showBackToTop ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        ↑
      </button>
    </>
  );
}
