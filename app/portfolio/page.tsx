"use client";

import { useState } from "react";
import Gallery from "@/components/Gallery";
import { photos, categories } from "@/data/photos";

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filteredPhotos =
    activeCategory === "all"
      ? photos
      : photos.filter((p) => p.category === activeCategory);

  return (
    <div className="page-wrapper pt-[calc(70px+3rem)] pb-24">
      <div className="page-container">
        <h2 className="section-title">作品集</h2>

        {/* Filter Bar */}
        <div className="flex justify-center gap-2 mb-12 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-3 text-base font-normal tracking-wide rounded-sm border cursor-pointer transition-all duration-300 ${
                activeCategory === cat.id
                  ? "text-[var(--color-accent)] border-[var(--color-accent)] bg-[rgba(201,169,110,0.05)]"
                  : "text-[var(--color-text-secondary)] border-[var(--color-border)] hover:text-[var(--color-text-primary)] hover:border-[var(--color-text-secondary)]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <div className="min-h-[400px]">
          <Gallery photos={filteredPhotos} masonry />
        </div>
      </div>
    </div>
  );
}
