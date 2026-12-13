"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AcademicCategory, CourseItem, EnquiryInput } from "@/lib/api";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import {
  GraduationCap,
  Briefcase,
  BookOpen,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Users,
  Search,
  Check,
  Clock,
  Layers,
  Send,
  AlertCircle,
  Award,
  Laptop
} from "lucide-react";

interface TrainingHubViewProps {
  categories: AcademicCategory[];
  professionalAwards: CourseItem[];
}

type AwardDomainFilter =
  | "all"
  | "management"
  | "manufacturing"
  | "catering_retail"
  | "quality_hazards";

const AWARD_DOMAIN_TABS: { id: AwardDomainFilter; label: string }[] = [
  { id: "all", label: "All Awards (12)" },
  { id: "management", label: "Management & Supervision" },
  { id: "manufacturing", label: "Manufacturing & Sanitation" },
  { id: "catering_retail", label: "Catering & Retail" },
  { id: "quality_hazards", label: "Quality Control & Hazards" }
];

function matchesAwardDomain(award: CourseItem, domain: AwardDomainFilter): boolean {
  if (domain === "all") return true;
  const t = award.title.toLowerCase();
  if (domain === "management") {
    return (
      t.includes("management") && !t.includes("process") && !t.includes("hygiene") ||
      t.includes("supervision") ||
      t.includes("management professionals")
    );
  }
  if (domain === "manufacturing") {
    return (
      t.includes("manufacturing") ||
      t.includes("manufacturers") ||
      t.includes("process") ||
      t.includes("sanitation") ||
      t.includes("hygiene")
    );
  }
  if (domain === "catering_retail") {
    return t.includes("catering") || t.includes("retail") || t.includes("basic food safety");
  }
  if (domain === "quality_hazards") {
    return t.includes("quality") || t.includes("hazards");
  }
  return true;
}

export default function TrainingHubView({
  categories,
  professionalAwards
}: TrainingHubViewProps) {
  const [awardSearch, setAwardSearch] = useState("");
  const [awardDomain, setAwardDomain] = useState<AwardDomainFilter>("all");

  const [selectedCategoryTab, setSelectedCategoryTab] = useState<string>(
    categories[0]?.id || "cat-btech-food-tech"
  );

  const [enquiryPathway, setEnquiryPathway] = useState<"student" | "professional">("student");
  const [formData, setFormData] = useState<Partial<EnquiryInput>>({
    full_name: "",
    email: "",
    phone: "",
    organization: "",
    academic_background: "B.Tech Food Science and Technology",
    institution_name: "",
    year_of_study: "Final Year",
    course_name: "",
    designation: "",
    participants_count: "1 - 5 participants",
    preferred_mode: "Hybrid / Campus Workshop",
    message: ""
  });

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const activeCategory =
    categories.find((c) => c.id === selectedCategoryTab) || categories[0];

  const filteredAwards = useMemo(() => {
    const q = awardSearch.trim().toLowerCase();
    return professionalAwards.filter((award) => {
      if (!matchesAwardDomain(award, awardDomain)) return false;
      if (!q) return true;
      return (
        award.title.toLowerCase().includes(q) ||
        award.short_description.toLowerCase().includes(q) ||
        award.code.toLowerCase().includes(q)
      );
    });
  }, [professionalAwards, awardDomain, awardSearch]);

  const totalStudentSubjects = useMemo(
    () => categories.reduce((acc, cat) => acc + cat.subjects.length, 0),
    [categories]
  );

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    setStatusMessage("");

    try {
      const payload: EnquiryInput = {
        full_name: formData.full_name || "",
        email: formData.email || "",
        phone: formData.phone || "",
        organization:
          enquiryPathway === "student" ? formData.institution_name : formData.organization,
        enquiry_type:
          enquiryPathway === "student" ? "student_training" : "professional_training",
        course_name:
          formData.course_name ||
          (enquiryPathway === "student"
            ? "Student Academic Subject"
            : "Professional Award"),
        subject: `${
          enquiryPathway === "student" ? "[Student Enquiry]" : "[Professional Enquiry]"
        } ${formData.course_name || "Training Program"}`,
        academic_background:
          enquiryPathway === "student" ? formData.academic_background : undefined,
        institution_name: formData.institution_name,
        year_of_study: enquiryPathway === "student" ? formData.year_of_study : undefined,
        designation:
          enquiryPathway === "professional" ? formData.designation : undefined,
        participants_count: formData.participants_count,
        preferred_mode: formData.preferred_mode,
        message:
          formData.message ||
          "Requesting detailed program syllabus, schedule, and cohort registration."
      };

      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error("Unable to submit your enquiry at this time.");
      }

      setFormStatus("success");
      setStatusMessage(
        "Thank you! Your enquiry has been received. Our academic and technical training coordinators will contact you shortly with the syllabus and schedule."
      );
      setFormData({
        full_name: "",
        email: "",
        phone: "",
        organization: "",
        academic_background: "B.Tech Food Science and Technology",
        institution_name: "",
        year_of_study: "Final Year",
        course_name: "",
        designation: "",
        participants_count: "1 - 5 participants",
        preferred_mode: "Hybrid / Campus Workshop",
        message: ""
      });
    } catch (err: unknown) {
      setFormStatus("error");
      setStatusMessage(
        err instanceof Error
          ? err.message
          : "Submission error occurred. Please try again."
      );
    }
  };

  return (
    <div className="bg-[#FDFCF8] text-[#161616]">
      {/* =========================================================================
          SECTION 1 — EDITORIAL HEADER & TRAINING OVERVIEW
          ========================================================================= */}
      <section className="bg-[#FDFCF8] border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87]">
                <span className="w-6 h-0.5 bg-[#2E7D32]" />
                <span>Food Safety Education & Professional Certification</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-heading font-normal text-[#161616] leading-[1.08] tracking-[-0.03em]">
                Industry-ready training built for students and food safety professionals.
              </h1>

              <p className="text-base sm:text-lg text-[#4a4a46] leading-relaxed max-w-2xl">
                Haridra Food Safety Assurance delivers structured supplementary skill modules across four university disciplines alongside twelve competency-driven professional awards aligned with FSSAI, HACCP, and international hygiene systems.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection("academic-backgrounds")}
                  className="inline-flex items-center gap-2.5 bg-[#004B87] hover:bg-[#003366] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 transition-colors cursor-pointer"
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Explore Student Modules</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("professional-training")}
                  className="inline-flex items-center gap-2.5 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs sm:text-sm font-semibold px-6 py-3.5 transition-colors cursor-pointer"
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Browse Professional Awards</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("enquiry-section")}
                  className="inline-flex items-center gap-2 border border-[#004B87] text-[#004B87] hover:bg-[#004B87] hover:text-white text-xs sm:text-sm font-semibold px-6 py-3.5 transition-colors cursor-pointer"
                >
                  <span>Request Batch / Syllabus</span>
                </button>
              </div>

              <p className="text-xs text-[#4a4a46] pt-2 border-t border-[#E6E2D8]">
                <strong className="text-[#161616]">Academic Transparency:</strong> Haridra modules bridge university syllabi and plant practice; we do not award university degrees. Select corporate awards fall under EOSH UK accredited scope.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="relative h-[320px] sm:h-[380px] border border-[#E6E2D8] overflow-hidden bg-[#F4F1EA]">
                <Image
                  src="/images/gallery/haridra-training-center-stage.jpg"
                  alt="Haridra Food Safety Assurance Training Session"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#ffffff] border border-[#E6E2D8] px-4 py-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#161616]">
                  <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <span>Audit-Backed Technical Mentors</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#004B87] font-semibold">
                  Concessions Available
                </span>
              </div>
            </div>
          </div>

          {/* 4-Column Program Architecture Strip */}
          <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E6E2D8] bg-[#ffffff]">
            <div className="p-6 border-r border-b border-[#E6E2D8]">
              <p className="text-3xl font-heading font-semibold text-[#004B87]">
                <AnimatedCounter value={`0${categories.length}`} />
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-[#161616] font-semibold mt-1">
                Degree Disciplines
              </p>
              <p className="text-xs text-[#4a4a46] mt-1">
                Food Tech, Agriculture, Food Science, Hotel Mgmt
              </p>
            </div>
            <div className="p-6 border-r border-b border-[#E6E2D8]">
              <p className="text-3xl font-heading font-semibold text-[#004B87]">
                <AnimatedCounter value={totalStudentSubjects} />
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-[#161616] font-semibold mt-1">
                Academic Skill Modules
              </p>
              <p className="text-xs text-[#4a4a46] mt-1">
                Hands-on industrial SOPs & testing workflows
              </p>
            </div>
            <div className="p-6 border-r border-b border-[#E6E2D8]">
              <p className="text-3xl font-heading font-semibold text-[#2E7D32]">
                <AnimatedCounter value={professionalAwards.length} />
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-[#161616] font-semibold mt-1">
                Professional Awards
              </p>
              <p className="text-xs text-[#4a4a46] mt-1">
                Catering, manufacturing, retail & QC management
              </p>
            </div>
            <div className="p-6 border-r border-b border-[#E6E2D8]">
              <p className="text-3xl font-heading font-semibold text-[#2E7D32]">
                3 Modes
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-[#161616] font-semibold mt-1">
                Flexible Delivery
              </p>
              <p className="text-xs text-[#4a4a46] mt-1">
                On-Campus, Live Hybrid, On-Site Factory Cohorts
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 — DUAL PATHWAYS MATRIX (STUDENTS VS PROFESSIONALS)
          ========================================================================= */}
      <section className="py-16 lg:py-20 bg-[#F4F1EA] border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                Structured Learning Tracks
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Two specialized pathways for academia and industry
              </h2>
            </div>
            <p className="text-sm text-[#4a4a46] max-w-md">
              Select the student pathway to strengthen placement readiness, or choose professional awards tailored to plant operations, catering, and auditing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pathway A: Academic Student Training */}
            <div className="bg-[#ffffff] border border-[#E6E2D8] border-t-4 border-t-[#004B87] p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87]">
                    Pathway 01 — University & College Cohorts
                  </span>
                  <GraduationCap className="w-5 h-5 text-[#004B87] shrink-0" />
                </div>

                <h3 className="text-2xl font-heading font-medium text-[#161616]">
                  Student Academic Skill Modules
                </h3>

                <p className="text-sm text-[#4a4a46] leading-relaxed">
                  Bridges the divide between academic degree theory and commercial food plant realities. Covers real factory SOPs, lab quality testing, nutritional labeling regulations, and hospitality hygiene systems.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-[#161616]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#004B87] shrink-0" />
                    <span>B.Tech Food Science & Tech</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#004B87] shrink-0" />
                    <span>B.Sc. Agriculture</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#004B87] shrink-0" />
                    <span>B.Sc. Food Science</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#004B87] shrink-0" />
                    <span>B.Sc. Hotel Management</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E6E2D8] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("academic-backgrounds")}
                  className="inline-flex items-center gap-2 bg-[#004B87] hover:bg-[#003366] text-white text-xs font-semibold px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>View {totalStudentSubjects} Academic Modules</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEnquiryPathway("student");
                    scrollToSection("enquiry-section");
                  }}
                  className="text-xs font-semibold text-[#004B87] hover:underline cursor-pointer"
                >
                  Student / College Enquiry →
                </button>
              </div>
            </div>

            {/* Pathway B: Professional Industry Awards */}
            <div className="bg-[#ffffff] border border-[#E6E2D8] border-t-4 border-t-[#2E7D32] p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32]">
                    Pathway 02 — Industry & Corporate Teams
                  </span>
                  <Briefcase className="w-5 h-5 text-[#2E7D32] shrink-0" />
                </div>

                <h3 className="text-2xl font-heading font-medium text-[#161616]">
                  Professional Industry Awards
                </h3>

                <p className="text-sm text-[#4a4a46] leading-relaxed">
                  Targeted vocational qualifications for food handlers, QA/QC officers, plant supervisors, and management leadership. Focused on statutory hygiene inspection readiness, CCP controls, and sanitation verification.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-[#161616]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>QA / QC Executives & Lab Staff</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>Plant & Line Supervisors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>Commercial Kitchens & Catering</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>Corporate & Retail Leadership</span>
                  </div>
                </div>
              </div>

              <div className="pt-5 border-t border-[#E6E2D8] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => scrollToSection("professional-training")}
                  className="inline-flex items-center gap-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-xs font-semibold px-5 py-3 transition-colors cursor-pointer"
                >
                  <span>Explore {professionalAwards.length} Award Programs</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEnquiryPathway("professional");
                    scrollToSection("enquiry-section");
                  }}
                  className="text-xs font-semibold text-[#2E7D32] hover:underline cursor-pointer"
                >
                  Corporate Cohort Enquiry →
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 — ACADEMIC SPECIALIZATIONS EXPLORER (4 DEGREE DISCIPLINES)
          ========================================================================= */}
      <section
        id="academic-backgrounds"
        className="py-16 lg:py-24 bg-[#FDFCF8] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                Academic Curriculum Add-Ons
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Student Training by Degree Discipline
              </h2>
            </div>
            <p className="text-sm text-[#4a4a46] max-w-md">
              Select a discipline below to view the 5 industry-aligned training modules tailored to each university stream.
            </p>
          </div>

          {/* 4-Tab Discipline Switcher */}
          <div
            role="tablist"
            aria-label="Academic Degree Disciplines"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          >
            {categories.map((cat) => {
              const isActive = cat.id === selectedCategoryTab;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategoryTab(cat.id)}
                  className={`text-left px-5 py-4 border transition-colors cursor-pointer ${
                    isActive
                      ? "bg-[#004B87] border-[#004B87] text-white"
                      : "bg-[#ffffff] border-[#E6E2D8] text-[#161616] hover:border-[#004B87]"
                  }`}
                >
                  <span
                    className={`text-[11px] font-mono uppercase tracking-wider block mb-1 ${
                      isActive ? "text-white/80" : "text-[#004B87]"
                    }`}
                  >
                    {cat.subjects.length} Modules
                  </span>
                  <span className="text-sm font-semibold leading-snug block">
                    {cat.degreeLabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Active Discipline Header Banner + 5 Subject Cards */}
          {activeCategory && (
            <div className="space-y-8">
              <div className="bg-[#ffffff] border border-[#E6E2D8] grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-4 relative min-h-[220px] border-b lg:border-b-0 lg:border-r border-[#E6E2D8] bg-[#F4F1EA]">
                  <Image
                    src={activeCategory.image || "/images/food-safety-training-lab.jpg"}
                    alt={activeCategory.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="lg:col-span-8 p-7 sm:p-8 flex flex-col justify-between gap-4">
                  <div className="space-y-3">
                    <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32] block">
                      Selected Academic Track
                    </span>
                    <h3 className="text-2xl font-heading font-medium text-[#161616]">
                      {activeCategory.title}
                    </h3>
                    <p className="text-sm text-[#4a4a46] leading-relaxed">
                      {activeCategory.intro}
                    </p>
                  </div>
                  <div className="pt-4 border-t border-[#E6E2D8] flex flex-wrap items-center justify-between gap-4 text-xs">
                    <span className="text-[#4a4a46]">
                      <strong className="text-[#161616]">Institutional Notice:</strong> Industry skill enrichment only; Haridra does not confer university degrees.
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEnquiryPathway("student");
                        setFormData((prev) => ({
                          ...prev,
                          academic_background: activeCategory.degreeLabel
                        }));
                        scrollToSection("enquiry-section");
                      }}
                      className="text-[#004B87] font-semibold hover:underline cursor-pointer shrink-0"
                    >
                      Enquire for {activeCategory.degreeLabel} Batch →
                    </button>
                  </div>
                </div>
              </div>

              {/* 5 Module Cards Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {activeCategory.subjects.map((subject) => (
                  <article
                    key={subject.id}
                    className="bg-[#ffffff] border border-[#E6E2D8] hover:border-[#004B87] transition-colors flex flex-col justify-between p-6 space-y-5"
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6E2D8]">
                        <span className="text-[11px] font-mono font-semibold text-[#004B87]">
                          {subject.code}
                        </span>
                        <span className="text-[11px] font-mono uppercase tracking-wider text-[#2E7D32] font-semibold">
                          Skill Module
                        </span>
                      </div>

                      <h4 className="text-lg font-heading font-semibold text-[#161616] leading-snug">
                        {subject.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed line-clamp-3">
                        {subject.shortDescription}
                      </p>

                      {subject.focusAreas && subject.focusAreas.length > 0 && (
                        <ul className="space-y-1.5 pt-2">
                          {subject.focusAreas.slice(0, 3).map((area, idx) => (
                            <li
                              key={idx}
                              className="flex items-start gap-2 text-xs text-[#161616]"
                            >
                              <Check className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-0.5" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="pt-4 border-t border-[#E6E2D8] flex items-center justify-between gap-2">
                      <Link
                        href={`/training-programs/${subject.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#004B87] hover:underline"
                      >
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>View Syllabus</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => {
                          setEnquiryPathway("student");
                          setFormData((prev) => ({
                            ...prev,
                            academic_background: activeCategory.degreeLabel,
                            course_name: `${subject.title} (${subject.code})`
                          }));
                          scrollToSection("enquiry-section");
                        }}
                        className="px-3.5 py-2 bg-[#004B87] hover:bg-[#003366] text-white text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        Enquire
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 4 — PROFESSIONAL AWARDS CATALOG (12 PROGRAMS)
          ========================================================================= */}
      <section
        id="professional-training"
        className="py-16 lg:py-24 bg-[#F4F1EA] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32] block">
                Vocational & Corporate Certification
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Professional Food Safety & Quality Awards
              </h2>
              <p className="text-sm text-[#4a4a46]">
                12 specialized awards engineered for manufacturing plants, catering facilities, retail compliance teams, and technical supervisors.
              </p>
            </div>

            {/* Search Input */}
            <div className="w-full lg:w-80 relative">
              <Search className="w-4 h-4 text-[#4a4a46] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                aria-label="Filter professional awards"
                placeholder="Search title, code, keyword..."
                value={awardSearch}
                onChange={(e) => setAwardSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-[#ffffff] border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87]"
              />
            </div>
          </div>

          {/* Domain Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {AWARD_DOMAIN_TABS.map((tab) => {
              const isSelected = awardDomain === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setAwardDomain(tab.id)}
                  className={`px-4 py-2 text-xs font-semibold border transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#2E7D32] border-[#2E7D32] text-white"
                      : "bg-[#ffffff] border-[#E6E2D8] text-[#161616] hover:border-[#2E7D32]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Awards Grid */}
          {filteredAwards.length === 0 ? (
            <div className="bg-[#ffffff] border border-[#E6E2D8] p-12 text-center space-y-3">
              <p className="text-base font-medium text-[#161616]">
                No professional award programs matched your search criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setAwardSearch("");
                  setAwardDomain("all");
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#004B87] text-white text-xs font-semibold cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAwards.map((award) => (
                <article
                  key={award.id}
                  className={`bg-[#ffffff] border border-[#E6E2D8] border-t-4 ${
                    award.is_eosh_accredited
                      ? "border-t-[#2E7D32]"
                      : "border-t-[#004B87]"
                  } p-6 flex flex-col justify-between space-y-5 hover:border-[#004B87] transition-colors`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E6E2D8]">
                      <span className="text-[11px] font-mono font-semibold text-[#004B87]">
                        {award.code}
                      </span>
                      <span
                        className={`text-[10px] font-mono uppercase tracking-wider font-semibold ${
                          award.is_eosh_accredited ? "text-[#2E7D32]" : "text-[#4a4a46]"
                        }`}
                      >
                        {award.is_eosh_accredited
                          ? "EOSH UK Scope"
                          : "Haridra Award"}
                      </span>
                    </div>

                    <h3 className="text-lg font-heading font-semibold text-[#161616] leading-snug">
                      {award.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed line-clamp-3">
                      {award.short_description}
                    </p>

                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-[#E6E2D8] text-[11px] text-[#4a4a46]">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#004B87] shrink-0" />
                        <span className="truncate">{award.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Laptop className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
                        <span className="truncate">{award.delivery_mode}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E6E2D8] flex items-center justify-between gap-3">
                    <Link
                      href={`/training-programs/${award.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#004B87] hover:underline"
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Full Syllabus</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => {
                        setEnquiryPathway("professional");
                        setFormData((prev) => ({
                          ...prev,
                          course_name: award.title
                        }));
                        scrollToSection("enquiry-section");
                      }}
                      className="px-4 py-2 bg-[#2E7D32] hover:bg-[#1B5E20] text-white text-[11px] font-semibold transition-colors cursor-pointer"
                    >
                      Enquire Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* EOSH UK Accreditation Statement */}
          <div className="bg-[#ffffff] border border-[#E6E2D8] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Award className="w-6 h-6 text-[#2E7D32] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#161616] uppercase tracking-wider font-mono">
                  Accreditation & Credential Transparency
                </h3>
                <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed max-w-3xl">
                  Only designated programs fall under official EOSH UK (European Organization for Safety and Health) accredited scope. All other technical programs and workshops are issued directly under Haridra Food Safety Assurance institutional standards, with fee concessions available for student and institutional cohorts.
                </p>
              </div>
            </div>
            <Link
              href="/collaborations"
              className="shrink-0 inline-flex items-center gap-2 border border-[#004B87] text-[#004B87] hover:bg-[#004B87] hover:text-white text-xs font-semibold px-5 py-2.5 transition-colors"
            >
              <span>View Accreditations</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 — 4-STEP DELIVERY METHODOLOGY
          ========================================================================= */}
      <section className="py-16 lg:py-20 bg-[#FDFCF8] border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
              Execution Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
              From enrollment to verified plant readiness
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E6E2D8] bg-[#ffffff]">
            {[
              {
                step: "01",
                title: "Select Track",
                desc: "Match an academic discipline module or professional award to your career trajectory or facility audit requirements."
              },
              {
                step: "02",
                title: "Confirm Schedule",
                desc: "Receive batch dates, delivery modes (on-campus, virtual, or on-site), and applicable academic concessions."
              },
              {
                step: "03",
                title: "Practical Immersion",
                desc: "Work directly through factory SOPs, hazard analysis simulations, and hygiene audit checklists with active auditors."
              },
              {
                step: "04",
                title: "Verified Credential",
                desc: "Complete objective module assessments to earn an institutional or EOSH-scoped certificate of competence."
              }
            ].map((item) => (
              <div
                key={item.step}
                className="p-7 border-r border-b border-[#E6E2D8] space-y-3"
              >
                <span className="text-2xl font-mono font-semibold text-[#004B87] block">
                  {item.step}
                </span>
                <h3 className="text-lg font-heading font-semibold text-[#161616]">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#4a4a46] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 6 — INSTITUTIONAL PARTNERSHIPS SPLIT BANNER
          ========================================================================= */}
      <section className="bg-[#004B87] text-white border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 px-4 sm:px-6 lg:px-10 py-14 lg:py-20 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#81C784]">
              <Building2 className="w-4 h-4" />
              <span>University & Corporate MoUs</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-white leading-tight tracking-[-0.025em]">
              Custom campus workshops and plant-wide training cohorts.
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              We partner with Deans, Placement Cells, and QA Heads to deliver guest lectures, Faculty Development Programs, and turnkey corporate batches scaled to your plant schedule.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-white/95">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#81C784] shrink-0" />
                <span>Campus Workshops & FDPs</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#81C784] shrink-0" />
                <span>Plant Hygiene Bootcamps</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#81C784] shrink-0" />
                <span>Placement Audit Readiness</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#81C784] shrink-0" />
                <span>Group Fee Concessions</span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => {
                  setEnquiryPathway("professional");
                  setFormData((prev) => ({
                    ...prev,
                    course_name: "Institutional Collaboration / MoU Request"
                  }));
                  scrollToSection("enquiry-section");
                }}
                className="inline-flex items-center gap-2.5 bg-[#ffffff] text-[#004B87] hover:bg-[#FDFCF8] text-xs sm:text-sm font-semibold px-6 py-3.5 transition-colors cursor-pointer"
              >
                <Users className="w-4 h-4" />
                <span>Request Institutional Partnership</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[300px] lg:min-h-full bg-[#002B4E] border-t lg:border-t-0 lg:border-l border-white/15">
            <Image
              src="/images/gallery/university-cohort-group-session.jpg"
              alt="University cohort training session with Haridra"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 7 — DUAL-PATHWAY ENQUIRY DESK
          ========================================================================= */}
      <section id="enquiry-section" className="py-16 lg:py-24 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info Rail */}
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                  Registration & Syllabus Desk
                </span>
                <h2 className="text-3xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                  Enquire About Training Programs
                </h2>
                <p className="text-sm text-[#4a4a46] leading-relaxed">
                  Select your pathway to request batch dates, detailed curriculum outlines, or institutional concessions.
                </p>
              </div>

              <div className="bg-[#ffffff] border border-[#E6E2D8] p-6 space-y-4">
                <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#161616]">
                  Included With Every Enquiry
                </h3>
                <ul className="space-y-3 text-xs text-[#4a4a46]">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>Complete topic-wise module syllabus PDF</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>Upcoming batch schedule & hybrid/on-site slots</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>Student & institutional batch concession details</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Right Interactive Dual Enquiry Form */}
            <div className="lg:col-span-8 bg-[#ffffff] border border-[#E6E2D8] p-6 sm:p-10 space-y-6">
              {/* Pathway Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-2 border border-[#E6E2D8]">
                <button
                  type="button"
                  onClick={() => setEnquiryPathway("student")}
                  className={`py-3.5 px-4 text-xs sm:text-sm font-semibold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                    enquiryPathway === "student"
                      ? "bg-[#004B87] text-white"
                      : "bg-[#FDFCF8] text-[#161616] hover:bg-[#F4F1EA]"
                  }`}
                >
                  <GraduationCap className="w-4 h-4" />
                  <span>Student / Academic Enquiry</span>
                </button>
                <button
                  type="button"
                  onClick={() => setEnquiryPathway("professional")}
                  className={`py-3.5 px-4 text-xs sm:text-sm font-semibold border-t sm:border-t-0 sm:border-l border-[#E6E2D8] transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                    enquiryPathway === "professional"
                      ? "bg-[#2E7D32] text-white"
                      : "bg-[#FDFCF8] text-[#161616] hover:bg-[#F4F1EA]"
                  }`}
                >
                  <Briefcase className="w-4 h-4" />
                  <span>Professional / Corporate Enquiry</span>
                </button>
              </div>

              {formStatus === "success" ? (
                <div className="p-8 bg-[#FDFCF8] border border-[#2E7D32] text-center space-y-4">
                  <div className="w-12 h-12 bg-[#2E7D32] text-white flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-heading font-medium text-[#161616]">
                    Enquiry Submitted Successfully
                  </h3>
                  <p className="text-xs sm:text-sm text-[#4a4a46] max-w-lg mx-auto leading-relaxed">
                    {statusMessage}
                  </p>
                  <button
                    type="button"
                    onClick={() => setFormStatus("idle")}
                    className="px-6 py-2.5 bg-[#004B87] hover:bg-[#003366] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-5">
                  {formStatus === "error" && (
                    <div className="p-4 bg-red-50 border border-red-300 text-red-800 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{statusMessage}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Priya Sharma"
                        value={formData.full_name}
                        onChange={(e) =>
                          setFormData({ ...formData, full_name: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="name@organization.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                        Phone / Mobile Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                      />
                    </div>

                    {enquiryPathway === "student" ? (
                      <>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            College / University Name *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="University / Institute name"
                            value={formData.institution_name}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                institution_name: e.target.value
                              })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Degree / Academic Branch *
                          </label>
                          <select
                            value={formData.academic_background}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                academic_background: e.target.value
                              })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          >
                            <option value="B.Tech Food Science and Technology">
                              B.Tech Food Science & Technology
                            </option>
                            <option value="B.Sc. Agriculture">B.Sc. Agriculture</option>
                            <option value="B.Sc. Food Science">B.Sc. Food Science</option>
                            <option value="B.Sc. Hotel Management">
                              B.Sc. Hotel Management
                            </option>
                            <option value="M.Sc. Microbiology / Biotechnology">
                              M.Sc. Microbiology / Biotechnology
                            </option>
                            <option value="Other Life Sciences Degree">
                              Other Life Sciences Degree
                            </option>
                          </select>
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Year of Study
                          </label>
                          <select
                            value={formData.year_of_study}
                            onChange={(e) =>
                              setFormData({ ...formData, year_of_study: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          >
                            <option value="1st Year">1st Year</option>
                            <option value="2nd Year">2nd Year</option>
                            <option value="3rd Year">3rd Year</option>
                            <option value="Final Year">Final Year</option>
                            <option value="Recent Graduate">Recent Graduate</option>
                          </select>
                        </div>

                        <div className="space-y-1.5 sm:col-span-2">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Module / Subject of Interest
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Food Safety and Hygiene (HFSA-BFST-01)"
                            value={formData.course_name}
                            onChange={(e) =>
                              setFormData({ ...formData, course_name: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          />
                        </div>
                      </>
                    ) : (
                      <>
                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Company / Organization *
                          </label>
                          <input
                            type="text"
                            required
                            placeholder="Food Manufacturing / Catering / Retail Company"
                            value={formData.organization}
                            onChange={(e) =>
                              setFormData({ ...formData, organization: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Designation / Job Role
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. QA Manager, Production Supervisor"
                            value={formData.designation}
                            onChange={(e) =>
                              setFormData({ ...formData, designation: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Batch / Participants Count
                          </label>
                          <select
                            value={formData.participants_count}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                participants_count: e.target.value
                              })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          >
                            <option value="Individual (1 participant)">
                              Individual (1 participant)
                            </option>
                            <option value="Small Team (2 - 5 participants)">
                              Small Team (2 - 5 participants)
                            </option>
                            <option value="Department Batch (6 - 15 participants)">
                              Department Batch (6 - 15 participants)
                            </option>
                            <option value="Plant-Wide Cohort (15+ participants)">
                              Plant-Wide Cohort (15+ participants)
                            </option>
                          </select>
                        </div>

                        <div className="space-y-1.5 sm:col-span-2">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Professional Award Program of Interest
                          </label>
                          <select
                            value={formData.course_name}
                            onChange={(e) =>
                              setFormData({ ...formData, course_name: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          >
                            <option value="">-- Select Award Program --</option>
                            {professionalAwards.map((a) => (
                              <option key={a.id} value={a.title}>
                                {a.title} ({a.code})
                              </option>
                            ))}
                            <option value="Custom Corporate Cohort">
                              Custom Corporate Cohort
                            </option>
                            <option value="Institutional Collaboration / MoU Request">
                              Institutional Collaboration / MoU Request
                            </option>
                          </select>
                        </div>
                      </>
                    )}

                    <div className="space-y-1.5 sm:col-span-2">
                      <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                        Specific Requirements / Message
                      </label>
                      <textarea
                        rows={4}
                        placeholder={
                          enquiryPathway === "student"
                            ? "Please share syllabus, upcoming batch schedule, or college group concession details..."
                            : "Please share corporate cohort pricing, custom SOP focus areas, or on-site dates..."
                        }
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                      />
                    </div>
                  </div>

                  <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#E6E2D8]">
                    <div className="flex items-center gap-2 text-xs text-[#4a4a46]">
                      <ShieldCheck className="w-4 h-4 text-[#2E7D32] shrink-0" />
                      <span>
                        Used strictly for academic and corporate training coordination.
                      </span>
                    </div>

                    <button
                      type="submit"
                      disabled={formStatus === "submitting"}
                      className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 text-white text-xs font-semibold px-7 py-3.5 transition-colors disabled:opacity-50 cursor-pointer ${
                        enquiryPathway === "student"
                          ? "bg-[#004B87] hover:bg-[#003366]"
                          : "bg-[#2E7D32] hover:bg-[#1B5E20]"
                      }`}
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {formStatus === "submitting"
                          ? "Submitting Enquiry..."
                          : "Submit Training Enquiry"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
