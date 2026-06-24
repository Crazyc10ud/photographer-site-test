import Link from "next/link";

interface HeroSectionProps {
  title: string;
  subtitle?: string;
  tagline?: string;
  bgImage: string;
  ctaText?: string;
  ctaLink?: string;
}

export default function HeroSection({
  title,
  subtitle,
  tagline,
  bgImage,
  ctaText,
  ctaLink,
}: HeroSectionProps) {
  // Fix: properly handle \n in title by splitting into lines
  const titleLines = title.split("\\n");

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <img
          src={bgImage}
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,10,10,0.4)] via-[rgba(10,10,10,0.6)] to-[rgba(10,10,10,0.9)]" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center max-w-[800px] px-8">
        {subtitle && (
          <p className="text-lg font-normal tracking-[0.2em] uppercase text-[var(--color-accent)] mb-6">
            {subtitle}
          </p>
        )}

        <h1 className="font-[var(--font-heading)] text-7xl font-light tracking-wide leading-[1.15] mb-6">
          {titleLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < titleLines.length - 1 && <br />}
            </span>
          ))}
        </h1>

        {tagline && (
          <p className="text-xl text-[var(--color-text-secondary)] font-light mb-8 tracking-wide">
            {tagline}
          </p>
        )}

        {ctaText && ctaLink && (
          <Link href={ctaLink} className="btn-primary">
            {ctaText}
          </Link>
        )}

        {/* Scroll Indicator */}
        <div className="absolute -bottom-[120px] left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[var(--color-text-secondary)] text-sm tracking-[0.1em] uppercase animate-[bounce_2s_infinite]">
          <span>Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[var(--color-text-secondary)] to-transparent" />
        </div>
      </div>
    </section>
  );
}
