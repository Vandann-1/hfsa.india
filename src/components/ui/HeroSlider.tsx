"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ArrowRight,
  Award,
} from "lucide-react";

export interface SlideItem {
  id: number;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const slides: SlideItem[] = [
    {
      id: 1,
      image: "/images/gallery/haridra-training-center-stage.jpg",
      imageAlt:
        "Haridra Food Safety Assurance leadership and faculty at Haridra International Safety Training Center",
      objectPosition: "object-[center_22%]",
    },
    {
      id: 2,
      image: "/images/gallery/fostac-level2-advance-manufacturing.jpg",
      imageAlt:
        "FSSAI FoSTaC Level 2 Advance Manufacturing training inauguration with Haridra leadership",
      objectPosition: "object-[center_22%]",
    },
    {
      id: 3,
      image: "/images/gallery/practical-food-testing-assessment.jpg",
      imageAlt:
        "Food technology trainees conducting hands-on food sample quality assessment",
      objectPosition: "object-[center_20%]",
    },
    {
      id: 4,
      image: "/images/gallery/haridra-manual-distribution-female.jpg",
      imageAlt:
        "Distributing Haridra Food Safety Assurance training manuals to food technology students",
      objectPosition: "object-[center_22%]",
    },
    {
      id: 5,
      image: "/images/gallery/university-cohort-group-session.jpg",
      imageAlt:
        "University food safety cohort group photo with faculty and Haridra trainers",
      objectPosition: "object-[center_32%]",
    },
  ];

  // Official Partner Certificates
  const certificates = [
    {
      id: "iso9001",
      title: "CERTIFIED ISO 9001:2015 COMPANY",
      subtitle: "Quality Management System in Food Safety Advisory & Training",
      image: "/images/cert-iso9001.png",
      tag: "Standard ISO QMS",
    },
    {
      id: "eosh",
      title: "EOSH UK ACCREDITED PARTNER",
      subtitle: "International Award Scope in Food Safety & Hygiene Management",
      image: "/images/cert-eosh.png",
      tag: "International Qualification",
    },
    {
      id: "bhramari",
      title: "BHRAMARI FOOD SAFETY ASSURANCE",
      subtitle: "Associated Technical Verification, Hygiene Scoring & Audits",
      image: "/images/cert-bhramari.png",
      tag: "Safety Assurance",
    },
    {
      id: "ibsp",
      title: "INTERNATIONAL BOARD OF SAFETY PROFESSIONALS",
      subtitle: "Professional Ethics & Certified Auditor Competency Standards",
      image: "/images/cert-ibsp.png",
      tag: "Auditor Council",
    },
    {
      id: "kalpom",
      title: "KALPOM INSTITUTIONAL AFFILIATION",
      subtitle: "Academia-Industry Collaboration & Curriculum Standardization",
      image: "/images/cert-kalpom.png",
      tag: "Academic Scope",
    },
  ];

  // Auto-play timer
  useEffect(() => {
    if (isPaused) return;
    timerRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, slides.length]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="w-full relative bg-surface-offwhite select-none">
      {/* ========================================================= */}
      {/* 1. HERO PHOTO SLIDER (PURE FULL-WIDTH PHOTO CAROUSEL)     */}
      {/* ========================================================= */}
      <div
        className="relative w-full overflow-hidden bg-black h-[380px] sm:h-[460px] md:h-[540px] lg:h-[600px] xl:h-[660px]"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Sliding Photo Track */}
        <div
          className="flex h-full w-full transition-transform duration-700 ease-out"
          style={{ transform: `translateX(-${currentSlide * 100}%)` }}
        >
          {slides.map((s, idx) => (
            <div key={s.id} className="relative h-full w-full shrink-0">
              <Image
                src={s.image}
                alt={s.imageAlt}
                fill
                priority={idx === 0}
                sizes="100vw"
                className={`object-cover ${s.objectPosition}`}
              />
            </div>
          ))}
        </div>

        {/* Left & Right Arrow Controls */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-black/45 hover:bg-black/75 text-white border border-white/25 backdrop-blur-sm transition-all duration-200 focus:outline-none"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 sm:p-3 rounded-full bg-black/45 hover:bg-black/75 text-white border border-white/25 backdrop-blur-sm transition-all duration-200 focus:outline-none"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Bottom Slide Dot Indicators */}
        <div className="absolute bottom-4 left-0 right-0 z-20 flex items-center justify-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => goToSlide(idx)}
              className={`h-2.5 rounded-full transition-all duration-300 shadow ${
                idx === currentSlide
                  ? "w-8 bg-[#004B87] ring-2 ring-white/80"
                  : "w-2.5 bg-white/70 hover:bg-white"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. CERTIFICATES & ACCREDITATIONS SHOWCASE (DESKTOP/TABLET) */}
      {/* ========================================================= */}
      <section className="hidden md:block w-full bg-[#FDFCF8] border-b border-[#E6E2D8] py-14 sm:py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6E2D8] pb-6">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87]">
                <Award className="w-4 h-4 text-[#004B87]" />
                <span>Official Institutional Accreditations</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616] tracking-tight leading-[1.1]">
                Verified Certifications &amp; Accreditations
              </h2>
            </div>
            <p className="text-sm text-[#4A4A46] font-medium max-w-md">
              Haridra Food Safety Assurance operates under verified national and international quality accreditations ensuring statutory compliance and audit credibility.
            </p>
          </div>

          {/* Certificates Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E6E2D8]">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className="p-6 bg-[#FDFCF8] hover:bg-[#FDFCF8]/60 border-r border-b border-[#E6E2D8] transition-colors duration-200 flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 relative flex items-center justify-center p-1 mb-4">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    width={180}
                    height={180}
                    className="w-full h-full object-contain mix-blend-multiply group-hover:scale-105 transition-transform"
                  />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#004B87] mb-1.5">
                  {cert.tag}
                </span>

                <h3 className="text-xs font-bold text-[#161616] font-sans leading-snug mb-1">
                  {cert.title}
                </h3>

                <p className="text-[11px] text-[#4A4A46] font-medium leading-relaxed mt-auto pt-2">
                  {cert.subtitle}
                </p>
              </div>
            ))}
          </div>

          {/* Full Accreditations Strip Showcase */}
          <div className="p-5 sm:p-6 bg-[#F4F1EA] border border-[#E6E2D8] flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="p-3 bg-[#2E7D32] text-white shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#004B87]" />
              </div>
              <div>
                <h4 className="text-base font-bold text-[#161616] font-heading">
                  All Accreditations Officially Maintained
                </h4>
                <p className="text-xs text-[#4A4A46] font-medium">
                  Verified by ISO 9001:2015, EOSH UK, Bhramari, IBSP &amp; KALPOM frameworks.
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center">
              <Image
                src="/images/accreditations-strip.png"
                alt="Full Accreditation Badges Strip"
                width={774}
                height={186}
                className="h-12 sm:h-14 w-auto object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. FOOD SAFETY IN ACTION (PHOTOS OF FOOD & AUDIT WORK)    */}
      {/* ========================================================= */}
      <section className="w-full bg-[#FDFCF8] border-b border-[#E6E2D8] py-14 sm:py-16 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6E2D8] pb-6">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87] mb-1.5">
                <ShieldCheck className="w-4 h-4 text-[#004B87]" />
                <span>Operational Food Safety In Practice</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616] tracking-tight leading-[1.1]">
                Safeguarding Every Segment of the Food Ecosystem
              </h2>
              <p className="sm:hidden text-[11px] font-mono uppercase tracking-wider text-[#004B87] mt-2">
                Swipe cards →
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#161616] hover:text-[#004B87] transition-colors shrink-0"
            >
              <span>Explore All Sectors</span>
              <ArrowRight className="w-4 h-4 text-[#004B87]" />
            </Link>
          </div>

          {/* 4 Rich Food Safety Visual Cards (Mobile Swipe Carousel -> Grid on Tablet/Desktop) */}
          <div className="flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar gap-4 sm:gap-6 -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid-cols-2 lg:grid-cols-4">
            {/* Food Photo 1 */}
            <div className="w-[82%] sm:w-auto shrink-0 snap-start group border border-[#E6E2D8] bg-[#ffffff] hover:border-[#004B87] transition-colors">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/training-bsc-food-science.jpg"
                  alt="Microbiological Food Testing & Quality Laboratory"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#2E7D32] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                  Laboratory QA
                </div>
              </div>
              <div className="p-5 space-y-1.5">
                <h4 className="font-heading font-semibold text-base text-[#161616] group-hover:text-[#004B87] transition-colors">
                  Food Science &amp; Microbial Testing
                </h4>
                <p className="text-xs text-[#4A4A46] leading-relaxed font-medium">
                  Pathogen identification, physicochemical profiling, and shelf-life verification in accredited testing environments.
                </p>
              </div>
            </div>

            {/* Food Photo 2 */}
            <div className="w-[82%] sm:w-auto shrink-0 snap-start group border border-[#E6E2D8] bg-[#ffffff] hover:border-[#004B87] transition-colors">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/training-btech-food-tech.jpg"
                  alt="Industrial Food Processing Line"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#004B87] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                  Plant Processing
                </div>
              </div>
              <div className="p-5 space-y-1.5">
                <h4 className="font-heading font-semibold text-base text-[#161616] group-hover:text-[#004B87] transition-colors">
                  Industrial Processing Lines
                </h4>
                <p className="text-xs text-[#4A4A46] leading-relaxed font-medium">
                  Hygienic manufacturing controls, thermal sterilization records, and automated packaging contamination shields.
                </p>
              </div>
            </div>

            {/* Food Photo 3 */}
            <div className="w-[82%] sm:w-auto shrink-0 snap-start group border border-[#E6E2D8] bg-[#ffffff] hover:border-[#004B87] transition-colors">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/training-bsc-agriculture.jpg"
                  alt="Fresh Agricultural Produce & Farm Safety"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#2E7D32] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                  Farm Produce
                </div>
              </div>
              <div className="p-5 space-y-1.5">
                <h4 className="font-heading font-semibold text-base text-[#161616] group-hover:text-[#004B87] transition-colors">
                  Farm-to-Fork Agricultural Safety
                </h4>
                <p className="text-xs text-[#4A4A46] leading-relaxed font-medium">
                  Good Agricultural Practices (GAP), post-harvest hygiene, pesticide residue controls, and cold chain handling.
                </p>
              </div>
            </div>

            {/* Food Photo 4 */}
            <div className="w-[82%] sm:w-auto shrink-0 snap-start group border border-[#E6E2D8] bg-[#ffffff] hover:border-[#004B87] transition-colors">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/training-bsc-hotel-mgmt.jpg"
                  alt="Commercial Kitchens & Hospitality Hygiene"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#004B87] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1">
                  Kitchens &amp; QSR
                </div>
              </div>
              <div className="p-5 space-y-1.5">
                <h4 className="font-heading font-semibold text-base text-[#161616] group-hover:text-[#004B87] transition-colors">
                  Hospitality &amp; Commercial Kitchens
                </h4>
                <p className="text-xs text-[#4A4A46] leading-relaxed font-medium">
                  Cross-contamination segregation, food temperature monitoring, sanitation SOPs, and culinary hygiene ratings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
