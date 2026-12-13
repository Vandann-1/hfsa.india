"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import {
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  MapPin,
  Tag,
  Maximize2,
  Grid,
} from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_PHOTOS,
  GalleryCategory,
  GalleryPhoto,
} from "@/lib/galleryData";

export default function GalleryClient() {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("category") || "all";

  const matchedCat =
    GALLERY_CATEGORIES.find((c) => c.slug === initialSlug)?.id || "all";

  const [selectedCategory, setSelectedCategory] = useState<"all" | GalleryCategory>(
    matchedCat
  );
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const slug = searchParams.get("category") || "all";
    const found = GALLERY_CATEGORIES.find((c) => c.slug === slug)?.id || "all";
    setSelectedCategory(found);
  }, [searchParams]);

  const filteredPhotos: GalleryPhoto[] =
    selectedCategory === "all"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((photo) => photo.category === selectedCategory);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  }, [filteredPhotos.length]);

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

  const activePhoto =
    lightboxIndex !== null ? filteredPhotos[lightboxIndex] : null;

  return (
    <>
      {/* Filter Bar */}
      <section className="bg-[#FDFCF8] border-b border-[#E6E2D8] relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {GALLERY_CATEGORIES.map((cat) => {
                const count =
                  cat.id === "all"
                    ? GALLERY_PHOTOS.length
                    : GALLERY_PHOTOS.filter((p) => p.category === cat.id).length;
                const isSelected = selectedCategory === cat.id;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      setLightboxIndex(null);
                    }}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-200 border ${
                      isSelected
                        ? "bg-[#004B87] text-white border-[#004B87]"
                        : "bg-[#ffffff] text-[#161616] border-[#E6E2D8] hover:bg-[#FDFCF8]"
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span
                      className={`px-1.5 py-0.5 text-[10px] font-bold ${
                        isSelected
                          ? "bg-[#004B87] text-white"
                          : "bg-[#FDFCF8] text-[#161616]"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2 text-xs font-bold text-[#4A4A46] shrink-0">
              <Grid className="w-4 h-4 text-[#004B87]" />
              <span>
                Showing {filteredPhotos.length} of {GALLERY_PHOTOS.length} Photos
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Photo Grid */}
      <section className="py-12 sm:py-16 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPhotos.map((photo, index) => (
              <article
                key={photo.id}
                onClick={() => openLightbox(index)}
                className="group cursor-pointer bg-[#ffffff] border border-[#E6E2D8] hover:border-[#004B87] overflow-hidden transition-colors duration-200 flex flex-col"
              >
                {/* Image Frame */}
                <div className="relative h-64 w-full overflow-hidden bg-[#FDFCF8]">
                  <Image
                    src={photo.src}
                    alt={photo.title}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className={`object-cover ${
                      photo.objectPosition || "object-center"
                    } group-hover:scale-105 transition-transform duration-500`}
                  />

                  {/* Subtle Bottom Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Category Pill */}
                  <div className="absolute top-3 left-3">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#004B87] text-white text-[10px] font-bold uppercase tracking-wider">
                      <Tag className="w-3 h-3 text-[#004B87]" />
                      <span>{photo.category}</span>
                    </span>
                  </div>

                  {/* Zoom Icon on Hover */}
                  <div className="absolute top-3 right-3 w-8 h-8 bg-[#004B87]/80 text-[#fdfcf8] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-4 h-4" />
                  </div>

                  {/* Location Pill on Image */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#fdfcf8]">
                      <MapPin className="w-3.5 h-3.5 text-[#004B87] shrink-0" />
                      <span>{photo.location}</span>
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-wider bg-[#004B87] px-2 py-0.5 text-white">
                      View
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-2">
                  <div>
                    <h3 className="text-base font-heading font-semibold text-[#161616] group-hover:text-[#004B87] transition-colors leading-snug">
                      {photo.title}
                    </h3>
                    <p className="text-xs text-[#4A4A46] leading-relaxed mt-1.5 line-clamp-2 font-medium">
                      {photo.caption}
                    </p>
                  </div>
                </div>
              </article>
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
                  {lightboxIndex + 1} / {filteredPhotos.length}
                </span>
              </div>

              <button
                onClick={closeLightbox}
                className="p-2 bg-white/10 hover:bg-[#004B87] hover:text-white text-[#fdfcf8] transition-colors"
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

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    onClick={showPrev}
                    className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/65 hover:bg-[#004B87] hover:text-white text-white border border-white/20 transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
                  </button>
                  <button
                    onClick={showNext}
                    className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 p-2.5 sm:p-3 bg-black/65 hover:bg-[#004B87] hover:text-white text-white border border-white/20 transition-colors"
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
