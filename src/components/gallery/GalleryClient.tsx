"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
} from "lucide-react";
import { GALLERY_PHOTOS, GalleryPhoto } from "@/lib/galleryData";

export default function GalleryClient() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const photos: GalleryPhoto[] = GALLERY_PHOTOS;

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % photos.length
    );
  }, [photos.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length
    );
  }, [photos.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [lightboxIndex, closeLightbox, showNext, showPrev]);

  const activePhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  return (
    <>
      {/* Pure Responsive Photo Masonry Grid (No Filters, No Borders/Boxes) */}
      <section className="pt-4 pb-16 sm:pb-20 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="columns-1 sm:columns-2 lg:columns-4 gap-4">
            {photos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openLightbox(index)}
                aria-label={`View ${photo.title}`}
                className="group block w-full mb-4 break-inside-avoid overflow-hidden cursor-pointer focus:outline-none"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  width={photo.width}
                  height={photo.height}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-300"
                />
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-5xl bg-[#002B4E] overflow-hidden border border-[#16466F] shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-[#2e2e2b] bg-black/40 text-[#fdfcf8]">
              <div className="flex items-center gap-2.5 min-w-0">
                <Camera className="w-4 h-4 text-[#60A5FA] shrink-0" />
                <span className="text-xs font-bold uppercase tracking-wider text-[#60A5FA] truncate">
                  {activePhoto.category}
                </span>
                <span className="text-white/30">•</span>
                <span className="text-xs font-mono text-[#E6E2D8]">
                  {lightboxIndex + 1} / {photos.length}
                </span>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 bg-white/10 hover:bg-[#004B87] hover:text-white text-[#fdfcf8] transition-colors cursor-pointer"
                aria-label="Close photo viewer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image Display */}
            <div className="relative w-full h-[55vh] sm:h-[68vh] bg-black flex items-center justify-center">
              <Image
                src={activePhoto.src}
                alt={activePhoto.title}
                fill
                sizes="100vw"
                className="object-contain p-2 sm:p-4"
                priority
              />

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/65 hover:bg-[#004B87] hover:text-white text-white border border-white/20 transition-colors cursor-pointer"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/65 hover:bg-[#004B87] hover:text-white text-white border border-white/20 transition-colors cursor-pointer"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                </>
              )}
            </div>

            {/* Caption Bar */}
            <div className="px-5 sm:px-7 py-4 bg-[#001F3B] border-t border-[#16466F] text-[#fdfcf8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <h3 className="text-base sm:text-lg font-heading font-semibold text-[#fdfcf8]">
                  {activePhoto.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#E6E2D8] leading-relaxed">
                  {activePhoto.caption}
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#004B87] text-xs font-bold text-white shrink-0 self-start sm:self-center">
                <MapPin className="w-3.5 h-3.5" />
                <span>{activePhoto.location}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
