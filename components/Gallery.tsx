"use client";

import { useState, useEffect, useCallback } from "react";
import type { Photo } from "@/data/photos";

interface GalleryProps {
  photos: Photo[];
  masonry?: boolean;
}

export default function Gallery({ photos, masonry = false }: GalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % photos.length : null
    );
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null
        ? (prev - 1 + photos.length) % photos.length
        : null
    );
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, goNext, goPrev]);

  if (!photos || photos.length === 0) {
    return (
      <div className="text-center py-16 text-[var(--color-text-secondary)]">
        暂无作品
      </div>
    );
  }

  const containerClass = masonry ? "masonry-grid" : "gallery-grid";
  const itemClass = masonry ? "masonry-item" : "gallery-item";

  return (
    <>
      <div className={containerClass}>
        {photos.map((photo, index) => (
          <div
            key={photo.id}
            className={`${itemClass} group relative overflow-hidden cursor-pointer rounded-sm`}
            onClick={() => openLightbox(index)}
          >
            <img
              src={photo.thumb || photo.src}
              alt={photo.title}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
              <h3 className="font-[var(--font-heading)] text-xl font-normal mb-1">
                {photo.title}
              </h3>
              <p className="text-base text-[var(--color-text-secondary)]">
                {photo.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 bg-[var(--color-overlay)] z-[2000] flex items-center justify-center animate-[lightboxFadeIn_0.3s_ease]"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-[90vw] max-h-[90vh] flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              onClick={closeLightbox}
              className="absolute -top-10 -right-10 w-10 h-10 flex items-center justify-center text-[var(--color-text-primary)] text-2xl cursor-pointer transition-colors duration-200 hover:text-[var(--color-accent)] bg-transparent border-none"
            >
              ×
            </button>

            {/* Prev */}
            {photos.length > 1 && (
              <button
                onClick={goPrev}
                className="absolute top-1/2 -translate-y-1/2 -left-20 w-[50px] h-[50px] flex items-center justify-center text-[var(--color-text-primary)] text-3xl cursor-pointer transition-all duration-200 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-sm hover:bg-[rgba(255,255,255,0.1)] hover:text-[var(--color-accent)]"
              >
                ‹
              </button>
            )}

            <img
              src={photos[lightboxIndex].src}
              alt={photos[lightboxIndex].title}
              className="max-w-full max-h-[80vh] object-contain rounded-sm shadow-[0_20px_60px_rgba(0,0,0,0.5)]"
            />

            {/* Next */}
            {photos.length > 1 && (
              <button
                onClick={goNext}
                className="absolute top-1/2 -translate-y-1/2 -right-20 w-[50px] h-[50px] flex items-center justify-center text-[var(--color-text-primary)] text-3xl cursor-pointer transition-all duration-200 bg-[rgba(255,255,255,0.05)] border border-[rgba(255,255,255,0.1)] rounded-sm hover:bg-[rgba(255,255,255,0.1)] hover:text-[var(--color-accent)]"
              >
                ›
              </button>
            )}

            {/* Info */}
            <div className="mt-6 text-center">
              <h3 className="font-[var(--font-heading)] text-2xl font-normal mb-2">
                {photos[lightboxIndex].title}
              </h3>
              <p className="text-base text-[var(--color-text-secondary)]">
                {photos[lightboxIndex].description}
              </p>
            </div>

            {/* Counter */}
            {photos.length > 1 && (
              <div className="absolute -bottom-8 text-base text-[var(--color-text-secondary)] tracking-wide">
                {lightboxIndex + 1} / {photos.length}
              </div>
            )}
          </div>
        </div>
      )}

      <style jsx>{`
        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
        }

        .gallery-item img {
          display: block;
        }

        .masonry-grid {
          column-count: 3;
          column-gap: 16px;
        }

        .masonry-item {
          break-inside: avoid;
          margin-bottom: 16px;
          position: relative;
          overflow: hidden;
          cursor: pointer;
          border-radius: 2px;
        }

        .masonry-item img {
          width: 100%;
          display: block;
          object-fit: cover;
        }
      `}</style>
    </>
  );
}
