"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "首页" },
  { href: "/portfolio", label: "作品集" },
  { href: "/about", label: "关于" },
  { href: "/contact", label: "联系" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[70px] border-b border-[var(--color-border)] transition-colors duration-300 ${
        scrolled
          ? "bg-[rgba(10,10,10,0.95)]"
          : "bg-[rgba(10,10,10,0.85)] backdrop-blur-md"
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-8 h-full flex items-center justify-between">
        <Link
          href="/"
          className="font-[var(--font-heading)] text-3xl font-semibold tracking-wide text-[var(--color-text-primary)]"
        >
          Lumina<span className="text-[var(--color-accent)]">.</span>
        </Link>

        <nav className="flex items-center gap-10">
          {navLinks.map((link) => {
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`relative text-base font-normal tracking-[0.08em] uppercase py-1 transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--color-accent)]"
                    : "text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-[1px] bg-[var(--color-accent)]" />
                )}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
