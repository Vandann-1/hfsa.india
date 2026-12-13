"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ShieldCheck,
  ChevronDown,
  Menu,
  X,
  PhoneCall,
  GraduationCap,
  ClipboardCheck,
  CheckCircle2,
  Cpu,
  Users,
  ArrowRight,
  BookOpen,
  Factory,
  FileCheck2,
  Award,
} from "lucide-react";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [grievanceModalOpen, setGrievanceModalOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  const [mobileExpanded, setMobileExpanded] = useState<{ [key: string]: boolean }>({});

  const pathname = usePathname();

  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const toggleMobileAccordion = (key: string) => {
    setMobileExpanded((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const handleMouseEnter = (key: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(key);
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 220);
  };

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  const servicesList = [
    {
      title: "Food Safety Consultancy",
      href: "/services/food-safety-consultancy",
      icon: ShieldCheck,
      desc: "HACCP, GMP & statutory regulatory compliance systems",
    },
    {
      title: "Food Safety Audits",
      href: "/services/food-safety-audits",
      icon: ClipboardCheck,
      desc: "Independent hygiene ratings & supply chain verification",
    },
    {
      title: "Quality Assurance",
      href: "/services/quality-assurance",
      icon: CheckCircle2,
      desc: "Process standardization, CCP monitoring & QA controls",
    },
    {
      title: "Technical Consultancy",
      href: "/services/technical-consultancy",
      icon: Cpu,
      desc: "Sanitary engineering, plant layout & equipment validation",
    },
    {
      title: "Professional Training",
      href: "/services/professional-training",
      icon: GraduationCap,
      desc: "Industry-standard workforce training & certified cohorts",
    },
    {
      title: "Academic Collaboration",
      href: "/services/industry-academia-collaboration",
      icon: Users,
      desc: "University MoUs, student internships & campus bootcamps",
    },
  ];

  const trainingList = [
    {
      title: "Award in Food Safety Management",
      href: "/training-programs/award-in-food-safety-management",
      desc: "Advanced supervisory & corporate food safety governance",
      icon: Award,
    },
    {
      title: "Award in Basic Food Safety",
      href: "/training-programs/award-in-basic-food-safety",
      desc: "Core hygiene rules, contamination control & food handling",
      icon: ShieldCheck,
    },
    {
      title: "Award in Food Quality Control (FQC)",
      href: "/training-programs/award-in-food-quality-control-fqc",
      desc: "Physicochemical testing, microbiological checks & QC logs",
      icon: CheckCircle2,
    },
    {
      title: "Award in Food Safety Manufacturing",
      href: "/training-programs/award-in-food-safety-manufacturing",
      desc: "Production line hygiene, sanitation SOPs & line clearance",
      icon: Factory,
    },
    {
      title: "Student Academic Specializations",
      href: "/training-programs#academic-backgrounds",
      desc: "B.Tech Food Tech, B.Sc Food Science, Agriculture & Hotel Mgmt",
      icon: GraduationCap,
    },
  ];

  const resourcesList = [
    {
      title: "Food Safety vs Food Quality Guide",
      href: "/resources/food-safety-vs-food-quality-standards-compliance-framework",
      icon: ShieldCheck,
      desc: "Mandatory safety parameters vs quality attributes",
    },
    {
      title: "Articles & Knowledge Hub",
      href: "/resources",
      icon: BookOpen,
      desc: "Regulatory briefs, HACCP guides, and compliance notes",
    },
    {
      title: "Industries We Serve",
      href: "/industries",
      icon: Factory,
      desc: "Manufacturing, processing, QSR, cloud kitchens, cold chain",
    },
    {
      title: "Academic & Industry Collaborations",
      href: "/collaborations",
      icon: Users,
      desc: "University MoUs, student bootcamps & institutional tie-ups",
    },
    {
      title: "Audit Checklists & SOP Templates",
      href: "/resources#tools",
      icon: FileCheck2,
      desc: "Daily hygiene logs, temperature charts & regulatory checklists",
    },
  ];

  const desktopLinkBase =
    "whitespace-nowrap px-3 xl:px-3.5 py-2 text-[13px] xl:text-sm font-semibold transition-colors flex items-center gap-1 border-b-2";

  return (
    <>
      {/* ========================================================= */}
      {/* BRAND & ACCREDITATIONS BAR                                */}
      {/* ========================================================= */}
      <header className="w-full bg-[#FDFCF8] border-b border-[#E6E2D8] py-3 sm:py-3.5 relative z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            {/* Left: Haridra Food Safety Assurance Logo + Name */}
            <Link href="/" className="flex items-center gap-3.5 group shrink-0">
              <div className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 shrink-0">
                <Image
                  src="/images/haridra-full-logo.png"
                  alt="Haridra Food Safety Assurance Official Emblem"
                  width={191}
                  height={193}
                  className="object-contain w-full h-full mix-blend-multiply group-hover:scale-105 transition-transform duration-200"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-bold text-xl sm:text-2xl tracking-tight text-[#161616] group-hover:text-[#004B87] transition-colors leading-none">
                  HARIDRA
                </span>
                <span className="text-[10px] sm:text-[11px] tracking-[0.14em] font-bold uppercase text-[#2E7D32] font-sans mt-1 leading-tight">
                  Food Safety Assurance
                </span>
              </div>
            </Link>

            {/* Right: Partner & Accreditation Badges (Desktop Only) */}
            <div className="hidden lg:flex items-center gap-4">
              <div className="flex flex-col items-end pr-4 border-r border-[#E6E2D8]">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#161616]">
                  Accredited &amp; Affiliated
                </span>
                <span className="text-[10px] text-[#4a4a46] font-medium">
                  ISO 9001:2015 • EOSH UK • Bhramari
                </span>
              </div>
              <div className="relative h-11 xl:h-12 w-auto flex items-center">
                <Image
                  src="/images/accreditations-strip.png"
                  alt="Accreditations: Bhramari, ISO 9001:2015, EOSH UK, IBSP, KALPOM"
                  width={774}
                  height={186}
                  className="h-10 xl:h-12 w-auto object-contain mix-blend-multiply"
                  priority
                />
              </div>
            </div>
          </div>
      </header>

      {/* ========================================================= */}
      {/* MAIN NAVIGATION BAR (SCROLLS NATURALLY WITH PAGE)         */}
      {/* ========================================================= */}
      <nav
        ref={navRef}
        className="w-full h-14 bg-[#FDFCF8] border-b border-[#E6E2D8] relative z-50"
      >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full">
            <div className="flex items-center justify-between h-full gap-4">
              {/* DESKTOP NAVIGATION MENU */}
              <div className="hidden lg:flex items-center gap-1 xl:gap-2">
                {/* 1. Home (Direct Link) */}
                <Link
                  href="/"
                  className={`${desktopLinkBase} ${
                    isActive("/") && pathname === "/"
                      ? "text-[#004B87] border-[#004B87]"
                      : "text-[#161616] border-transparent hover:text-[#004B87] hover:border-[#004B87]/40"
                  }`}
                >
                  Home
                </Link>

                {/* 2. About Us (Direct Link — No Dropdown) */}
                <Link
                  href="/about"
                  className={`${desktopLinkBase} ${
                    isActive("/about")
                      ? "text-[#004B87] border-[#004B87]"
                      : "text-[#161616] border-transparent hover:text-[#004B87] hover:border-[#004B87]/40"
                  }`}
                >
                  About Us
                </Link>

                {/* 3. Services (Dropdown) */}
                <div
                  className="relative group h-14 flex items-center"
                  onMouseEnter={() => handleMouseEnter("services")}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/services"
                    className={`${desktopLinkBase} ${
                      isActive("/services")
                        ? "text-[#004B87] border-[#004B87]"
                        : "text-[#161616] border-transparent hover:text-[#004B87] hover:border-[#004B87]/40"
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
                  </Link>

                  <div
                    className={`absolute top-full left-0 pt-1.5 z-[100] transition-all duration-200 ${
                      activeDropdown === "services"
                        ? "opacity-100 visible pointer-events-auto"
                        : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="w-96 bg-[#ffffff] shadow-xl border border-[#E6E2D8] p-3 text-[#161616]">
                      <div className="px-3 py-2 border-b border-[#E6E2D8] mb-1">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#004B87]">
                          Advisory &amp; Compliance
                        </span>
                      </div>
                      {servicesList.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 hover:bg-[#FDFCF8] transition-colors group/item"
                        >
                          <div className="p-2 bg-[#F4F1EA] text-[#2E7D32] group-hover/item:bg-[#2E7D32] group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-semibold text-[#161616] group-hover/item:text-[#004B87] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-xs text-[#4a4a46] leading-snug line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-[#E6E2D8] mt-1">
                        <Link
                          href="/services"
                          className="flex items-center justify-between text-xs font-semibold text-[#004B87] hover:bg-[#FDFCF8] p-2 transition-colors"
                        >
                          <span>View All Advisory Solutions</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Training (Dropdown) */}
                <div
                  className="relative group h-14 flex items-center"
                  onMouseEnter={() => handleMouseEnter("training")}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/training-programs"
                    className={`${desktopLinkBase} ${
                      isActive("/training-programs")
                        ? "text-[#004B87] border-[#004B87]"
                        : "text-[#161616] border-transparent hover:text-[#004B87] hover:border-[#004B87]/40"
                    }`}
                  >
                    <span>Training</span>
                    <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
                  </Link>

                  <div
                    className={`absolute top-full left-0 pt-1.5 z-[100] transition-all duration-200 ${
                      activeDropdown === "training"
                        ? "opacity-100 visible pointer-events-auto"
                        : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="w-[410px] bg-[#ffffff] shadow-xl border border-[#E6E2D8] p-3 text-[#161616]">
                      <div className="px-3 py-2 border-b border-[#E6E2D8] mb-1">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#2E7D32]">
                          Courses &amp; Certifications
                        </span>
                      </div>
                      {trainingList.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 hover:bg-[#FDFCF8] transition-colors group/item"
                        >
                          <div className="p-2 bg-[#F4F1EA] text-[#2E7D32] group-hover/item:bg-[#2E7D32] group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-[#161616] group-hover/item:text-[#004B87] transition-colors truncate">
                              {item.title}
                            </div>
                            <div className="text-xs text-[#4a4a46] leading-snug line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-[#E6E2D8] mt-1">
                        <Link
                          href="/training-programs"
                          className="flex items-center justify-between text-xs font-semibold text-[#004B87] hover:bg-[#FDFCF8] p-2 transition-colors"
                        >
                          <span>Explore All 32 Courses &amp; Modules</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. Resources (Dropdown) */}
                <div
                  className="relative group h-14 flex items-center"
                  onMouseEnter={() => handleMouseEnter("resources")}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/resources"
                    className={`${desktopLinkBase} ${
                      isActive("/resources")
                        ? "text-[#004B87] border-[#004B87]"
                        : "text-[#161616] border-transparent hover:text-[#004B87] hover:border-[#004B87]/40"
                    }`}
                  >
                    <span>Resources</span>
                    <ChevronDown className="w-3.5 h-3.5 group-hover:rotate-180 transition-transform duration-200" />
                  </Link>

                  <div
                    className={`absolute top-full left-0 pt-1.5 z-[100] transition-all duration-200 ${
                      activeDropdown === "resources"
                        ? "opacity-100 visible pointer-events-auto"
                        : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="w-[410px] bg-[#ffffff] shadow-xl border border-[#E6E2D8] p-3 text-[#161616]">
                      <div className="px-3 py-2 border-b border-[#E6E2D8] mb-1">
                        <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#004B87]">
                          Knowledge, Sectors &amp; Guides
                        </span>
                      </div>
                      {resourcesList.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 hover:bg-[#FDFCF8] transition-colors group/item"
                        >
                          <div className="p-2 bg-[#F4F1EA] text-[#2E7D32] group-hover/item:bg-[#2E7D32] group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-semibold text-[#161616] group-hover/item:text-[#004B87] transition-colors truncate">
                              {item.title}
                            </div>
                            <div className="text-xs text-[#4a4a46] leading-snug line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-[#E6E2D8] mt-1">
                        <Link
                          href="/resources"
                          className="flex items-center justify-between text-xs font-semibold text-[#004B87] hover:bg-[#FDFCF8] p-2 transition-colors"
                        >
                          <span>Browse All Guides &amp; Resources</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 6. Gallery (Direct Link — No Dropdown) */}
                <Link
                  href="/gallery"
                  className={`${desktopLinkBase} ${
                    isActive("/gallery")
                      ? "text-[#004B87] border-[#004B87]"
                      : "text-[#161616] border-transparent hover:text-[#004B87] hover:border-[#004B87]/40"
                  }`}
                >
                  Gallery
                </Link>

                {/* 7. Contact (Direct Link — No Dropdown) */}
                <Link
                  href="/contact"
                  className={`${desktopLinkBase} ${
                    isActive("/contact")
                      ? "text-[#004B87] border-[#004B87]"
                      : "text-[#161616] border-transparent hover:text-[#004B87] hover:border-[#004B87]/40"
                  }`}
                >
                  Contact
                </Link>
              </div>

              {/* Desktop Right Actions */}
              <div className="hidden lg:flex items-center gap-4 shrink-0">
                <a
                  href="tel:+919791082789"
                  className="hidden xl:flex items-center gap-2 text-[#161616] hover:text-[#004B87] transition-colors font-semibold text-sm whitespace-nowrap"
                  title="Call Haridra Assurance"
                >
                  <PhoneCall className="w-4 h-4 text-[#004B87]" />
                  <span>+91 97910 82789</span>
                </a>

                <Link
                  href="/contact"
                  className="whitespace-nowrap inline-flex items-center gap-2 bg-[#2E7D32] hover:bg-[#004B87] text-white text-xs font-semibold px-4 py-2.5 transition-colors uppercase tracking-wider"
                >
                  <ShieldCheck className="w-4 h-4" />
                  <span>Enquire Now</span>
                </Link>
              </div>

              {/* MOBILE BAR */}
              <div className="lg:hidden flex items-center justify-between w-full">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-1.5 text-[#161616] hover:bg-[#F4F1EA] transition-colors flex items-center gap-2 focus:outline-none"
                  aria-label="Toggle Navigation Menu"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6 text-[#161616] stroke-[2.2]" />
                  ) : (
                    <Menu className="w-6 h-6 text-[#161616] stroke-[2.2]" />
                  )}
                  <span className="text-xs font-bold tracking-wider uppercase text-[#161616]">
                    Menu
                  </span>
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href="https://wa.me/919791082789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-[#2E7D32] text-white hover:bg-[#004B87] transition-colors"
                    title="WhatsApp Us"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                  <Link
                    href="/contact"
                    className="text-xs font-semibold px-3.5 py-2 bg-[#2E7D32] text-white hover:bg-[#004B87] transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          </div>

      </nav>

      {/* FULL-SCREEN EDITORIAL MOBILE MENU OVERLAY */}
      {mobileMenuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="lg:hidden fixed inset-0 z-[100] bg-[#FDFCF8] text-[#161616] flex flex-col justify-between overflow-y-auto"
        >
              {/* Top Close Bar */}
              <div className="flex items-center justify-end px-6 pt-5 pb-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  className="p-2 text-[#161616] hover:text-[#004B87] transition-colors focus:outline-none cursor-pointer"
                  aria-label="Close Navigation Menu"
                >
                  <X className="w-7 h-7 stroke-[1.75]" />
                </button>
              </div>

              {/* Centered Editorial Links */}
              <div className="flex-1 flex flex-col items-center justify-center px-6 py-6 space-y-5 w-full">
                {/* 1. Home (Direct Link) */}
                <Link
                  href="/"
                  className={`text-[22px] sm:text-2xl font-heading font-normal tracking-[-0.02em] transition-colors ${
                    isActive("/") && pathname === "/"
                      ? "text-[#004B87]"
                      : "text-[#161616] hover:text-[#004B87]"
                  }`}
                >
                  Home
                </Link>

                {/* 2. About Us (Direct Link — No Dropdown) */}
                <Link
                  href="/about"
                  className={`text-[22px] sm:text-2xl font-heading font-normal tracking-[-0.02em] transition-colors ${
                    isActive("/about")
                      ? "text-[#004B87]"
                      : "text-[#161616] hover:text-[#004B87]"
                  }`}
                >
                  About Us
                </Link>

                {/* 3. Services (Centered Label + Right Chevron) */}
                <div className="w-full max-w-xs flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => toggleMobileAccordion("services")}
                    aria-expanded={Boolean(mobileExpanded["services"])}
                    className={`w-full grid grid-cols-[1fr_auto_1fr] items-center text-[22px] sm:text-2xl font-heading font-normal tracking-[-0.02em] transition-colors cursor-pointer ${
                      isActive("/services") || mobileExpanded["services"]
                        ? "text-[#004B87]"
                        : "text-[#161616] hover:text-[#004B87]"
                    }`}
                  >
                    <span />
                    <span>Services</span>
                    <span className="flex justify-end pr-2">
                      <ChevronDown
                        className={`w-5 h-5 stroke-[1.75] transition-transform duration-200 ${
                          mobileExpanded["services"] ? "rotate-180 text-[#004B87]" : ""
                        }`}
                      />
                    </span>
                  </button>
                  {mobileExpanded["services"] && (
                    <div className="mt-3 pb-2 space-y-2.5 text-center w-full border-y border-[#E6E2D8] py-3">
                      <Link
                        href="/services"
                        className="block text-sm font-semibold text-[#004B87]"
                      >
                        All Advisory Services
                      </Link>
                      {servicesList.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block text-sm text-[#4a4a46] hover:text-[#004B87] transition-colors"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* 4. Training (Centered Label + Right Chevron) */}
                <div className="w-full max-w-xs flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => toggleMobileAccordion("training")}
                    aria-expanded={Boolean(mobileExpanded["training"])}
                    className={`w-full grid grid-cols-[1fr_auto_1fr] items-center text-[22px] sm:text-2xl font-heading font-normal tracking-[-0.02em] transition-colors cursor-pointer ${
                      isActive("/training-programs") || mobileExpanded["training"]
                        ? "text-[#004B87]"
                        : "text-[#161616] hover:text-[#004B87]"
                    }`}
                  >
                    <span />
                    <span>Training</span>
                    <span className="flex justify-end pr-2">
                      <ChevronDown
                        className={`w-5 h-5 stroke-[1.75] transition-transform duration-200 ${
                          mobileExpanded["training"] ? "rotate-180 text-[#004B87]" : ""
                        }`}
                      />
                    </span>
                  </button>
                  {mobileExpanded["training"] && (
                    <div className="mt-3 pb-2 space-y-2.5 text-center w-full border-y border-[#E6E2D8] py-3">
                      <Link
                        href="/training-programs"
                        className="block text-sm font-semibold text-[#2E7D32]"
                      >
                        Explore All Training Programs
                      </Link>
                      {trainingList.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="block text-sm text-[#4a4a46] hover:text-[#004B87] transition-colors"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* 5. Resources (Centered Label + Right Chevron) */}
                <div className="w-full max-w-xs flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => toggleMobileAccordion("resources")}
                    aria-expanded={Boolean(mobileExpanded["resources"])}
                    className={`w-full grid grid-cols-[1fr_auto_1fr] items-center text-[22px] sm:text-2xl font-heading font-normal tracking-[-0.02em] transition-colors cursor-pointer ${
                      isActive("/resources") || mobileExpanded["resources"]
                        ? "text-[#004B87]"
                        : "text-[#161616] hover:text-[#004B87]"
                    }`}
                  >
                    <span />
                    <span>Resources</span>
                    <span className="flex justify-end pr-2">
                      <ChevronDown
                        className={`w-5 h-5 stroke-[1.75] transition-transform duration-200 ${
                          mobileExpanded["resources"] ? "rotate-180 text-[#004B87]" : ""
                        }`}
                      />
                    </span>
                  </button>
                  {mobileExpanded["resources"] && (
                    <div className="mt-3 pb-2 space-y-2.5 text-center w-full border-y border-[#E6E2D8] py-3">
                      {resourcesList.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="block text-sm text-[#4a4a46] hover:text-[#004B87] transition-colors"
                        >
                          {item.title}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                {/* 6. Gallery (Direct Link — No Dropdown) */}
                <Link
                  href="/gallery"
                  className={`text-[22px] sm:text-2xl font-heading font-normal tracking-[-0.02em] transition-colors ${
                    isActive("/gallery")
                      ? "text-[#004B87]"
                      : "text-[#161616] hover:text-[#004B87]"
                  }`}
                >
                  Gallery
                </Link>

                {/* 7. Contact (Direct Link — No Dropdown) */}
                <Link
                  href="/contact"
                  className={`text-[22px] sm:text-2xl font-heading font-normal tracking-[-0.02em] transition-colors ${
                    isActive("/contact")
                      ? "text-[#004B87]"
                      : "text-[#161616] hover:text-[#004B87]"
                  }`}
                >
                  Contact
                </Link>
              </div>

              {/* Minimal Bottom Action Footer */}
              <div className="px-6 py-6 border-t border-[#E6E2D8] flex flex-wrap items-center justify-center gap-5 text-xs shrink-0">
                <a
                  href="tel:+919791082789"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#004B87]"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>+91 97910 82789</span>
                </a>
                <span className="text-[#E6E2D8]">|</span>
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setGrievanceModalOpen(true);
                  }}
                  className="font-semibold text-[#4a4a46] hover:text-[#004B87] cursor-pointer"
                >
                  Grievance Matrix
                </button>
              </div>
            </div>
      )}

      {/* ========================================================= */}
      {/* GRIEVANCE REDRESSAL MATRIX MODAL                          */}
      {/* ========================================================= */}
      {grievanceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-[#ffffff] max-w-2xl w-full p-6 shadow-2xl border border-[#E6E2D8] relative max-h-[90vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setGrievanceModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-[#4a4a46] hover:text-[#161616] hover:bg-[#FDFCF8] transition-colors"
              aria-label="Close Grievance Matrix"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 bg-[#FDFCF8] text-[#004B87]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-semibold text-[#161616]">
                  Student &amp; Client Grievance Redressal Matrix
                </h3>
                <p className="text-xs text-[#4a4a46] font-medium">
                  Haridra Food Safety Assurance Pvt. Ltd. • Quality &amp; Ethics Governance
                </p>
              </div>
            </div>

            <p className="text-xs text-[#4a4a46] leading-relaxed mb-5">
              We are committed to maintaining the highest ethical and professional standards in technical advisory, independent hygiene audits, and professional training cohorts. If you have an inquiry, assessment dispute, or operational grievance, our transparent 3-tier escalation matrix ensures timely resolution.
            </p>

            <div className="space-y-3 mb-6">
              <div className="p-3.5 border border-[#E6E2D8] bg-[#FDFCF8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#004B87] text-white">
                      Level 1
                    </span>
                    <h4 className="text-sm font-semibold text-[#161616]">
                      Technical &amp; Training Support Desk
                    </h4>
                  </div>
                  <p className="text-xs text-[#4a4a46] mt-1">
                    First point of contact for batch schedules, materials, and service queries.
                  </p>
                </div>
                <div className="text-right sm:shrink-0">
                  <span className="inline-block text-[11px] font-semibold text-[#161616] bg-[#ffffff] border border-[#E6E2D8] px-2 py-1">
                    SLA: Within 24 Hours
                  </span>
                  <div className="text-[11px] text-[#4a4a46] font-semibold mt-0.5">
                    WhatsApp: 9791082789
                  </div>
                </div>
              </div>

              <div className="p-3.5 border border-[#E6E2D8] bg-[#FDFCF8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#004B87] text-white">
                      Level 2
                    </span>
                    <h4 className="text-sm font-semibold text-[#161616]">
                      Academic Dean &amp; Lead Auditor
                    </h4>
                  </div>
                  <p className="text-xs text-[#4a4a46] mt-1">
                    Evaluation review, exam result clarification, or audit report observations.
                  </p>
                </div>
                <div className="text-right sm:shrink-0">
                  <span className="inline-block text-[11px] font-semibold text-[#161616] bg-[#ffffff] border border-[#E6E2D8] px-2 py-1">
                    SLA: Within 48 Hours
                  </span>
                  <div className="text-[11px] text-[#4a4a46] font-semibold mt-0.5">
                    Email: grievance@haridrafoodsafety.com
                  </div>
                </div>
              </div>

              <div className="p-3.5 border border-[#E6E2D8] bg-[#FDFCF8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-[#004B87] text-white">
                      Level 3
                    </span>
                    <h4 className="text-sm font-semibold text-[#161616]">
                      Executive Appellate Committee
                    </h4>
                  </div>
                  <p className="text-xs text-[#4a4a46] mt-1">
                    Unresolved Level 2 matters escalated to the Directorate for formal determination.
                  </p>
                </div>
                <div className="text-right sm:shrink-0">
                  <span className="inline-block text-[11px] font-semibold text-[#161616] bg-[#ffffff] border border-[#E6E2D8] px-2 py-1">
                    SLA: Within 72 Hours
                  </span>
                  <div className="text-[11px] text-[#4a4a46] font-semibold mt-0.5">
                    Formal Board Review
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-[#E6E2D8]">
              <span className="text-[11px] text-[#4a4a46] font-medium">
                Official Working Hours: Mon – Sat (09:30 AM – 06:30 PM IST)
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setGrievanceModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold text-[#4a4a46] hover:bg-[#FDFCF8] transition-colors w-full sm:w-auto text-center"
                >
                  Close
                </button>
                <Link
                  href="/contact?type=grievance"
                  onClick={() => setGrievanceModalOpen(false)}
                  className="px-4 py-2 text-xs font-semibold bg-[#004B87] hover:bg-[#2E7D32] text-white transition-colors w-full sm:w-auto text-center"
                >
                  Submit Formal Grievance
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
