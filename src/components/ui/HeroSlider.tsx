"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  CheckCircle2,
  GraduationCap,
  ArrowRight,
  Award,
  Sparkles,
  Factory,
  Globe,
  Clock,
  Layers,
  FileCheck2,
  ExternalLink,
  ChevronDown,
} from "lucide-react";

export interface SlideItem {
  id: number;
  tag: string;
  title: string;
  titleHighlight: string;
  description: string;
  image: string;
  badges: string[];
  primaryCta: { text: string; href: string };
  secondaryCta: { text: string; href: string };
  stats: { label: string; value: string };
}

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const slides: SlideItem[] = [
    {
      id: 1,
      tag: "Scientific Food Protection & Quality Engineering",
      title: "Elevating Food Safety Through",
      titleHighlight: "Scientific Rigor, Quality & Audits",
      description:
        "Empowering food processing plants, commercial kitchens, FMCG manufacturers, and QA professionals with evidence-based technical advisory, independent hygiene audits, and HACCP validation.",
      image: "/images/food-safety-training-lab.jpg",
      badges: ["ISO 9001:2015 Certified", "HACCP & GMP Systems", "FSSAI Compliance Scope"],
      primaryCta: { text: "Request Technical Consultation", href: "/contact" },
      secondaryCta: { text: "Explore Advisory Services", href: "/services" },
      stats: { value: "100+", label: "Audits & Consultations" },
    },
    {
      id: 2,
      tag: "EOSH UK Accredited Qualifications",
      title: "Internationally Recognized",
      titleHighlight: "Food Safety & Quality Certifications",
      description:
        "Structured professional qualifications in Food Safety Management, Food Quality Control (FQC), and Manufacturing Hygiene — accredited by EOSH UK and affiliated with global safety boards.",
      image: "/images/food-safety-consultant.jpg",
      badges: ["EOSH UK Scope", "IBSP Affiliated", "4 Degree Tracks"],
      primaryCta: { text: "Explore Training Programs", href: "/training-programs" },
      secondaryCta: { text: "Enroll Candidate Cohort", href: "/contact?type=training" },
      stats: { value: "500+", label: "Certified Professionals" },
    },
    {
      id: 3,
      tag: "Industrial Manufacturing & Sanitary Engineering",
      title: "End-to-End Plant Zoning &",
      titleHighlight: "Hygiene Verification Systems",
      description:
        "Sanitary design engineering, clean-in-place (CIP) protocol authoring, allergen barriers, cold chain temperature mapping, and independent second-party supplier verification.",
      image: "/images/training-btech-food-tech.jpg",
      badges: ["Plant Sanitary Design", "Cold Chain Assurance", "Supplier Ratings"],
      primaryCta: { text: "Book Hygiene Audit", href: "/services/food-safety-audits" },
      secondaryCta: { text: "View Industry Frameworks", href: "/industries" },
      stats: { value: "100%", label: "Evidence-Based Compliance" },
    },
    {
      id: 4,
      tag: "Farm-to-Fork Supply Chain Safeguards",
      title: "Fresh Produce, Dairy & Logistics",
      titleHighlight: "Biological & Chemical Safeguards",
      description:
        "Mitigating microbiological cross-contamination, physical hazards, and pesticide risks across post-harvest grading, cold logistics, centralized kitchens, and food distribution.",
      image: "/images/training-bsc-agriculture.jpg",
      badges: ["Farm-to-Fork Scope", "Codex Alimentarius Code", "Pesticide & Microbial QA"],
      primaryCta: { text: "Discover Supply Chain QA", href: "/services/quality-assurance" },
      secondaryCta: { text: "Collaborate With Us", href: "/collaborations" },
      stats: { value: "24/7", label: "Technical Desk Support" },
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
      color: "border-blue-500 bg-blue-50/50",
    },
    {
      id: "eosh",
      title: "EOSH UK ACCREDITED PARTNER",
      subtitle: "International Award Scope in Food Safety & Hygiene Management",
      image: "/images/cert-eosh.png",
      tag: "International Qualification",
      color: "border-emerald-500 bg-emerald-50/50",
    },
    {
      id: "bhramari",
      title: "BHRAMARI FOOD SAFETY ASSURANCE",
      subtitle: "Associated Technical Verification, Hygiene Scoring & Audits",
      image: "/images/cert-bhramari.png",
      tag: "Safety Assurance",
      color: "border-teal-500 bg-teal-50/50",
    },
    {
      id: "ibsp",
      title: "INTERNATIONAL BOARD OF SAFETY PROFESSIONALS",
      subtitle: "Professional Ethics & Certified Auditor Competency Standards",
      image: "/images/cert-ibsp.png",
      tag: "Auditor Council",
      color: "border-red-500 bg-red-50/50",
    },
    {
      id: "kalpom",
      title: "KALPOM INSTITUTIONAL AFFILIATION",
      subtitle: "Academia-Industry Collaboration & Curriculum Standardization",
      image: "/images/cert-kalpom.png",
      tag: "Academic Scope",
      color: "border-purple-500 bg-purple-50/50",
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

  const active = slides[currentSlide];

  return (
    <div className="w-full relative bg-surface-offwhite select-none">
      {/* ========================================================= */}
      {/* 1. HERO SLIDER BANNER (SLIDE WALA PHOTO & CONTENT)        */}
      {/* ========================================================= */}
      <div
        className="relative w-full overflow-hidden bg-slate-950 text-white min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex items-center"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Background Image Carousel with Smooth Fade & Zoom */}
        {slides.map((s, idx) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              idx === currentSlide ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Background Image */}
            <Image
              src={s.image}
              alt={s.title}
              fill
              priority={idx === 0}
              className={`object-cover object-center transform transition-transform duration-10000 ${
                idx === currentSlide ? "scale-105" : "scale-100"
              }`}
            />
            {/* High-Contrast Gradient Overlays for Readability in Brand Navy #002b4e */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#00182e]/95 via-[#002b4e]/85 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#00182e] via-transparent to-black/30" />
          </div>
        ))}

        {/* Content Container */}
        <div className="relative z-20 w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-12 xl:px-16">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Content Column */}
            <div key={active.id} className="lg:col-span-8 space-y-5 animate-in fade-in slide-in-from-left-4 duration-500">
              {/* Badge & Agency Scope Pill */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#4CAF50]/20 border border-[#81C784]/40 text-xs font-bold text-[#81C784] backdrop-blur-md">
                  <span className="w-2 h-2 rounded-full bg-[#4CAF50] animate-pulse" />
                  <ShieldCheck className="w-3.5 h-3.5 text-[#81C784]" />
                  <span>{active.tag}</span>
                </span>
                <span className="text-[11px] font-semibold text-white/70 bg-white/10 px-2.5 py-1 rounded-full backdrop-blur-sm hidden sm:inline">
                  Haridra Food Safety Assurance Pvt. Ltd.
                </span>
              </div>

              {/* Slide Headline */}
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-heading font-black text-white tracking-tight leading-[1.12]">
                {active.title}{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#81C784] to-[#4CAF50]">
                  {active.titleHighlight}
                </span>
              </h1>

              {/* Description */}
              <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed max-w-2xl text-shadow">
                {active.description}
              </p>

              {/* Slide Badges */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {active.badges.map((b) => (
                  <span
                    key={b}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-100 bg-white/10 border border-white/20 px-3 py-1 rounded-lg backdrop-blur-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#4CAF50]" />
                    <span>{b}</span>
                  </span>
                ))}
              </div>

              {/* Call-to-Actions */}
              <div className="pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
                <Link
                  href={active.primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 bg-[#4CAF50] hover:bg-[#388e3c] text-white font-black px-7 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 text-sm group"
                >
                  <span>{active.primaryCta.text}</span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  href={active.secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white hover:text-[#004B87] text-white border border-white/30 font-bold px-6 py-3.5 rounded-xl backdrop-blur-md transition-all duration-200 text-sm"
                >
                  <GraduationCap className="w-4 h-4 text-[#81C784]" />
                  <span>{active.secondaryCta.text}</span>
                </Link>
              </div>
            </div>

            {/* Right Card Column: Slide Trust Badge & Live Stat */}
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end justify-center">
              <div className="w-full max-w-sm rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 p-5 shadow-2xl text-white space-y-4">
                <div className="flex items-center justify-between border-b border-white/15 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#4CAF50] animate-ping" />
                    <span className="text-xs uppercase font-mono tracking-wider text-[#81C784]">
                      Verified Standard
                    </span>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-[#4CAF50]/30 text-[#81C784]">
                    Active Scope
                  </span>
                </div>

                <div className="space-y-1">
                  <div className="text-3xl sm:text-4xl font-heading font-black text-white">
                    {active.stats.value}
                  </div>
                  <div className="text-xs text-slate-300 font-semibold uppercase tracking-wider">
                    {active.stats.label}
                  </div>
                </div>

                {/* Accreditations Row in Card */}
                <div className="pt-2 border-t border-white/10">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-white/70 mb-2">
                    Accredited Authority & Recognition
                  </div>
                  <div className="flex items-center justify-between bg-black/30 p-2 rounded-xl border border-white/10">
                    <span className="text-xs font-bold text-white">ISO 9001:2015</span>
                    <span className="text-white/40">•</span>
                    <span className="text-xs font-bold text-[#81C784]">EOSH UK</span>
                    <span className="text-white/40">•</span>
                    <span className="text-xs font-bold text-white">Bhramari</span>
                    <span className="text-white/40">•</span>
                    <span className="text-xs font-bold text-[#81C784]">IBSP</span>
                  </div>
                </div>

                {/* Slide indicator pill */}
                <div className="flex items-center justify-between text-xs text-slate-300 font-mono pt-1">
                  <span>Slide 0{currentSlide + 1} / 0{slides.length}</span>
                  <div className="flex gap-1.5">
                    {slides.map((_, i) => (
                      <span
                        key={i}
                        className={`w-2 h-2 rounded-full transition-all duration-300 ${
                          i === currentSlide ? "w-6 bg-[#4CAF50]" : "bg-white/40"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Left & Right Arrow Buttons */}
        <button
          onClick={prevSlide}
          className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/40 hover:bg-[#004B87] text-white border border-white/20 backdrop-blur-md transition-all duration-200 focus:outline-none"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 p-2.5 sm:p-3 rounded-full bg-black/40 hover:bg-[#004B87] text-white border border-white/20 backdrop-blur-md transition-all duration-200 focus:outline-none"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        {/* Bottom Slide Indicators Bar */}
        <div className="absolute bottom-4 left-0 right-0 z-30 flex items-center justify-center gap-2">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              onClick={() => goToSlide(idx)}
              className={`h-2 rounded-full transition-all duration-300 ${
                idx === currentSlide
                  ? "w-8 bg-[#4CAF50] ring-2 ring-[#81C784]/60"
                  : "w-2.5 bg-white/50 hover:bg-white"
              }`}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. CERTIFICATES & ACCREDITATIONS CAROUSEL / SHOWCASE      */}
      {/* ========================================================= */}
      <section className="w-full bg-[#f8faf8] border-b border-slate-200 py-10 sm:py-14 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-8">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#e8f5e9] border border-[#c8e6c9] text-xs font-bold text-[#1b5e20]">
              <Award className="w-4 h-4 text-[#4CAF50]" />
              <span>Official Institutional Accreditations</span>
            </div>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-slate-900 tracking-tight">
              Verified Certifications & Accreditations
            </h2>
            <p className="text-sm text-slate-600 font-medium">
              Haridra Food Safety Assurance operates under verified national and international quality accreditations ensuring statutory compliance and audit credibility.
            </p>
          </div>

          {/* Certificates Grid with Direct Badges from Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {certificates.map((cert) => (
              <div
                key={cert.id}
                className={`p-4 rounded-2xl bg-white border-2 ${cert.color} shadow-soft-md hover:shadow-soft-lg transition-all duration-200 flex flex-col items-center text-center group`}
              >
                {/* Certificate Badge Image */}
                <div className="w-20 h-24 relative flex items-center justify-center p-2 mb-3 bg-white rounded-xl shadow-inner border border-slate-100 group-hover:scale-105 transition-transform">
                  <Image
                    src={cert.image}
                    alt={cert.title}
                    width={80}
                    height={100}
                    className="max-h-20 max-w-full object-contain"
                  />
                </div>

                <span className="text-[10px] font-bold uppercase tracking-wider text-[#004B87] mb-1">
                  {cert.tag}
                </span>

                <h3 className="text-xs font-black text-slate-900 font-heading leading-tight mb-1">
                  {cert.title}
                </h3>

                <p className="text-[11px] text-slate-600 font-medium leading-relaxed mt-auto pt-2">
                  {cert.subtitle}
                </p>
              </div>
            ))}
          </div>

          {/* Full Accreditations Strip Showcase */}
          <div className="p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-soft-sm flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="p-3 rounded-xl bg-[#e8f5e9] text-[#1b5e20] shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#4CAF50]" />
              </div>
              <div>
                <h4 className="text-sm font-black text-slate-900 font-heading">
                  All Accreditations Officially Maintained
                </h4>
                <p className="text-xs text-slate-500 font-medium">
                  Verified by ISO 9001:2015, EOSH UK, Bhramari, IBSP & KALPOM frameworks.
                </p>
              </div>
            </div>

            <div className="shrink-0 flex items-center">
              <Image
                src="/images/accreditations-strip.png"
                alt="Full Accreditation Badges Strip"
                width={360}
                height={80}
                className="h-10 sm:h-12 w-auto object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* 4. FOOD SAFETY IN ACTION (PHOTOS OF FOOD & AUDIT WORK)    */}
      {/* ========================================================= */}
      <section className="w-full bg-white border-b border-slate-200 py-10 sm:py-14 px-4 sm:px-6 lg:px-12">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-[#4CAF50] mb-1">
                <Sparkles className="w-4 h-4 text-[#4CAF50]" />
                <span>Operational Food Safety In Practice</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-heading font-black text-slate-900 tracking-tight">
                Safeguarding Every Segment of the Food Ecosystem
              </h2>
            </div>
            <Link
              href="/industries"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#004B87] hover:text-[#4CAF50] transition-colors"
            >
              <span>Explore All Sectors</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* 4 Rich Food Safety Visual Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {/* Food Photo 1 */}
            <div className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-soft-sm hover:shadow-soft-md transition-all">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/training-bsc-food-science.jpg"
                  alt="Microbiological Food Testing & Quality Laboratory"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#004B87] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                  Laboratory QA
                </div>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-heading font-black text-sm text-slate-900 group-hover:text-[#004B87] transition-colors">
                  Food Science & Microbial Testing
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Pathogen identification, physicochemical profiling, and shelf-life verification in accredited testing environments.
                </p>
              </div>
            </div>

            {/* Food Photo 2 */}
            <div className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-soft-sm hover:shadow-soft-md transition-all">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/training-btech-food-tech.jpg"
                  alt="Industrial Food Processing Line"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#4CAF50] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                  Plant Processing
                </div>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-heading font-black text-sm text-slate-900 group-hover:text-[#004B87] transition-colors">
                  Industrial Processing Lines
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Hygienic manufacturing controls, thermal sterilization records, and automated packaging contamination shields.
                </p>
              </div>
            </div>

            {/* Food Photo 3 */}
            <div className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-soft-sm hover:shadow-soft-md transition-all">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/training-bsc-agriculture.jpg"
                  alt="Fresh Agricultural Produce & Farm Safety"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-[#1b5e20] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                  Farm Produce
                </div>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-heading font-black text-sm text-slate-900 group-hover:text-[#004B87] transition-colors">
                  Farm-to-Fork Agricultural Safety
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
                  Good Agricultural Practices (GAP), post-harvest hygiene, pesticide residue controls, and cold chain handling.
                </p>
              </div>
            </div>

            {/* Food Photo 4 */}
            <div className="group rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-soft-sm hover:shadow-soft-md transition-all">
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src="/images/training-bsc-hotel-mgmt.jpg"
                  alt="Commercial Kitchens & Hospitality Hygiene"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 bg-amber-600 text-white text-[10px] font-bold px-2 py-0.5 rounded shadow">
                  Kitchens & QSR
                </div>
              </div>
              <div className="p-4 space-y-1">
                <h4 className="font-heading font-black text-sm text-slate-900 group-hover:text-[#004B87] transition-colors">
                  Hospitality & Commercial Kitchens
                </h4>
                <p className="text-xs text-slate-500 leading-relaxed font-medium">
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
