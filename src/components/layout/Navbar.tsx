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
  ChevronRight,
  Sparkle,
  Sparkles,
  Building2,
  Award,
  FileText,
  Mail,
  MapPin,
  ExternalLink,
  AlertCircle,
  Check,
  Compass,
  Layers,
  HelpCircle,
} from "lucide-react";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [grievanceModalOpen, setGrievanceModalOpen] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const navRef = useRef<HTMLElement | null>(null);

  // Mobile accordion state
  const [mobileExpanded, setMobileExpanded] = useState<{ [key: string]: boolean }>({});

  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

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
    }, 250);
  };

  const toggleDropdown = (key: string, e: React.MouseEvent) => {
    e.preventDefault();
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown((prev) => (prev === key ? null : key));
  };

  const isActive = (path: string) => {
    if (path === "/" && pathname === "/") return true;
    if (path !== "/" && pathname.startsWith(path)) return true;
    return false;
  };

  // 1. Home Menu Items
  const homeList = [
    {
      title: "Corporate Overview",
      href: "/",
      desc: "Comprehensive food safety assurance, compliance & training",
      icon: Compass,
    },
    {
      title: "Core Service Pillars",
      href: "/#pillars",
      desc: "Consultancy, independent audits, QA & workforce upskilling",
      icon: Layers,
    },
    {
      title: "Accreditation Benchmarks",
      href: "/#accreditations",
      desc: "EOSH UK, ISO 9001:2015, Bhramari & national safety standards",
      icon: Award,
    },
    {
      title: "Industry Impact & Stats",
      href: "/#stats",
      desc: "Facilities audited, student placements & corporate partners",
      icon: Sparkles,
    },
  ];

  // 2. About Menu Items
  const aboutList = [
    {
      title: "About Haridra Assurance",
      href: "/about",
      desc: "Leading technical food safety & hygiene advisory firm",
      icon: Building2,
    },
    {
      title: "Our Mission & Vision",
      href: "/about#mission",
      desc: "Bridging academic science with practical industrial food safety",
      icon: ShieldCheck,
    },
    {
      title: "Accreditations & Standards",
      href: "/about#accreditations",
      desc: "EOSH UK, ISO 9001:2015, Bhramari & IBSP affiliations",
      icon: Award,
    },
    {
      title: "Advisory Leadership & Faculty",
      href: "/about#team",
      desc: "Certified lead auditors, food technologists & senior consultants",
      icon: Users,
    },
  ];

  // 3. Services Menu Items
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

  // 4. Training Programs Menu Items
  const trainingList = [
    {
      title: "Award in Food Safety Management",
      href: "/training-programs/award-in-food-safety-management",
      tag: "Management Level",
      desc: "Advanced supervisory & corporate food safety governance",
      icon: Award,
    },
    {
      title: "Award in Basic Food Safety",
      href: "/training-programs/award-in-basic-food-safety",
      tag: "Foundation",
      desc: "Core hygiene rules, contamination control & food handling",
      icon: ShieldCheck,
    },
    {
      title: "Award in Food Quality Control (FQC)",
      href: "/training-programs/award-in-food-quality-control-fqc",
      tag: "Laboratory & QC",
      desc: "Physicochemical testing, microbiological checks & QC logs",
      icon: CheckCircle2,
    },
    {
      title: "Award in Food Safety Manufacturing",
      href: "/training-programs/award-in-food-safety-manufacturing",
      tag: "Plant Operations",
      desc: "Production line hygiene, sanitation SOPs & cross-contamination prevention",
      icon: Factory,
    },
    {
      title: "Student Academic Specializations",
      href: "/training-programs#academic-backgrounds",
      tag: "4 Degree Tracks",
      desc: "Curated for B.Tech Food Tech, B.Sc Food Science, Agriculture & Hotel Mgmt",
      icon: GraduationCap,
    },
  ];

  // 5. Industries Menu Items
  const industriesList = [
    {
      title: "Food Processing & Manufacturing",
      href: "/industries",
      desc: "Packaging lines, ready-to-eat products, bakery & beverage plants",
      icon: Factory,
    },
    {
      title: "QSR, Cloud Kitchens & Dining",
      href: "/industries",
      desc: "Multi-outlet SOP standardization, food handling & hygiene grading",
      icon: Building2,
    },
    {
      title: "Cold Chain Logistics & Warehousing",
      href: "/industries",
      desc: "Temperature validation, fleet hygiene & perishables integrity",
      icon: ShieldCheck,
    },
    {
      title: "Hospitality & Institutional Catering",
      href: "/industries",
      desc: "Hotels, corporate cafeterias, healthcare & institutional dining",
      icon: Users,
    },
  ];

  // 6. Collaborations Menu Items
  const collaborationsList = [
    {
      title: "University & Academic MoUs",
      href: "/collaborations",
      desc: "Institutional agreements for structured student curriculum enhancement",
      icon: GraduationCap,
    },
    {
      title: "Student Placement & Bootcamps",
      href: "/collaborations",
      desc: "Hands-on audit training, mock inspections & career readiness",
      icon: Award,
    },
    {
      title: "Faculty Development Programs",
      href: "/collaborations",
      desc: "Upskilling educators on modern statutory & international compliance",
      icon: BookOpen,
    },
    {
      title: "Corporate Audit Partnerships",
      href: "/collaborations",
      desc: "Second-party audits & supplier quality verification frameworks",
      icon: Building2,
    },
  ];

  // 7. Resources Menu Items
  const resourcesList = [
    {
      title: "Food Safety vs Food Quality Guide",
      href: "/resources/food-safety-vs-food-quality-standards-compliance-framework",
      icon: Sparkle,
      badge: "Featured Comparison",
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

  // 8. Contact Menu Items
  const contactList = [
    {
      title: "Technical Consultation Desk",
      href: "/contact",
      desc: "Direct advisory assistance & corporate project discussions",
      icon: PhoneCall,
    },
    {
      title: "Course Enrollment & Admissions",
      href: "/contact?type=training",
      desc: "Student registrations, batch schedules & certification queries",
      icon: GraduationCap,
    },
    {
      title: "Institutional Collaboration Desk",
      href: "/contact?type=collaboration",
      desc: "University MoUs, campus training & faculty development queries",
      icon: Users,
    },
    {
      title: "Grievance & Escalation Portal",
      href: "/contact?type=grievance",
      desc: "Formal redressal channel with transparent SLA tracking",
      icon: AlertCircle,
    },
  ];

  return (
    <>
      <header className="w-full relative z-50">
        {/* ========================================================= */}
        {/* TIER 1: TOP CORPORATE CONTACT BAR (BRAND NAVY #002b4e)     */}
        {/* FULL WIDTH FROM UPPER STARTING EDGE TO END EDGE           */}
        {/* ========================================================= */}
        <div className="w-full bg-[#002b4e] text-white py-1.5 px-4 sm:px-6 lg:px-8 xl:px-10 border-b border-navy-950 text-xs select-none">
          <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-1.5 sm:gap-4">
            {/* Desktop Left Tagline / Identity */}
            <div className="hidden md:flex items-center gap-2 text-white/90">
              <span className="w-2 h-2 rounded-full bg-[#4CAF50] ring-2 ring-[#81C784]/40 animate-pulse" />
              <span className="font-semibold tracking-wide">
                Haridra Food Safety Assurance Pvt. Ltd.
              </span>
              <span className="text-white/60 text-[11px] font-normal">
                | Pioneers in Technical Advisory & Certified Training
              </span>
            </div>

            {/* Right Side (Both Desktop & Mobile): WhatsApp Number | Grievance Matrix | Learning Journey */}
            <div className="w-full sm:w-auto flex items-center justify-center sm:justify-end gap-2.5 sm:gap-3 text-[12px] font-medium tracking-tight">
              {/* WhatsApp + Phone */}
              <a
                href="https://wa.me/919791082789?text=Hello%20Haridra%20Food%20Safety%20Assurance%2C%20I%20would%20like%20to%20enquire%20about%20your%20services%20and%20training%20programs."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-white hover:text-[#81C784] transition-colors font-bold"
                title="Chat with us on WhatsApp"
              >
                {/* Official WhatsApp SVG Icon */}
                <svg
                  className="w-4 h-4 fill-current text-[#4CAF50]"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
                <span>9791082789</span>
              </a>

              <span className="text-white/40">|</span>

              {/* Grievance Matrix Button */}
              <button
                onClick={() => setGrievanceModalOpen(true)}
                className="text-white hover:text-[#81C784] transition-colors underline underline-offset-2 hover:no-underline"
                title="View Grievance Resolution & Redressal Protocol"
              >
                Grievance Matrix
              </button>

              <span className="text-white/40">|</span>

              {/* Learning Journey Link */}
              <Link
                href="/training-programs#learning-journey"
                className="text-white hover:text-[#81C784] transition-colors underline underline-offset-2 hover:no-underline"
                title="Explore the Food Safety Learning Pathway"
              >
                Learning Journey
              </Link>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* TIER 2: MIDDLE BRAND & ACCREDITATIONS (FULL WIDTH PURE WHITE) */}
        {/* ========================================================= */}
        <div className="w-full bg-white border-b border-slate-200 py-3 sm:py-4 px-4 sm:px-6 lg:px-8 xl:px-10">
          <div className="w-full flex items-center justify-between">
            {/* Left: Haridra Food Safety Assurance Logo + Name */}
            <Link href="/" className="flex items-center gap-3.5 sm:gap-4 group">
              <div className="relative w-14 h-14 sm:w-18 sm:h-18 md:w-20 md:h-20 shrink-0">
                <Image
                  src="/images/haridra-full-logo.png"
                  alt="Haridra Food Safety Assurance Official Emblem"
                  width={80}
                  height={80}
                  className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-200"
                  priority
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-black text-2xl sm:text-3xl tracking-tight text-[#004B87] group-hover:text-[#4CAF50] transition-colors leading-none">
                  HARIDRA
                </span>
                <span className="text-[11px] sm:text-[13px] tracking-wider font-extrabold uppercase text-[#1b5e20] font-heading mt-1 leading-tight">
                  Food Safety Assurance
                </span>
              </div>
            </Link>

            {/* Right: Partner & Accreditation Badges (Desktop Only, full strip) */}
            <div className="hidden lg:flex items-center gap-3">
              <div className="flex flex-col items-end pr-3 border-r border-slate-200">
                <span className="text-[11px] font-black uppercase tracking-wider text-[#004B87]">
                  Accredited & Affiliated
                </span>
                <span className="text-[10px] text-black font-bold">
                  Global & Statutory Benchmarks
                </span>
              </div>
              <div className="relative h-12 xl:h-14 w-auto flex items-center">
                <Image
                  src="/images/accreditations-strip.png"
                  alt="Accreditations: Bhramari, ISO 9001:2015, EOSH UK, IBSP, KALPOM"
                  width={391}
                  height={99}
                  className="h-11 xl:h-13 w-auto object-contain"
                  priority
                />
              </div>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* TIER 3: BOTTOM NAVIGATION BAR (CLEAN WHITE BACKGROUND)    */}
        {/* ALL SOLID BLACK TEXT - NO GREY - NO CLUTTERED BADGES      */}
        {/* ========================================================= */}
        <nav
          ref={navRef}
          className="w-full bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm transition-all duration-200"
        >
          <div className="w-full px-4 sm:px-6 lg:px-8 xl:px-10">
            <div className="w-full flex items-center justify-between h-14">
              {/* ----------------------------------------------------- */}
              {/* DESKTOP NAVIGATION MENU (PROPER ALL SOLID BLACK TEXT) */}
              {/* ----------------------------------------------------- */}
              <div className="hidden lg:flex items-center gap-1 xl:gap-2">
                {/* 1. Home Link */}
                <Link
                  href="/"
                  className={`px-3.5 py-2 text-sm font-bold text-black rounded-lg transition-colors hover:text-[#004B87] hover:bg-slate-100 ${
                    isActive("/") && pathname === "/" ? "bg-slate-100" : ""
                  }`}
                >
                  Home
                </Link>

                {/* 2. About Us (Dropdown) */}
                <div
                  className="relative group h-full flex items-center"
                  onMouseEnter={() => handleMouseEnter("about")}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/about"
                    className="px-3.5 py-2 text-sm font-bold text-black rounded-lg transition-colors flex items-center gap-1.5 hover:text-[#004B87] hover:bg-slate-100"
                  >
                    <span>About Us</span>
                    <ChevronDown className="w-3.5 h-3.5 text-black group-hover:rotate-180 transition-transform duration-200 stroke-[2.5]" />
                  </Link>

                  {/* Dropdown Card */}
                  <div
                    className={`absolute top-full left-0 pt-2 z-[100] transition-all duration-200 ${
                      activeDropdown === "about"
                        ? "opacity-100 visible pointer-events-auto"
                        : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="w-88 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 text-black">
                      <div className="px-3 py-2 border-b border-slate-100 mb-1">
                        <span className="text-[11px] font-black uppercase tracking-wider text-black">
                          Corporate Identity
                        </span>
                      </div>
                      {aboutList.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                        >
                          <div className="p-2 rounded-xl bg-[#e8f5e9] text-[#1b5e20] group-hover/item:bg-[#4CAF50] group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-black group-hover/item:text-[#004B87] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-xs text-black/85 font-medium leading-snug line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-slate-100 mt-1">
                        <Link
                          href="/about"
                          className="flex items-center justify-between text-xs font-bold text-black hover:text-[#004B87] p-2 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          <span>Explore Full Company Profile</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#4CAF50]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3. Services (Dropdown) */}
                <div
                  className="relative group h-full flex items-center"
                  onMouseEnter={() => handleMouseEnter("services")}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/services"
                    className="px-3.5 py-2 text-sm font-bold text-black rounded-lg transition-colors flex items-center gap-1.5 hover:text-[#004B87] hover:bg-slate-100"
                  >
                    <span>Services</span>
                    <ChevronDown className="w-3.5 h-3.5 text-black group-hover:rotate-180 transition-transform duration-200 stroke-[2.5]" />
                  </Link>

                  {/* Dropdown Card */}
                  <div
                    className={`absolute top-full left-0 pt-2 z-[100] transition-all duration-200 ${
                      activeDropdown === "services"
                        ? "opacity-100 visible pointer-events-auto"
                        : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 text-black">
                      <div className="px-3 py-2 border-b border-slate-100 mb-1">
                        <span className="text-[11px] font-black uppercase tracking-wider text-black">
                          Advisory & Compliance
                        </span>
                      </div>
                      {servicesList.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                        >
                          <div className="p-2 rounded-xl bg-[#e8f5e9] text-[#1b5e20] group-hover/item:bg-[#4CAF50] group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-black group-hover/item:text-[#004B87] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-xs text-black/85 font-medium leading-snug line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-slate-100 mt-1">
                        <Link
                          href="/services"
                          className="flex items-center justify-between text-xs font-bold text-black hover:text-[#004B87] p-2 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          <span>View All Advisory Solutions</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#4CAF50]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 4. Training (Dropdown - Solid Black Text, No Pill Badge) */}
                <div
                  className="relative group h-full flex items-center"
                  onMouseEnter={() => handleMouseEnter("training")}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/training-programs"
                    className="px-3.5 py-2 text-sm font-bold text-black rounded-lg transition-colors flex items-center gap-1.5 hover:text-[#004B87] hover:bg-slate-100"
                  >
                    <span>Training</span>
                    <ChevronDown className="w-3.5 h-3.5 text-black group-hover:rotate-180 transition-transform duration-200 stroke-[2.5]" />
                  </Link>

                  {/* Dropdown Card */}
                  <div
                    className={`absolute top-full left-0 pt-2 z-[100] transition-all duration-200 ${
                      activeDropdown === "training"
                        ? "opacity-100 visible pointer-events-auto"
                        : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="w-[420px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 text-black">
                      <div className="px-3 py-2 border-b border-slate-100 mb-1">
                        <span className="text-[11px] font-black uppercase tracking-wider text-black">
                          Professional Certifications
                        </span>
                      </div>
                      {trainingList.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                        >
                          <div className="p-2 rounded-xl bg-[#e8f5e9] text-[#1b5e20] group-hover/item:bg-[#4CAF50] group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-black group-hover/item:text-[#004B87] transition-colors truncate">
                              {item.title}
                            </div>
                            <div className="text-xs text-black/85 font-medium leading-snug line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-slate-100 mt-1">
                        <Link
                          href="/training-programs"
                          className="flex items-center justify-between text-xs font-bold text-black hover:text-[#004B87] p-2 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          <span>Explore Full Course Catalog & Fees</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#4CAF50]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 5. Resources (Dropdown - Solid Black Text, No Pill Badge) */}
                <div
                  className="relative group h-full flex items-center"
                  onMouseEnter={() => handleMouseEnter("resources")}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/resources"
                    className="px-3.5 py-2 text-sm font-bold text-black rounded-lg transition-colors flex items-center gap-1.5 hover:text-[#004B87] hover:bg-slate-100"
                  >
                    <span>Resources</span>
                    <ChevronDown className="w-3.5 h-3.5 text-black group-hover:rotate-180 transition-transform duration-200 stroke-[2.5]" />
                  </Link>

                  {/* Dropdown Card - Clean Black Text, No Badges */}
                  <div
                    className={`absolute top-full left-0 pt-2 z-[100] transition-all duration-200 ${
                      activeDropdown === "resources"
                        ? "opacity-100 visible pointer-events-auto"
                        : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="w-[420px] bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 text-black">
                      <div className="px-3 py-2 border-b border-slate-100 mb-1">
                        <span className="text-[11px] font-black uppercase tracking-wider text-black">
                          Knowledge, Industry & Insights
                        </span>
                      </div>
                      {resourcesList.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                        >
                          <div className="p-2 rounded-xl bg-[#e8f5e9] text-[#1b5e20] group-hover/item:bg-[#4CAF50] group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="text-sm font-bold text-black group-hover/item:text-[#004B87] transition-colors truncate">
                              {item.title}
                            </div>
                            <div className="text-xs text-black/85 font-medium leading-snug line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-slate-100 mt-1">
                        <Link
                          href="/resources"
                          className="flex items-center justify-between text-xs font-bold text-black hover:text-[#004B87] p-2 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          <span>Browse All Guides & Whitepapers</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#4CAF50]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 6. Contact (Dropdown) */}
                <div
                  className="relative group h-full flex items-center"
                  onMouseEnter={() => handleMouseEnter("contact")}
                  onMouseLeave={handleMouseLeave}
                >
                  <Link
                    href="/contact"
                    className="px-3.5 py-2 text-sm font-bold text-black rounded-lg transition-colors flex items-center gap-1.5 hover:text-[#004B87] hover:bg-slate-100"
                  >
                    <span>Contact</span>
                    <ChevronDown className="w-3.5 h-3.5 text-black group-hover:rotate-180 transition-transform duration-200 stroke-[2.5]" />
                  </Link>

                  {/* Dropdown Card */}
                  <div
                    className={`absolute top-full right-0 xl:right-auto xl:left-0 pt-2 z-[100] transition-all duration-200 ${
                      activeDropdown === "contact"
                        ? "opacity-100 visible pointer-events-auto"
                        : "opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto"
                    }`}
                  >
                    <div className="w-88 bg-white rounded-2xl shadow-2xl border border-slate-200 p-3 text-black">
                      <div className="px-3 py-2 border-b border-slate-100 mb-1">
                        <span className="text-[11px] font-black uppercase tracking-wider text-black">
                          Connect With Specialists
                        </span>
                      </div>
                      {contactList.map((item) => (
                        <Link
                          key={item.title}
                          href={item.href}
                          className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-50 transition-colors group/item"
                        >
                          <div className="p-2 rounded-xl bg-[#e8f5e9] text-[#1b5e20] group-hover/item:bg-[#4CAF50] group-hover/item:text-white transition-colors shrink-0 mt-0.5">
                            <item.icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold text-black group-hover/item:text-[#004B87] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-xs text-black/85 font-medium leading-snug line-clamp-1 mt-0.5">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      ))}
                      <div className="pt-2 border-t border-slate-100 mt-1">
                        <Link
                          href="/contact"
                          className="flex items-center justify-between text-xs font-bold text-black hover:text-[#004B87] p-2 rounded-lg hover:bg-slate-50 transition-colors"
                        >
                          <span>Open Contact Desk & Locations</span>
                          <ArrowRight className="w-3.5 h-3.5 text-[#4CAF50]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop Right Actions: Phone in Black + Enquire Now CTA */}
              <div className="hidden lg:flex items-center gap-4">
                <a
                  href="tel:+919791082789"
                  className="flex items-center gap-2 text-black hover:text-[#1b5e20] transition-colors font-bold text-sm"
                  title="Call Haridra Assurance"
                >
                  <PhoneCall className="w-4 h-4 text-[#4CAF50]" />
                  <span>+91 97910 82789</span>
                </a>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#4CAF50] hover:bg-[#388e3c] text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all duration-200"
                >
                  <ShieldCheck className="w-4 h-4 text-white" />
                  <span>Enquire Now</span>
                </Link>
              </div>

              {/* ----------------------------------------------------- */}
              {/* MOBILE HAMBURGER BAR (MATCHING USER CLEAN MOBILE VIEW) */}
              {/* ----------------------------------------------------- */}
              <div className="lg:hidden flex items-center justify-between w-full">
                <button
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                  className="p-1.5 rounded-lg text-slate-900 hover:bg-slate-100 transition-colors flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-[#004B87]/30"
                  aria-label="Toggle Navigation Menu"
                >
                  {mobileMenuOpen ? (
                    <X className="w-6 h-6 text-slate-900 stroke-[2.5]" />
                  ) : (
                    <Menu className="w-6 h-6 text-slate-900 stroke-[2.5]" />
                  )}
                  <span className="text-xs font-black tracking-wider uppercase text-slate-900">
                    Menu
                  </span>
                </button>

                {/* Mobile Quick WhatsApp & Enquire */}
                <div className="flex items-center gap-2">
                  <a
                    href="https://wa.me/919791082789"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg bg-[#4CAF50] text-white hover:bg-[#388e3c] transition-colors"
                    title="WhatsApp Us"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </a>
                  <Link
                    href="/contact"
                    className="text-xs font-bold px-3 py-1.5 rounded-lg bg-[#4CAF50] text-white hover:bg-[#388e3c] transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* --------------------------------------------------------- */}
          {/* MOBILE NAVIGATION DRAWER (ACCORDIONS FOR ALL NAVIGATIONS) */}
          {/* --------------------------------------------------------- */}
          {mobileMenuOpen && (
            <div className="lg:hidden bg-white text-slate-900 border-t border-slate-200 px-4 pt-3 pb-8 space-y-2 animate-in slide-in-from-top-3 duration-200 max-h-[85vh] overflow-y-auto shadow-2xl">
              {/* Quick Contact & WhatsApp Banner */}
              <div className="p-3 rounded-xl bg-[#e8f5e9] border border-[#c8e6c9] flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4CAF50] animate-pulse" />
                  <span className="text-xs font-bold text-[#1b5e20]">
                    Helpline: 9791082789
                  </span>
                </div>
                <a
                  href="tel:9791082789"
                  className="text-[11px] font-bold px-2.5 py-1 rounded bg-[#4CAF50] text-white"
                >
                  Call Now
                </a>
              </div>

              {/* 1. Home Accordion */}
              <div className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => toggleMobileAccordion("home")}
                  className="w-full flex items-center justify-between py-2 px-1 text-sm font-black text-slate-900 hover:text-[#004B87]"
                >
                  <span>Home</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded["home"] ? "rotate-180 text-[#4CAF50]" : "text-slate-400"
                    }`}
                  />
                </button>
                {mobileExpanded["home"] && (
                  <div className="pl-3 pr-1 py-1 space-y-1 bg-slate-50 rounded-lg mb-2">
                    {homeList.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block py-1.5 text-xs font-bold text-black hover:text-[#004B87]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 2. About Us Accordion */}
              <div className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => toggleMobileAccordion("about")}
                  className="w-full flex items-center justify-between py-2 px-1 text-sm font-black text-black hover:text-[#004B87]"
                >
                  <span>About Us</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded["about"] ? "rotate-180 text-[#4CAF50]" : "text-black"
                    }`}
                  />
                </button>
                {mobileExpanded["about"] && (
                  <div className="pl-3 pr-1 py-1 space-y-1 bg-slate-50 rounded-lg mb-2">
                    {aboutList.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block py-1.5 text-xs font-bold text-black hover:text-[#004B87]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 3. Services Accordion */}
              <div className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => toggleMobileAccordion("services")}
                  className="w-full flex items-center justify-between py-2 px-1 text-sm font-black text-black hover:text-[#004B87]"
                >
                  <span>Services</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded["services"] ? "rotate-180 text-[#4CAF50]" : "text-black"
                    }`}
                  />
                </button>
                {mobileExpanded["services"] && (
                  <div className="pl-3 pr-1 py-1 space-y-1 bg-slate-50 rounded-lg mb-2">
                    <Link
                      href="/services"
                      className="block py-1.5 text-xs font-black text-black hover:text-[#004B87] border-b border-slate-200"
                    >
                      View All Advisory Services Overview →
                    </Link>
                    {servicesList.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block py-1.5 text-xs font-bold text-black hover:text-[#004B87]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 4. Training Accordion */}
              <div className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => toggleMobileAccordion("training")}
                  className="w-full flex items-center justify-between py-2 px-1 text-sm font-black text-black hover:text-[#004B87]"
                >
                  <span>Training Programs</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded["training"] ? "rotate-180 text-[#4CAF50]" : "text-black"
                    }`}
                  />
                </button>
                {mobileExpanded["training"] && (
                  <div className="pl-3 pr-1 py-1 space-y-1 bg-slate-50 rounded-lg mb-2">
                    <Link
                      href="/training-programs"
                      className="block py-1.5 text-xs font-black text-black hover:text-[#004B87] border-b border-slate-200"
                    >
                      View Full Training Catalog →
                    </Link>
                    {trainingList.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="block py-1.5 text-xs font-bold text-black hover:text-[#004B87]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 5. Industries Accordion */}
              <div className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => toggleMobileAccordion("industries")}
                  className="w-full flex items-center justify-between py-2 px-1 text-sm font-black text-black hover:text-[#004B87]"
                >
                  <span>Industries</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded["industries"] ? "rotate-180 text-[#4CAF50]" : "text-black"
                    }`}
                  />
                </button>
                {mobileExpanded["industries"] && (
                  <div className="pl-3 pr-1 py-1 space-y-1 bg-slate-50 rounded-lg mb-2">
                    {industriesList.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block py-1.5 text-xs font-bold text-black hover:text-[#004B87]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 6. Collaborations Accordion */}
              <div className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => toggleMobileAccordion("collaborations")}
                  className="w-full flex items-center justify-between py-2 px-1 text-sm font-black text-black hover:text-[#004B87]"
                >
                  <span>Collaborations</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded["collaborations"] ? "rotate-180 text-[#4CAF50]" : "text-black"
                    }`}
                  />
                </button>
                {mobileExpanded["collaborations"] && (
                  <div className="pl-3 pr-1 py-1 space-y-1 bg-slate-50 rounded-lg mb-2">
                    {collaborationsList.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block py-1.5 text-xs font-bold text-black hover:text-[#004B87]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 7. Resources Accordion */}
              <div className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => toggleMobileAccordion("resources")}
                  className="w-full flex items-center justify-between py-2 px-1 text-sm font-black text-black hover:text-[#004B87]"
                >
                  <span>Resources</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded["resources"] ? "rotate-180 text-[#4CAF50]" : "text-black"
                    }`}
                  />
                </button>
                {mobileExpanded["resources"] && (
                  <div className="pl-3 pr-1 py-1 space-y-1 bg-slate-50 rounded-lg mb-2">
                    {resourcesList.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block py-1.5 text-xs font-bold text-black hover:text-[#004B87]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* 8. Contact Accordion */}
              <div className="border-b border-slate-100 pb-1">
                <button
                  onClick={() => toggleMobileAccordion("contact")}
                  className="w-full flex items-center justify-between py-2 px-1 text-sm font-black text-black hover:text-[#004B87]"
                >
                  <span>Contact Us</span>
                  <ChevronDown
                    className={`w-4 h-4 transition-transform ${
                      mobileExpanded["contact"] ? "rotate-180 text-[#4CAF50]" : "text-black"
                    }`}
                  />
                </button>
                {mobileExpanded["contact"] && (
                  <div className="pl-3 pr-1 py-1 space-y-1 bg-slate-50 rounded-lg mb-2">
                    {contactList.map((item) => (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="block py-1.5 text-xs font-bold text-black hover:text-[#004B87]"
                      >
                        {item.title}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Accreditation Badges for Mobile */}
              <div className="pt-3 pb-2 text-center">
                <p className="text-[10px] font-black uppercase text-black mb-2 tracking-wider">
                  Accredited & Affiliated By
                </p>
                <div className="flex justify-center bg-slate-50 p-2 rounded-xl border border-slate-200">
                  <Image
                    src="/images/accreditations-strip.png"
                    alt="Accreditations"
                    width={320}
                    height={80}
                    className="h-10 w-auto object-contain"
                  />
                </div>
              </div>

              {/* Direct Buttons */}
              <div className="pt-2 space-y-2">
                <Link
                  href="/contact"
                  className="block w-full py-2.5 px-4 bg-[#4CAF50] hover:bg-[#388e3c] text-white text-center font-bold text-sm rounded-xl transition-colors shadow-sm"
                >
                  Book Professional Consultation
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setGrievanceModalOpen(true);
                  }}
                  className="block w-full py-2.5 px-4 bg-slate-100 hover:bg-slate-200 text-slate-800 text-center font-bold text-xs rounded-xl transition-colors"
                >
                  View Grievance Redressal Matrix
                </button>
              </div>
            </div>
          )}
        </nav>
      </header>

      {/* ========================================================= */}
      {/* GRIEVANCE REDRESSAL MATRIX MODAL                          */}
      {/* ========================================================= */}
      {grievanceModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 shadow-2xl border border-slate-200 relative animate-in zoom-in-95 duration-200 max-h-[90vh] overflow-y-auto">
            {/* Close Button */}
            <button
              onClick={() => setGrievanceModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
              aria-label="Close Grievance Matrix"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3 mb-4">
              <div className="p-3 rounded-xl bg-[#e8f5e9] text-[#1b5e20]">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-heading font-black text-slate-900">
                  Student & Client Grievance Redressal Matrix
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  Haridra Food Safety Assurance Pvt. Ltd. • Quality & Ethics Governance
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed mb-5">
              We are committed to maintaining the highest ethical and professional standards in technical advisory, independent hygiene audits, and professional training cohorts. If you have an inquiry, assessment dispute, or operational grievance, our transparent 3-tier escalation matrix ensures timely resolution.
            </p>

            {/* Matrix Tiers */}
            <div className="space-y-3 mb-6">
              {/* Level 1 */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#004B87] text-white">
                      Level 1
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      Technical & Training Support Desk
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    First point of contact for batch schedules, materials, and service queries.
                  </p>
                </div>
                <div className="text-right sm:shrink-0">
                  <span className="inline-block text-[11px] font-bold text-[#1b5e20] bg-[#e8f5e9] px-2 py-1 rounded">
                    SLA: Within 24 Hours
                  </span>
                  <div className="text-[11px] text-slate-600 font-semibold mt-0.5">
                    WhatsApp: 9791082789
                  </div>
                </div>
              </div>

              {/* Level 2 */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#004B87] text-white">
                      Level 2
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      Academic Dean & Lead Auditor
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Evaluation review, exam result clarification, or audit report observations.
                  </p>
                </div>
                <div className="text-right sm:shrink-0">
                  <span className="inline-block text-[11px] font-bold text-[#1b5e20] bg-[#e8f5e9] px-2 py-1 rounded">
                    SLA: Within 48 Hours
                  </span>
                  <div className="text-[11px] text-slate-600 font-semibold mt-0.5">
                    Email: grievance@haridrafoodsafety.com
                  </div>
                </div>
              </div>

              {/* Level 3 */}
              <div className="p-3.5 rounded-xl border border-slate-200 bg-slate-50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-[#004B87] text-white">
                      Level 3
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">
                      Executive Appellate Committee
                    </h4>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Unresolved Level 2 matters escalated to the Directorate for formal determination.
                  </p>
                </div>
                <div className="text-right sm:shrink-0">
                  <span className="inline-block text-[11px] font-bold text-[#1b5e20] bg-[#e8f5e9] px-2 py-1 rounded">
                    SLA: Within 72 Hours
                  </span>
                  <div className="text-[11px] text-slate-600 font-semibold mt-0.5">
                    Formal Board Review
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-slate-100">
              <span className="text-[11px] text-slate-500 font-medium">
                Official Working Hours: Mon – Sat (09:30 AM – 06:30 PM IST)
              </span>
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => setGrievanceModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-600 hover:bg-slate-100 rounded-xl transition-colors w-full sm:w-auto text-center"
                >
                  Close
                </button>
                <Link
                  href="/contact?type=grievance"
                  onClick={() => setGrievanceModalOpen(false)}
                  className="px-4 py-2 text-xs font-bold bg-[#004B87] hover:bg-[#00335e] text-white rounded-xl transition-colors w-full sm:w-auto text-center shadow-sm"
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
