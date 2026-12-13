"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TeamMemberItem } from "@/lib/api";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import {
  ShieldCheck,
  Target,
  Compass,
  CheckCircle2,
  Users,
  Award,
  ArrowRight,
  UserCheck,
  HeartHandshake,
  Lightbulb,
  ClipboardCheck,
  Building2,
  Scale,
  GraduationCap,
  Factory,
  FileCheck2
} from "lucide-react";

interface AboutClientViewProps {
  team: TeamMemberItem[];
}

const SUB_NAV_ITEMS = [
  { id: "overview", label: "About Haridra" },
  { id: "mission", label: "Vision & Strategy" },
  { id: "figures", label: "Key Figures" },
  { id: "accreditations", label: "Accreditations" },
  { id: "capabilities", label: "Technical Scope" },
  { id: "team", label: "Leadership & Faculty" },
  { id: "principles", label: "Business Principles" }
];

export default function AboutClientView({ team }: AboutClientViewProps) {
  const [activeSection, setActiveSection] = useState<string>("overview");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-140px 0px -55% 0px", threshold: 0.05 }
    );

    SUB_NAV_ITEMS.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleTabClick = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const coreValues = [
    {
      name: "Integrity",
      description:
        "Uncompromising impartiality in independent hygiene audits, objective scoring, and transparent reporting without commercial dilution.",
      icon: ShieldCheck
    },
    {
      name: "Quality",
      description:
        "Precision across every standard operating procedure, hazard analysis plan, CCP limit, and practical assessment we author.",
      icon: Award
    },
    {
      name: "Professionalism",
      description:
        "Evidence-led engineering judgment, disciplined plant audit execution, and strict protection of client operational data.",
      icon: UserCheck
    },
    {
      name: "Innovation",
      description:
        "Applying modern food preservation science, digital temperature tracking, and interactive factory-simulation training methods.",
      icon: Lightbulb
    },
    {
      name: "Food Safety Excellence",
      description:
        "Treating consumer health protection not merely as statutory box-ticking, but as a non-negotiable ethical responsibility.",
      icon: HeartHandshake
    }
  ];

  const accreditations = [
    {
      id: "iso9001",
      title: "ISO 9001:2015 Certified Company",
      tag: "Quality Management",
      subtitle:
        "Structured quality management governance across technical consultancy workflows, documentation review, and training coordination.",
      image: "/images/cert-iso9001.png"
    },
    {
      id: "eosh",
      title: "EOSH UK Accredited Partner",
      tag: "International Scope",
      subtitle:
        "Official approval to deliver designated European Organization for Safety and Health (UK) food safety and hygiene awards.",
      image: "/images/cert-eosh.png"
    },
    {
      id: "bhramari",
      title: "Bhramari Food Safety Assurance",
      tag: "Technical Assurance",
      subtitle:
        "Associated framework for plant hygiene scoring, field compliance monitoring, and operational safety verification.",
      image: "/images/cert-bhramari.png"
    },
    {
      id: "ibsp",
      title: "International Board of Safety Professionals",
      tag: "Auditor Ethics",
      subtitle:
        "Professional auditor competency alignment, impartial evaluation ethics, and continual field practitioner benchmarks.",
      image: "/images/cert-ibsp.png"
    },
    {
      id: "kalpom",
      title: "KALPOM Institutional Affiliation",
      tag: "Academia Bridge",
      subtitle:
        "Institutional collaboration framework standardizing industry-oriented curriculum modules for life-science colleges.",
      image: "/images/cert-kalpom.png"
    }
  ];

  const metrics = [
    {
      value: "150+",
      label: "Independent Audits",
      detail: "Manufacturing plants, catering hubs & QSR lines evaluated"
    },
    {
      value: "1,200+",
      label: "Practitioners & Students",
      detail: "QA staff, plant supervisors & graduates upskilled"
    },
    {
      value: "32",
      label: "Programs & Modules",
      detail: "20 university track modules + 12 professional awards"
    },
    {
      value: "25+",
      label: "Academic Tie-Ups",
      detail: "Colleges, agricultural universities & hospitality institutes"
    }
  ];

  const operatingProcess = [
    {
      step: "01",
      title: "Diagnostic Scoping",
      desc: "Detailed review of product categories, process flows, regulatory classification, and baseline operational constraints."
    },
    {
      step: "02",
      title: "On-Site Risk Audit",
      desc: "Physical walkthrough inspecting hygiene zoning, cross-contamination risks, pest exclusion, and cold-chain logs."
    },
    {
      step: "03",
      title: "Systems & HACCP Design",
      desc: "Custom authoring of prerequisite programs (PRPs), critical control points (CCPs), SSOPs, and traceability sheets."
    },
    {
      step: "04",
      title: "Workforce Training",
      desc: "Role-specific practical sessions for food handlers, supervisors, lab analysts, and incoming student cohorts."
    },
    {
      step: "05",
      title: "CAPA Verification",
      desc: "Structured closure verification, mock statutory audits, and sustained internal compliance coaching."
    }
  ];

  const sectors = [
    "Food & Beverage Manufacturing Plants",
    "Commercial Kitchens, Hotels & QSR Chains",
    "Cold Chain Warehousing & Refrigerated Logistics",
    "Dairy, Bakery & Ready-to-Eat Processing Units",
    "Institutional Catering & Hospital Commissaries",
    "Agribusiness, Spice & Agricultural Supply Chains"
  ];

  return (
    <div className="bg-[#FDFCF8] text-[#161616]">
      {/* =========================================================================
          SECTION 1 — SGS-STYLE FULL-BLEED PHOTOGRAPHIC HERO BANNER
          ========================================================================= */}
      <section className="relative w-full h-[260px] sm:h-[340px] lg:h-[410px] overflow-hidden bg-[#002B4E]">
        <Image
          src="/images/gallery/fostac-keynote-mpkv-rahuri.jpg"
          alt="Haridra Food Safety Assurance Technical Leadership & Training"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/15"
        />
        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-10 sm:pb-14">
          <span className="text-[11px] sm:text-xs font-mono font-semibold uppercase tracking-[0.18em] text-[#81C784] mb-2">
            Institutional Corporate Profile
          </span>
          <h1 className="text-3xl sm:text-5xl lg:text-[3.5rem] font-heading font-normal text-white tracking-[-0.03em] leading-[1.06]">
            About Haridra Food Safety Assurance
          </h1>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 — HORIZONTAL IN-PAGE SUB-NAVIGATION BAR
          ========================================================================= */}
      <div className="w-full bg-[#ffffff] border-b border-[#E6E2D8] relative z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="About Us Sections"
            className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar"
          >
            {SUB_NAV_ITEMS.map((item) => {
              const isCurrent = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleTabClick(item.id)}
                  className={`whitespace-nowrap py-4 text-xs sm:text-[13px] border-b-2 transition-colors cursor-pointer ${
                    isCurrent
                      ? "border-[#004B87] text-[#004B87] font-semibold"
                      : "border-transparent text-[#4a4a46] hover:text-[#161616] font-medium"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* =========================================================================
          SECTION 3 — CORPORATE OVERVIEW & MANDATE (#overview)
          ========================================================================= */}
      <section
        id="overview"
        className="scroll-mt-6 py-16 lg:py-24 bg-[#FDFCF8] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Bold Lead Statement (SGS-style opening assertion) */}
          <div className="max-w-5xl">
            <h2 className="text-2xl sm:text-4xl lg:text-[2.65rem] font-heading font-normal text-[#161616] leading-[1.14] tracking-[-0.03em]">
              We are a dedicated food safety consultancy, independent audit, technical engineering, and professional training organization protecting integrity across the food value chain.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pt-4 border-t border-[#E6E2D8]">
            <div className="lg:col-span-7 space-y-5 pt-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                Our Background &amp; Purpose
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-normal text-[#161616] tracking-[-0.02em] leading-snug">
                Bridging the Critical Gap Between Academic Science and Industrial Food Safety
              </h3>
              <p className="text-sm sm:text-base text-[#4a4a46] leading-relaxed">
                Haridra Food Safety Assurance Pvt. Ltd. was established on a practical observation shared across plants, commercial kitchens, and campuses: food safety fails when systems treat compliance as paperwork rather than verifiable operational control.
              </p>
              <p className="text-sm sm:text-base text-[#4a4a46] leading-relaxed">
                On the factory floor, food businesses regularly navigate complex FSSAI, HACCP, GMP, and customer audit expectations without dedicated sanitary engineering or preventive QA support. Meanwhile, graduating students in Food Technology, Agriculture, Food Science, and Hotel Management possess academic fundamentals yet lack exposure to plant SOPs, microbiological swab plans, and real audit non-conformance handling.
              </p>
              <p className="text-sm sm:text-base text-[#4a4a46] leading-relaxed">
                Haridra bridges both halves simultaneously — strengthening food enterprises through impartial inspection and preventive quality architecture while developing practically competent graduates and frontline supervisors.
              </p>

              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 bg-[#004B87] hover:bg-[#003366] text-white text-xs font-semibold px-6 py-3.5 transition-colors"
                >
                  <span>Explore Advisory Services</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/training-programs"
                  className="inline-flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-semibold px-6 py-3.5 transition-colors"
                >
                  <span>View Training Catalog</span>
                </Link>
              </div>
            </div>

            {/* Institutional Corporate Dossier Table */}
            <div className="lg:col-span-5 bg-[#ffffff] border border-[#E6E2D8] divide-y divide-[#E6E2D8]">
              <div className="px-6 py-4 bg-[#F4F1EA]">
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#161616] flex items-center gap-2">
                  <Building2 className="w-4 h-4 text-[#004B87]" />
                  <span>Corporate Dossier</span>
                </span>
              </div>

              <div className="p-5 sm:px-6 space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#2E7D32] font-semibold">
                  Legal Entity
                </div>
                <div className="text-sm font-semibold text-[#161616]">
                  Haridra Food Safety Assurance Pvt. Ltd.
                </div>
              </div>

              <div className="p-5 sm:px-6 space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#004B87] font-semibold">
                  Core Operational Pillars
                </div>
                <div className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed">
                  Food Safety Consultancy • Independent Hygiene Audits • Quality Assurance • Technical &amp; Sanitary Engineering • Workforce &amp; Student Education
                </div>
              </div>

              <div className="p-5 sm:px-6 space-y-1">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#004B87] font-semibold">
                  Standards &amp; Benchmarks
                </div>
                <div className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed">
                  ISO 9001:2015 • EOSH UK • FoSTaC • HACCP • GMP / GHP • ISO 22000 &amp; FSSAI Schedules
                </div>
              </div>

              <div className="p-5 sm:px-6 space-y-1 bg-[#FDFCF8]">
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#161616] font-semibold">
                  Independence &amp; Transparency Notice
                </div>
                <div className="text-xs text-[#4a4a46] leading-relaxed">
                  Haridra is an independent private consultancy and vocational skill organization. We do not represent government statutory enforcement agencies and do not award university degrees.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 — VISION & STRATEGIC MISSION 50/50 SPLIT (#mission)
          ========================================================================= */}
      <section
        id="mission"
        className="scroll-mt-6 w-full border-b border-[#E6E2D8]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2">
          {/* Left Panel: Vision in Corporate Blue */}
          <div className="bg-[#004B87] text-white px-6 sm:px-12 lg:px-16 py-16 sm:py-20 flex flex-col justify-between space-y-8 border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
            <div className="max-w-xl space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#81C784]">
                <Target className="w-4 h-4" />
                <span>Corporate Vision</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-white tracking-[-0.03em] leading-tight">
                A globally trusted benchmark in food safety assurance and applied technical education.
              </h2>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed">
                We envision a food supply ecosystem where proactive risk prevention replaces reactive inspection scrambling — powered by disciplined plant systems and a trained generation of quality leaders.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/15 max-w-xl text-xs">
              <div>
                <span className="font-mono font-semibold text-[#81C784] block mb-1">
                  01 / Prevention
                </span>
                <span className="text-white/85">
                  Engineering hazards out before batch release
                </span>
              </div>
              <div>
                <span className="font-mono font-semibold text-[#81C784] block mb-1">
                  02 / Competence
                </span>
                <span className="text-white/85">
                  Practical field skill for operators &amp; graduates
                </span>
              </div>
              <div>
                <span className="font-mono font-semibold text-[#81C784] block mb-1">
                  03 / Credibility
                </span>
                <span className="text-white/85">
                  Objective audit trails trusted by stakeholders
                </span>
              </div>
            </div>
          </div>

          {/* Right Panel: Strategic Mission on Warm Highlight */}
          <div className="bg-[#F4F1EA] text-[#161616] px-6 sm:px-12 lg:px-16 py-16 sm:py-20 flex flex-col justify-center">
            <div className="max-w-xl space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32]">
                <Compass className="w-4 h-4" />
                <span>Strategic Mission</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.03em] leading-tight">
                Five measurable commitments driving our day-to-day advisory and training work.
              </h2>

              <ul className="divide-y divide-[#E6E2D8] border-y border-[#E6E2D8]">
                {[
                  "Cultivate proactive food safety awareness and daily hygiene culture across manufacturing and hospitality operations.",
                  "Prepare audit-ready, practically skilled food safety professionals who understand factory SOPs and CCP limits.",
                  "Enable small, medium, and enterprise food businesses to implement compliant FSSAI, HACCP, and ISO-aligned frameworks.",
                  "Strengthen sustainable industry-academia partnerships through university MoUs, faculty workshops, and student bootcamps.",
                  "Advance continual professional development (CPD) and environmental pathogen monitoring standards."
                ].map((item, idx) => (
                  <li key={idx} className="py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[#161616]">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 — KEY FIGURES & INSTITUTIONAL FOOTPRINT (#figures)
          ========================================================================= */}
      <section
        id="figures"
        className="scroll-mt-6 py-16 lg:py-20 bg-[#FDFCF8] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                Haridra in Numbers
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Measurable impact across plants, kitchens, and campuses
              </h2>
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold text-[#004B87] hover:underline shrink-0"
            >
              <span>View Field &amp; Training Photo Archive</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E6E2D8] bg-[#ffffff]">
            {metrics.map((m, idx) => (
              <div
                key={m.label}
                className="p-7 border-r border-b border-[#E6E2D8] space-y-2"
              >
                <div
                  className={`text-4xl sm:text-5xl font-heading font-normal tracking-[-0.03em] ${
                    idx % 2 === 0 ? "text-[#004B87]" : "text-[#2E7D32]"
                  }`}
                >
                  <AnimatedCounter value={m.value} />
                </div>
                <div className="text-xs font-mono font-semibold uppercase tracking-wider text-[#161616]">
                  {m.label}
                </div>
                <p className="text-xs text-[#4a4a46] leading-relaxed">
                  {m.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6 — OFFICIAL ACCREDITATIONS & AFFILIATIONS (#accreditations)
          ========================================================================= */}
      <section
        id="accreditations"
        className="scroll-mt-6 py-16 lg:py-24 bg-[#F4F1EA] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32] block">
                Recognition &amp; Quality Credentials
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Verified Certifications, Accreditations &amp; Institutional Bodies
              </h2>
            </div>
            <p className="text-sm text-[#4a4a46] max-w-md">
              We state accreditation scopes transparently: international EOSH UK recognition applies specifically to scoped award tracks, while institutional courses follow Haridra standards.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E6E2D8] bg-[#ffffff]">
            {accreditations.map((cert) => (
              <div
                key={cert.id}
                className="p-6 border-r border-b border-[#E6E2D8] flex flex-col justify-between space-y-4"
              >
                <div className="space-y-4">
                  <div className="w-24 h-24 mx-auto relative flex items-center justify-center">
                    <Image
                      src={cert.image}
                      alt={cert.title}
                      width={180}
                      height={180}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>
                  <span className="block text-center text-[10px] font-mono font-semibold uppercase tracking-wider text-[#004B87]">
                    {cert.tag}
                  </span>
                  <h3 className="text-sm font-semibold text-[#161616] text-center leading-snug">
                    {cert.title}
                  </h3>
                </div>
                <p className="text-xs text-[#4a4a46] leading-relaxed text-center pt-2 border-t border-[#E6E2D8]">
                  {cert.subtitle}
                </p>
              </div>
            ))}
          </div>

          <div className="bg-[#ffffff] border border-[#E6E2D8] p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-1 max-w-xl">
              <h3 className="text-base font-semibold text-[#161616]">
                Official Partner Verification &amp; Collaboration Scope
              </h3>
              <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed">
                Interested institutions, corporate HR heads, and food plants can review our university MoU models or verify candidate credential issuance directly with our desk.
              </p>
            </div>
            <div className="shrink-0 flex flex-wrap items-center gap-4">
              <Image
                src="/images/accreditations-strip.png"
                alt="Official Haridra Accreditations Strip"
                width={774}
                height={186}
                className="h-11 w-auto object-contain mix-blend-multiply"
              />
              <Link
                href="/collaborations"
                className="inline-flex items-center gap-2 bg-[#004B87] hover:bg-[#003366] text-white text-xs font-semibold px-5 py-3 transition-colors"
              >
                <span>Partnerships &amp; MoUs</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7 — TECHNICAL CAPABILITIES & 5-STAGE METHODOLOGY (#capabilities)
          ========================================================================= */}
      <section
        id="capabilities"
        className="scroll-mt-6 py-16 lg:py-24 bg-[#FDFCF8] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Sectors & Field Evidence Split */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                Technical Scope &amp; Sectors
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                End-to-End Expertise Across the Food Supply Ecosystem
              </h2>
              <p className="text-sm sm:text-base text-[#4a4a46] leading-relaxed">
                Our technical practitioners work directly inside food processing facilities, central kitchens, and university laboratories — ensuring compliance measures fit real machinery layouts, shift changeovers, and supply chain pressures.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {sectors.map((sector) => (
                  <div
                    key={sector}
                    className="p-4 bg-[#ffffff] border border-[#E6E2D8] flex items-start gap-2.5 text-xs font-semibold text-[#161616]"
                  >
                    <Factory className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>{sector}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Haridra Field Photos Mosaic */}
            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
              <div className="col-span-2 relative h-56 sm:h-64 border border-[#E6E2D8] overflow-hidden bg-[#F4F1EA]">
                <Image
                  src="/images/gallery/fostac-level2-advance-manufacturing.jpg"
                  alt="FoSTaC Level 2 Advance Manufacturing cohort led by Haridra"
                  fill
                  className="object-cover object-[center_22%]"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
              <div className="relative h-44 border border-[#E6E2D8] overflow-hidden bg-[#F4F1EA]">
                <Image
                  src="/images/gallery/practical-food-testing-assessment.jpg"
                  alt="Hands-on food testing and organoleptic assessment"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
              <div className="relative h-44 border border-[#E6E2D8] overflow-hidden bg-[#F4F1EA]">
                <Image
                  src="/images/gallery/university-cohort-group-session.jpg"
                  alt="University cohort workshop and student skill program"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 50vw, 25vw"
                />
              </div>
            </div>
          </div>

          {/* 5-Stage Operating Model */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6E2D8] pb-4">
              <div>
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32] block mb-1">
                  Execution Methodology
                </span>
                <h3 className="text-2xl font-heading font-normal text-[#161616]">
                  How Haridra Delivers Advisory &amp; Compliance Assurance
                </h3>
              </div>
              <Link
                href="/industries"
                className="text-xs font-semibold text-[#004B87] hover:underline"
              >
                Explore Industries We Serve →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E6E2D8] bg-[#ffffff]">
              {operatingProcess.map((p) => (
                <div
                  key={p.step}
                  className="p-6 border-r border-b border-[#E6E2D8] space-y-2.5"
                >
                  <span className="text-xl font-mono font-semibold text-[#004B87] block">
                    {p.step}
                  </span>
                  <h4 className="text-sm font-semibold text-[#161616]">
                    {p.title}
                  </h4>
                  <p className="text-xs text-[#4a4a46] leading-relaxed">
                    {p.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 8 — LEADERSHIP & ADVISORY BOARD (#team)
          ========================================================================= */}
      <section
        id="team"
        className="scroll-mt-6 py-16 lg:py-24 bg-[#F4F1EA] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] flex items-center gap-2">
                <Users className="w-4 h-4" />
                <span>Governance &amp; Advisory Practice</span>
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Leadership Team &amp; Technical Faculty
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#4a4a46] max-w-md">
              Multidisciplinary food technologists, certified lead auditors, and academic mentors. Verified individual executive biographies are updated upon formal governance sign-off.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => (
              <div
                key={member.id}
                className="bg-[#ffffff] border border-[#E6E2D8] border-t-4 border-t-[#004B87] p-7 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  {member.is_placeholder && (
                    <span className="inline-block text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 bg-[#FDFCF8] text-[#4a4a46] border border-[#E6E2D8]">
                      Representative Role — Official Bio Pending
                    </span>
                  )}
                  <h3 className="text-lg font-heading font-semibold text-[#161616]">
                    {member.name}
                  </h3>
                  <div className="text-xs font-semibold text-[#004B87]">
                    {member.role}
                  </div>
                  {member.qualification && (
                    <div className="text-[11px] font-mono text-[#2E7D32]">
                      {member.qualification}
                    </div>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed pt-3 border-t border-[#E6E2D8]">
                  {member.bio}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 9 — CORE VALUES, BUSINESS PRINCIPLES & ETHICS (#principles)
          ========================================================================= */}
      <section
        id="principles"
        className="scroll-mt-6 py-16 lg:py-24 bg-[#FDFCF8] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32] block">
              Guiding Standards &amp; Governance
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
              Core Values &amp; Business Principles
            </h2>
            <p className="text-sm sm:text-base text-[#4a4a46]">
              The ethical guardrails that govern our impartial audits, engineering plans, and student skill evaluations.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-t border-l border-[#E6E2D8] bg-[#ffffff]">
            {coreValues.map((val) => (
              <div
                key={val.name}
                className="p-6 border-r border-b border-[#E6E2D8] space-y-3"
              >
                <div className="w-10 h-10 bg-[#FDFCF8] border border-[#E6E2D8] flex items-center justify-center text-[#2E7D32]">
                  <val.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-heading font-semibold text-[#161616]">
                  {val.name}
                </h3>
                <p className="text-xs text-[#4a4a46] leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>

          {/* 3-Column Ethics & Governance Charter */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#ffffff] border border-[#E6E2D8] p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#004B87]">
                <Scale className="w-4 h-4" />
                <span>Audit Impartiality</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed">
                Every hygiene inspection and gap report reflects verified evidence on the plant floor — never diluted for commercial convenience.
              </p>
            </div>

            <div className="bg-[#ffffff] border border-[#E6E2D8] p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#2E7D32]">
                <GraduationCap className="w-4 h-4" />
                <span>Academic Transparency</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed">
                Student programs are practical skill modules supplementing university curricula; Haridra does not confer academic university degrees.
              </p>
            </div>

            <div className="bg-[#ffffff] border border-[#E6E2D8] p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#004B87]">
                <FileCheck2 className="w-4 h-4" />
                <span>Client Confidentiality &amp; Grievance SLA</span>
              </div>
              <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed">
                Proprietary plant layouts, lab COAs, and audit findings remain strictly confidential, backed by our 24h / 48h / 72h grievance escalation charter.
              </p>
            </div>
          </div>

          {/* Bottom Institutional Action Bar */}
          <div className="bg-[#004B87] text-white p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#81C784] block">
                Partner With Us
              </span>
              <h3 className="text-2xl sm:text-3xl font-heading font-normal text-white tracking-[-0.02em]">
                Ready to elevate your facility compliance or academic curriculum?
              </h3>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 bg-[#ffffff] text-[#004B87] hover:bg-[#FDFCF8] text-xs font-semibold px-6 py-3.5 transition-colors"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>Book Technical Consultation</span>
              </Link>
              <Link
                href="/collaborations"
                className="inline-flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-semibold px-6 py-3.5 transition-colors"
              >
                <span>Academic Collaborations</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
