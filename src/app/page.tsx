import React from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/ui/CTASection";
import ServiceCard from "@/components/ui/ServiceCard";
import CourseCard from "@/components/ui/CourseCard";
import ArticleCard from "@/components/ui/ArticleCard";
import HeroSlider from "@/components/ui/HeroSlider";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import { api } from "@/lib/api";
import { GALLERY_PHOTOS } from "@/lib/galleryData";
import {
  ShieldCheck,
  Award,
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  Users,
  Search,
  Compass,
  FileCheck2,
  Activity,
  FlaskConical,
  Camera,
  MapPin,
} from "lucide-react";

export const revalidate = 60;

export default async function HomePage() {
  const [services, courses, , articles] = await Promise.all([
    api.getServices(),
    api.getCourses(),
    api.getIndustries(),
    api.getArticles(),
  ]);

  const featuredCourses = courses.filter((c) => c.featured).slice(0, 3);
  const featuredArticles = articles.slice(0, 3);

  const stats = [
    { value: "150+", label: "Independent Audits Executed", desc: "Across manufacturing & hospitality" },
    { value: "1,200+", label: "Professionals Trained", desc: "Supervisors, QA & student batches" },
    { value: "100%", label: "Pre-Audit Preparedness", desc: "HACCP & GMP gap remediation" },
    { value: "25+", label: "Institutional MoUs", desc: "University & college tie-ups" },
  ];

  const whyHaridraPillars = [
    {
      title: "Industry-Oriented Learning",
      description: "Curricula built around real-world factory hazards, audit simulations, and factory floor compliance instead of abstract academic theory.",
      icon: GraduationCap,
    },
    {
      title: "Professional Expertise",
      description: "Science-backed advisory delivered by seasoned lead auditors, food technologists, and quality assurance practitioners.",
      icon: Award,
    },
    {
      title: "Quality-Focused Approach",
      description: "Comprehensive end-to-end systems that eliminate variability, safeguard shelf life, and prevent product contamination.",
      icon: ShieldCheck,
    },
    {
      title: "Practical Knowledge",
      description: "Actionable standard operating procedures (SOPs), CCP limits, and check sheets designed for frontline operators.",
      icon: FileCheck2,
    },
    {
      title: "Industry-Academia Collaboration",
      description: "Formal university MoUs, campus guest lectures, and student bridging bootcamps that generate career-ready talent.",
      icon: Users,
    },
    {
      title: "Continuous Development",
      description: "Ongoing technical guidance, CAPA verification, and hygiene monitoring that keep facilities prepared for statutory audits.",
      icon: Activity,
    },
  ];

  const approachSteps = [
    {
      step: "01",
      title: "Understand Requirements",
      description: "Comprehensive diagnostic discovery to understand your operational scale, product lines, and specific compliance targets.",
      icon: Search,
    },
    {
      step: "02",
      title: "Assess & Audit",
      description: "Objective physical walkthroughs, gap analyses, and microbiological risk evaluations to identify vulnerabilities.",
      icon: Compass,
    },
    {
      step: "03",
      title: "Guide & Standardize",
      description: "Authoring tailored HACCP plans, prerequisite hygiene controls, and robust standard operating procedures.",
      icon: ShieldCheck,
    },
    {
      step: "04",
      title: "Train & Empower",
      description: "Upskilling plant operators, supervisors, and students with practical competencies and certified qualifications.",
      icon: GraduationCap,
    },
    {
      step: "05",
      title: "Improve & Sustain",
      description: "Routine verification, internal audit schedules, and CAPA follow-through to ensure enduring food safety excellence.",
      icon: CheckCircle2,
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* HERO SLIDER (PURE FULL-WIDTH PHOTO CAROUSEL) */}
        <HeroSlider />

        {/* SECTION 1.1: ASYMMETRIC EDITORIAL MISSION BLOCK (BRCGS STYLE) */}
        <section className="w-full bg-[#FDFCF8] border-b border-[#E6E2D8] py-16 sm:py-24 px-6 sm:px-12 lg:px-16">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-10 sm:mb-14">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-heading font-normal text-[#161616] tracking-[-0.035em] leading-[1.04]">
                Inspiring a safer future
                <br />
                for food across industry
              </h1>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="lg:col-start-7 lg:col-span-6">
                <p className="text-sm sm:text-[15px] text-[#161616] font-normal leading-[1.6] tracking-[-0.01em]">
                  Haridra Food Safety Assurance delivers science-backed technical consultancy, independent hygiene audits, and EOSH-accredited training programs. Our assurance framework helps food manufacturers, commercial kitchens, and agribusinesses demonstrate commitment to safety, quality, legality, and consumer protection while strengthening trust with customers, regulators, and supply chain partners.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1.2: SIGNATURE 50/50 EDITORIAL SPLIT COLOR BLOCK */}
        <section className="w-full border-b border-[#E6E2D8]">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="bg-[#FDFCF8] text-[#161616] px-6 sm:px-12 lg:px-16 py-16 sm:py-20 border-b lg:border-b-0 lg:border-r border-[#E6E2D8] flex flex-col justify-center">
              <div className="max-w-lg space-y-5">
                <h2 className="text-4xl sm:text-5xl font-heading font-normal text-[#161616] tracking-[-0.035em] leading-[1.05]">
                  Trusted proven assurance
                </h2>
                <p className="text-sm sm:text-[15px] text-[#161616] font-normal leading-[1.6] tracking-[-0.01em]">
                  Scientific food protection, independent hygiene audits, and statutory compliance frameworks provide recognised assurance that your food safety systems are robust and mitigate biological, chemical, and physical risks.
                </p>
              </div>
            </div>

            <div className="bg-[#004B87] text-white px-6 sm:px-12 lg:px-16 py-16 sm:py-20 flex flex-col justify-center">
              <div className="max-w-lg space-y-5">
                <h2 className="text-4xl sm:text-5xl font-heading font-normal text-white tracking-[-0.035em] leading-[1.05]">
                  Credibility built through rigor
                </h2>
                <p className="text-sm sm:text-[15px] text-white/90 font-normal leading-[1.6] tracking-[-0.01em]">
                  Operating under ISO 9001:2015, EOSH UK, and FoSTaC aligned benchmarks, Haridra helps food manufacturers, hospitality kitchens, and graduating professionals continually improve and uphold safe food standards.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 1.5: IMPACT NUMBERS / DATA STATS BAR */}
        <section className="bg-[#FDFCF8] border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-4 border-l border-[#E6E2D8]">
              {stats.map((stat, sIdx) => (
                <div key={sIdx} className="p-6 sm:p-8 border-r border-b lg:border-b-0 border-[#E6E2D8] bg-[#FDFCF8] hover:bg-[#F4F1EA] transition-colors">
                  <div className="text-3xl sm:text-5xl font-heading font-normal tracking-[-0.03em] text-[#004B87] mb-2">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className={`text-[11px] font-bold uppercase tracking-[0.14em] mb-1 ${sIdx % 2 === 0 ? "text-[#2E7D32]" : "text-[#004B87]"}`}>
                    {stat.label}
                  </div>
                  <div className="text-xs text-[#4A4A46] font-medium">
                    {stat.desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 2: CLEAN EDITORIAL COMPARISON - FOOD SAFETY VS FOOD QUALITY */}
        <section className="py-16 sm:py-20 bg-[#FDFCF8] border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Clean Split Header */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end border-b border-[#E6E2D8] pb-8">
              <div className="lg:col-span-6">
                <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616] leading-[1.08]">
                  Food Safety vs. Food Quality:{" "}
                  <span className="text-[#004B87]">Understanding the Critical Line</span>
                </h2>
              </div>
              <div className="lg:col-span-6">
                <p className="text-sm sm:text-base text-[#4A4A46] leading-relaxed">
                  Conflating food safety with food quality creates major operational blind spots. While{" "}
                  <strong className="text-[#161616]">Food Safety</strong> is non-negotiable by statutory law,{" "}
                  <strong className="text-[#161616]">Food Quality</strong> governs sensory consistency and brand preference.
                </p>
              </div>
            </div>

            {/* Clean 2-Column Comparison Matrix (No Box-Inside-Box) */}
            <div className="grid grid-cols-1 md:grid-cols-2 border border-[#E6E2D8] bg-[#ffffff]">
              {/* Left Column: Food Safety (Blue) */}
              <div className="p-7 sm:p-9 border-b md:border-b-0 md:border-r border-[#E6E2D8] border-t-4 border-t-[#004B87]">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#E6E2D8]">
                  <h3 className="text-2xl font-heading font-normal tracking-[-0.025em] text-[#004B87]">
                    Food Safety
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#004B87]">
                    Zero Tolerance
                  </span>
                </div>

                <dl className="divide-y divide-[#E6E2D8] text-sm">
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#4A4A46] shrink-0 pt-0.5">Mandate</dt>
                    <dd className="text-right font-medium text-[#161616]">Mandatory by Statutory &amp; Criminal Law</dd>
                  </div>
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#4A4A46] shrink-0 pt-0.5">Hazards</dt>
                    <dd className="text-right text-[#4A4A46]">Pathogens, Heavy Metals, Toxins, Allergens</dd>
                  </div>
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#4A4A46] shrink-0 pt-0.5">Systems</dt>
                    <dd className="text-right text-[#4A4A46]">HACCP, CCPs, ISO 22000, FSSC 22000</dd>
                  </div>
                  <div className="pt-3.5 flex items-start justify-between gap-4">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#4A4A46] shrink-0 pt-0.5">Objective</dt>
                    <dd className="text-right font-medium text-[#004B87]">Prevent Contamination &amp; Foodborne Illness</dd>
                  </div>
                </dl>
              </div>

              {/* Right Column: Food Quality (Green) */}
              <div className="p-7 sm:p-9 border-t-4 border-t-[#2E7D32]">
                <div className="flex items-baseline justify-between gap-4 pb-5 border-b border-[#E6E2D8]">
                  <h3 className="text-2xl font-heading font-normal tracking-[-0.025em] text-[#2E7D32]">
                    Food Quality
                  </h3>
                  <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#2E7D32]">
                    Grade Standards
                  </span>
                </div>

                <dl className="divide-y divide-[#E6E2D8] text-sm">
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#4A4A46] shrink-0 pt-0.5">Mandate</dt>
                    <dd className="text-right font-medium text-[#161616]">Customer Preference &amp; Brand Specs</dd>
                  </div>
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#4A4A46] shrink-0 pt-0.5">Attributes</dt>
                    <dd className="text-right text-[#4A4A46]">Taste, Aroma, Texture, Brix, Color</dd>
                  </div>
                  <div className="py-3.5 flex items-start justify-between gap-4">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#4A4A46] shrink-0 pt-0.5">Systems</dt>
                    <dd className="text-right text-[#4A4A46]">ISO 9001:2015, Six Sigma, QCP Controls</dd>
                  </div>
                  <div className="pt-3.5 flex items-start justify-between gap-4">
                    <dt className="text-xs font-bold uppercase tracking-wider text-[#4A4A46] shrink-0 pt-0.5">Objective</dt>
                    <dd className="text-right font-medium text-[#2E7D32]">Sensory Consistency &amp; Brand Loyalty</dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Clean Action Row */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <Link
                href="/resources/food-safety-vs-food-quality-standards-compliance-framework"
                className="inline-flex items-center gap-2 bg-[#004B87] hover:bg-[#2E7D32] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 transition-colors"
              >
                <span>Read Complete Comparative Analysis</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services/food-safety-consultancy"
                className="text-xs font-bold uppercase tracking-wider text-[#2E7D32] hover:text-[#004B87] transition-colors"
              >
                HACCP Consultancy Support →
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 3: PRACTICAL LABORATORY & INSPECTION TRAINING */}
        <section className="py-16 sm:py-20 bg-[#FDFCF8]/50 border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              {/* Data & Content Column */}
              <div className="lg:col-span-7 space-y-5 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87]">
                  <FlaskConical className="w-3.5 h-3.5 text-[#004B87]" />
                  <span>Hands-On Competency Framework</span>
                </div>

                <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616] leading-[1.1]">
                  Practical Laboratory Inspection &amp;{" "}
                  <span className="text-[#004B87]">Factory Floor Training</span>
                </h2>

                <p className="text-sm sm:text-base text-[#4A4A46] leading-relaxed">
                  Unlike traditional theoretical lectures, our professional education immerses students, food inspectors, and factory line supervisors in realistic quality control scenarios: examining packaged products, verifying seal integrity, reading digital logs, and executing microbiological swabs.
                </p>

                <div className="space-y-3 pt-2">
                  <div className="p-4 bg-[#FDFCF8] border border-[#E6E2D8] flex items-start gap-3.5">
                    <div className="w-8 h-8 bg-[#004B87] text-white flex items-center justify-center shrink-0 font-mono text-xs font-bold">
                      01
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#161616] font-sans">
                        Rapid Swabbing &amp; ATP Hygiene Verification
                      </h4>
                      <p className="text-xs text-[#4A4A46] mt-0.5">
                        Hands-on surface swabbing protocols to detect organic residues and microbial contamination within minutes.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#F4F1EA] border border-[#E6E2D8] flex items-start gap-3.5">
                    <div className="w-8 h-8 bg-[#2E7D32] text-white flex items-center justify-center shrink-0 font-mono text-xs font-bold">
                      02
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#161616] font-sans">
                        Package Integrity &amp; Shelf-Life Assessment
                      </h4>
                      <p className="text-xs text-[#4A4A46] mt-0.5">
                        Simulating commercial product audits, leak detection, hermetic seal verification, and tamper-evident packaging controls.
                      </p>
                    </div>
                  </div>

                  <div className="p-4 bg-[#FDFCF8] border border-[#E6E2D8] flex items-start gap-3.5">
                    <div className="w-8 h-8 bg-[#004B87] text-white flex items-center justify-center shrink-0 font-mono text-xs font-bold">
                      03
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-[#161616] font-sans">
                        Mock Audits &amp; Objective Non-Conformance Grading
                      </h4>
                      <p className="text-xs text-[#4A4A46] mt-0.5">
                        Documenting observations as Minor, Major, or Critical non-conformances with actionable CAPA follow-up plans.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-3">
                  <Link
                    href="/training-programs/food-safety-student-career-bootcamp"
                    className="inline-flex items-center gap-2 bg-[#2E7D32] hover:bg-[#004B87] text-white text-xs font-bold uppercase tracking-wider px-6 py-3.5 transition-colors"
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Explore Lab Bootcamps &amp; Courses</span>
                  </Link>
                </div>
              </div>

              {/* Lab Photo Column */}
              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="relative overflow-hidden border border-[#E6E2D8] bg-[#FDFCF8] group">
                  <div className="relative w-full h-72 sm:h-96 md:h-[420px]">
                    <Image
                      src="/images/food-safety-training-lab.jpg"
                      alt="Food safety trainees and inspectors conducting package quality inspections in laboratory"
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 right-4 text-white">
                      <span className="text-[10px] font-bold px-2.5 py-1 bg-[#004B87] uppercase tracking-wider text-white">
                        Laboratory Session
                      </span>
                      <p className="text-sm font-bold text-[#fdfcf8] mt-1.5">
                        Active Quality Audit &amp; Packaged Food Examination
                      </p>
                      <p className="text-[11px] text-slate-300">
                        Haridra Campus &amp; Corporate Training Division
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: CORE ADVISORY SERVICES */}
        <section className="py-20 bg-[#FDFCF8] border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b border-[#E6E2D8] pb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87] block mb-2">
                  Comprehensive Offerings
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616]">
                  Core Advisory &amp; Technical Solutions
                </h2>
              </div>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#161616] hover:text-[#004B87] transition-colors"
              >
                <span>View All 6 Specialized Services</span>
                <ArrowRight className="w-4 h-4 text-[#004B87]" />
              </Link>
            </div>

            <div className="md:hidden text-[11px] font-mono uppercase tracking-wider text-[#004B87] -mt-8 mb-4">
              Swipe cards →
            </div>
            <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-4 md:gap-8 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  className="w-[85%] sm:w-[72%] md:w-auto shrink-0 snap-start flex [&>*]:w-full"
                >
                  <ServiceCard service={service} featured={index === 0} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 5: WHY HARIDRA ADVANTAGE */}
        <section className="py-20 bg-[#FDFCF8]/60 border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b border-[#E6E2D8] pb-6">
              <div className="max-w-2xl space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87]">
                  Why Partner With Us
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616]">
                  The Haridra Assurance Advantage
                </h2>
              </div>
              <p className="text-sm text-[#4A4A46] max-w-md">
                We combine scientific rigor, frontline factory audit experience, and structured educational design to deliver tangible improvements in food safety culture.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E6E2D8]">
              {whyHaridraPillars.map((item, idx) => (
                <div
                  key={idx}
                  className="p-7 bg-[#FDFCF8] border-r border-b border-[#E6E2D8] hover:bg-[#ffffff] transition-colors space-y-3"
                >
                  <div className="w-10 h-10 bg-[#F4F1EA] border border-[#E6E2D8] text-[#161616] flex items-center justify-center">
                    <item.icon className={`w-5 h-5 ${idx % 2 === 0 ? "text-[#004B87]" : "text-[#2E7D32]"}`} />
                  </div>
                  <h3 className="text-xl font-heading font-normal tracking-[-0.03em] text-[#161616]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4A4A46] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 6: FEATURED TRAINING PROGRAMS */}
        <section className="py-20 bg-[#FDFCF8] border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b border-[#E6E2D8] pb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87] mb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>Platform-Grade Education</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616]">
                  Featured Training &amp; Certification Programs
                </h2>
                <p className="text-sm text-[#4A4A46] mt-1.5 max-w-2xl">
                  Accredited international modules and industry-recognized certifications designed for students, plant executives, and quality managers.
                </p>
              </div>

              <Link
                href="/training-programs"
                className="inline-flex items-center gap-2 bg-[#004B87] hover:bg-[#2E7D32] text-white text-xs font-bold uppercase tracking-wider px-5 py-3.5 transition-colors shrink-0"
              >
                <span>Browse Full Course Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="md:hidden text-[11px] font-mono uppercase tracking-wider text-[#004B87] -mt-8 mb-4">
              Swipe courses →
            </div>
            <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-4 md:gap-8 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid-cols-2 lg:grid-cols-3">
              {featuredCourses.map((course) => (
                <div
                  key={course.id}
                  className="w-[85%] sm:w-[72%] md:w-auto shrink-0 snap-start flex [&>*]:w-full"
                >
                  <CourseCard course={course} />
                </div>
              ))}
            </div>

            {/* EOSH UK accreditation disclosure banner */}
            <div className="mt-12 p-6 bg-[#F4F1EA] border border-[#E6E2D8] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-start gap-3.5">
                <div className="p-2.5 bg-[#004B87] text-white mt-0.5 shrink-0">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#161616] font-heading">
                    EOSH UK Accreditation Statement &amp; Course Verification
                  </h4>
                  <p className="text-xs text-[#4A4A46] leading-relaxed max-w-3xl mt-1">
                    Haridra delivers select international hygiene qualifications under verified accreditation from EOSH (European Organization for Safety and Health, UK). Qualifications under this scope are verifiable via the official EOSH UK registry. Non-EOSH courses are certified directly under Haridra&apos;s institutional standards.
                  </p>
                </div>
              </div>
              <Link
                href="/training-programs/eosh-food-safety-hygiene-practitioner"
                className="text-xs font-bold uppercase tracking-wider text-[#161616] hover:text-[#004B87] whitespace-nowrap underline shrink-0"
              >
                View EOSH Accredited Course →
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 7: OUR 5-STAGE APPROACH */}
        <section className="py-20 bg-[#FDFCF8]/50 border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b border-[#E6E2D8] pb-6">
              <div className="space-y-2">
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87]">
                  Scientific Methodology
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616]">
                  Our 5-Stage Systematic Approach
                </h2>
              </div>
              <p className="text-sm text-[#4A4A46] max-w-md">
                From initial diagnostic discovery to routine verification, our structured workflow ensures sustained compliance and operational excellence.
              </p>
            </div>

            <div className="md:hidden text-[11px] font-mono uppercase tracking-wider text-[#004B87] -mt-8 mb-4">
              Swipe stages →
            </div>
            <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar md:grid-cols-5 border-t border-l border-[#E6E2D8]">
              {approachSteps.map((step, idx) => (
                <div
                  key={idx}
                  className="w-[78%] sm:w-[55%] md:w-auto shrink-0 snap-start relative p-6 bg-[#FDFCF8] border-r border-b border-[#E6E2D8] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-2xl font-mono font-bold text-[#004B87]/25">
                        {step.step}
                      </span>
                      <div className="p-2 bg-[#FDFCF8] text-[#004B87]">
                        <step.icon className="w-4 h-4" />
                      </div>
                    </div>
                    <h3 className="text-lg font-heading font-normal tracking-[-0.03em] text-[#161616] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs text-[#4A4A46] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 8: INSIGHTS & KNOWLEDGE HUB */}
        <section className="py-20 bg-[#FDFCF8] border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 border-b border-[#E6E2D8] pb-6">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87] block mb-2">
                  Food Safety Knowledge Hub
                </span>
                <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616]">
                  Technical Articles &amp; Hygiene Guidance
                </h2>
              </div>
              <Link
                href="/resources"
                className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#161616] hover:text-[#004B87] transition-colors"
              >
                <span>View All Articles &amp; Guides</span>
                <ArrowRight className="w-4 h-4 text-[#004B87]" />
              </Link>
            </div>

            <div className="md:hidden text-[11px] font-mono uppercase tracking-wider text-[#004B87] -mt-8 mb-4">
              Swipe articles →
            </div>
            <div className="flex md:grid overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar gap-4 md:gap-8 -mx-4 px-4 pb-2 md:mx-0 md:px-0 md:pb-0 md:grid-cols-2 lg:grid-cols-3">
              {featuredArticles.map((article) => (
                <div
                  key={article.id}
                  className="w-[85%] sm:w-[72%] md:w-auto shrink-0 snap-start flex [&>*]:w-full"
                >
                  <ArticleCard article={article} />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 9: EVENT & TRAINING GALLERY PREVIEW */}
        <section className="py-20 bg-[#FDFCF8] border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 border-b border-[#E6E2D8] pb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87] mb-2">
                  <Camera className="w-4 h-4 text-[#004B87]" />
                  <span>Haridra Visual Showcase</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616]">
                  Training Sessions, FoSTaC &amp; Convocations
                </h2>
                <p className="text-sm text-[#4A4A46] mt-1.5 max-w-2xl">
                  Real moments from our International Safety Training Center, university workshops, hands-on food quality testing, and certificate distribution ceremonies.
                </p>
              </div>
              <Link
                href="/gallery"
                className="inline-flex items-center gap-2 bg-[#2E7D32] hover:bg-[#004B87] text-white text-xs font-bold uppercase tracking-wider px-5 py-3.5 transition-colors shrink-0"
              >
                <Camera className="w-4 h-4" />
                <span>Explore Full Gallery ({GALLERY_PHOTOS.length} Photos)</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="sm:hidden text-[11px] font-mono uppercase tracking-wider text-[#004B87] -mt-6 mb-4">
              Swipe photos →
            </div>
            <div className="flex sm:grid overflow-x-auto sm:overflow-visible snap-x snap-mandatory no-scrollbar gap-4 sm:gap-6 -mx-4 px-4 pb-2 sm:mx-0 sm:px-0 sm:pb-0 sm:grid-cols-2 lg:grid-cols-3">
              {GALLERY_PHOTOS.filter((p) => p.featured)
                .slice(0, 6)
                .map((photo) => (
                  <Link
                    key={photo.id}
                    href="/gallery"
                    className="w-[84%] sm:w-auto shrink-0 snap-start group overflow-hidden border border-[#E6E2D8] bg-[#ffffff] hover:border-[#004B87] transition-colors duration-300 flex flex-col"
                  >
                    <div className="relative h-56 w-full overflow-hidden bg-[#FDFCF8]">
                      <Image
                        src={photo.src}
                        alt={photo.title}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={`object-cover ${
                          photo.objectPosition || "object-center"
                        } group-hover:scale-105 transition-transform duration-500`}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 bg-[#2E7D32] text-white text-[10px] font-bold uppercase tracking-wider">
                          {photo.category}
                        </span>
                      </div>
                      <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 text-white text-[11px] font-semibold">
                        <MapPin className="w-3.5 h-3.5 text-[#004B87] shrink-0" />
                        <span className="truncate">{photo.location}</span>
                      </div>
                    </div>
                    <div className="p-5 space-y-1.5">
                      <h3 className="text-base font-heading font-normal tracking-[-0.03em] text-[#161616] group-hover:text-[#004B87] transition-colors line-clamp-1">
                        {photo.title}
                      </h3>
                      <p className="text-xs text-[#4A4A46] line-clamp-2 font-medium leading-relaxed">
                        {photo.caption}
                      </p>
                    </div>
                  </Link>
                ))}
            </div>
          </div>
        </section>

        {/* SECTION 10: FINAL CONVERSION CTA */}
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
