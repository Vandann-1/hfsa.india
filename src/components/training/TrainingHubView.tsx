"use client";

import React, { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { AcademicCategory, CourseItem, EnquiryInput } from "@/lib/api";
import AnimatedCounter from "@/components/ui/AnimatedCounter";
import CourseCard from "@/components/ui/CourseCard";
import {
  GraduationCap,
  Briefcase,
  CheckCircle2,
  ArrowRight,
  ShieldCheck,
  Building2,
  Users,
  Search,
  Check,
  Send,
  AlertCircle,
  Award,
  Laptop,
  Factory,
  FlaskConical,
  ChevronRight,
  X
} from "lucide-react";

interface TrainingHubViewProps {
  categories: AcademicCategory[];
  professionalAwards: CourseItem[];
  allCourses: CourseItem[];
}

type TrainingTrackId = "industrial" | "food-safety" | "product-development";
type CatalogFilterId =
  | "all"
  | TrainingTrackId
  | "professional-awards"
  | "student-modules";
type ModeFilterId = "all" | "online" | "offline" | "internship";

type AwardDomainFilter =
  | "all"
  | "management"
  | "manufacturing"
  | "catering_retail"
  | "quality_hazards";

interface TrackConfig {
  id: TrainingTrackId;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  mappedSlugs: string[];
}

const TRAINING_TRACKS: TrackConfig[] = [
  {
    id: "industrial",
    title: "Industrial Training",
    icon: Factory,
    mappedSlugs: [
      "award-in-food-safety-manufacturing",
      "award-in-food-process-safety-management",
      "award-in-food-quality-control-fqc",
      "award-in-food-safety-and-sanitation-for-food-manufacturers",
      "quality-control-in-food-production",
      "food-packaging-technology",
      "organic-farming-practices",
      "soil-health-assessment"
    ]
  },
  {
    id: "food-safety",
    title: "Food Safety Training",
    icon: ShieldCheck,
    mappedSlugs: [
      "award-in-basic-food-safety",
      "award-in-food-safety-management",
      "award-in-food-hygiene-and-safety-management",
      "award-in-food-safety-catering",
      "award-in-food-safety-retail",
      "award-in-food-safety-supervision",
      "award-in-food-safety-hazards",
      "award-in-food-safety-for-management-professionals",
      "food-safety-and-hygiene",
      "food-microbiology-basics",
      "food-and-beverage-management",
      "pest-management-techniques"
    ]
  },
  {
    id: "product-development",
    title: "Product Development Training",
    icon: FlaskConical,
    mappedSlugs: [
      "sensory-evaluation-of-food-products",
      "nutritional-labeling-regulations",
      "introduction-to-food-preservation-techniques",
      "food-additives-and-their-applications",
      "flavor-chemistry",
      "plant-based-foods-and-nutrition"
    ]
  }
];

const CATALOG_FILTER_TABS: { id: CatalogFilterId; label: string }[] = [
  { id: "all", label: "All Courses" },
  { id: "industrial", label: "Industrial Training" },
  { id: "food-safety", label: "Food Safety Training" },
  { id: "product-development", label: "Product Development Training" },
  { id: "professional-awards", label: "Professional Awards" },
  { id: "student-modules", label: "Student Modules" }
];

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
      (t.includes("management") && !t.includes("process") && !t.includes("hygiene")) ||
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
  professionalAwards,
  allCourses
}: TrainingHubViewProps) {
  const [catalogSearch, setCatalogSearch] = useState("");
  const [catalogFilter, setCatalogFilter] = useState<CatalogFilterId>("all");
  const [modeFilter, setModeFilter] = useState<ModeFilterId>("all");
  const [showAllCourses, setShowAllCourses] = useState(false);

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
    preferred_mode: "Online & Offline (Flexible)",
    message: ""
  });

  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [statusMessage, setStatusMessage] = useState("");

  const searchParams = useSearchParams();
  const trackParam = searchParams.get("track");

  useEffect(() => {
    if (
      trackParam === "industrial" ||
      trackParam === "food-safety" ||
      trackParam === "product-development"
    ) {
      setCatalogFilter(trackParam);
    }
  }, [trackParam]);

  const searchedCourses = useMemo(() => {
    const q = catalogSearch.trim().toLowerCase();

    return allCourses.filter((course) => {
      if (catalogFilter === "professional-awards" && course.program_type !== "professional_award") {
        return false;
      }
      if (catalogFilter === "student-modules" && course.program_type !== "student_subject") {
        return false;
      }
      if (
        catalogFilter === "industrial" ||
        catalogFilter === "food-safety" ||
        catalogFilter === "product-development"
      ) {
        const trackObj = TRAINING_TRACKS.find((t) => t.id === catalogFilter);
        const matchesTrack =
          course.training_track === catalogFilter ||
          Boolean(trackObj?.mappedSlugs.includes(course.slug));
        if (!matchesTrack) return false;
      }

      if (modeFilter === "online" && !course.delivery_mode.toLowerCase().includes("online")) {
        return false;
      }
      if (
        modeFilter === "offline" &&
        !(
          course.delivery_mode.toLowerCase().includes("offline") ||
          course.delivery_mode.toLowerCase().includes("classroom") ||
          course.delivery_mode.toLowerCase().includes("on-site") ||
          course.delivery_mode.toLowerCase().includes("lab") ||
          course.delivery_mode.toLowerCase().includes("plant")
        )
      ) {
        return false;
      }
      if (modeFilter === "internship" && !course.internship_included) {
        return false;
      }

      if (!q) return true;
      const haystack = [
        course.title,
        course.short_description,
        course.category_name || "",
        course.delivery_mode,
        ...(course.learning_outcomes || [])
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allCourses, catalogSearch, catalogFilter, modeFilter]);

  const isFilteringCatalog =
    catalogSearch.trim().length > 0 || catalogFilter !== "all" || modeFilter !== "all";

  const visibleCatalogCourses = useMemo(() => {
    if (isFilteringCatalog || showAllCourses) return searchedCourses;
    return searchedCourses.filter((c) => Boolean(c.training_track)).slice(0, 6);
  }, [searchedCourses, isFilteringCatalog, showAllCourses]);

  const activeCategory =
    categories.find((c) => c.id === selectedCategoryTab) || categories[0];

  const filteredAwards = useMemo(() => {
    const q = awardSearch.trim().toLowerCase();
    return professionalAwards.filter((award) => {
      if (!matchesAwardDomain(award, awardDomain)) return false;
      if (!q) return true;
      return (
        award.title.toLowerCase().includes(q) ||
        award.short_description.toLowerCase().includes(q)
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

  const handleTrackSelect = (trackId: TrainingTrackId) => {
    setCatalogFilter(trackId);
    scrollToSection("course-explorer");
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
            ? "Student / Internship Training Program"
            : "Corporate / Professional Training Program"),
        subject: `${
          enquiryPathway === "student" ? "[Student / Internship Enquiry]" : "[Professional Enquiry]"
        } ${formData.course_name || "Food Safety Training Program"}`,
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
          "Requesting detailed program syllabus, online/offline schedule, and internship/cohort registration."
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
        "Thank you! Your enquiry has been received. Our academic and technical training coordinators will contact you shortly with the syllabus, schedule, and online/offline batch options."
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
        preferred_mode: "Online & Offline (Flexible)",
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
          SECTION 1 — FOOD SAFETY TRAININGS HERO BANNER & 3-TRACK LAUNCHER
          ========================================================================= */}
      <section className="relative bg-[#002B4E] text-white border-b border-[#E6E2D8] overflow-hidden">
        <Image
          src="/images/gallery/haridra-training-center-stage.jpg"
          alt="Haridra Food Safety Trainings Center"
          fill
          priority
          className="object-cover opacity-20"
          sizes="100vw"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center space-y-3">
          <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#81C784] block">
            Online &amp; Offline • Internship-Integrated Programs
          </span>
          <h1 className="text-3xl sm:text-5xl font-heading font-normal text-white tracking-[-0.03em]">
            Food Safety Trainings
          </h1>
          <nav
            aria-label="Breadcrumb"
            className="flex items-center justify-center gap-2 text-xs text-white/80 font-mono"
          >
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-[#81C784]" />
            <span className="text-white font-semibold">Food Safety Trainings</span>
          </nav>
        </div>
      </section>

      <section className="bg-[#FDFCF8] border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-10">
          {/* Split Overview: Text Left, Training Visual Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87]">
                <span className="w-6 h-0.5 bg-[#2E7D32]" />
                <span>Industry &amp; Internship Skill Development</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em] leading-[1.12]">
                Food Safety Trainings
              </h2>

              <div className="space-y-3.5 text-sm sm:text-base text-[#4a4a46] leading-relaxed">
                <p>
                  Training is an essential part of education and professional work to empower
                  students and industry teams with the practical skills required across the food
                  sector.
                </p>
                <p>
                  We structure our food industry training into three focused disciplines:{" "}
                  <strong className="text-[#161616]">Industrial Training</strong>,{" "}
                  <strong className="text-[#161616]">Food Safety Training</strong>, and{" "}
                  <strong className="text-[#161616]">Product Development Training</strong>.
                </p>
                <p>
                  Each training program is conducted in{" "}
                  <strong className="text-[#004B87]">Online and Offline</strong> (classroom,
                  laboratory, and factory on-site) modes based on duration, cohort size, and
                  operational necessity.
                </p>
                <p>
                  We are pleased to include training as a core part of our{" "}
                  <strong className="text-[#2E7D32]">Internship Program</strong>, helping learners
                  develop hands-on knowledge across diverse food industries and real compliance
                  requirements.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="p-3.5 bg-[#ffffff] border border-[#E6E2D8] flex items-center gap-2.5 text-xs font-semibold text-[#161616]">
                  <Laptop className="w-4 h-4 text-[#004B87] shrink-0" />
                  <span>Online &amp; Offline Modes</span>
                </div>
                <div className="p-3.5 bg-[#ffffff] border border-[#E6E2D8] flex items-center gap-2.5 text-xs font-semibold text-[#161616]">
                  <GraduationCap className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <span>Internship Integrated</span>
                </div>
                <div className="p-3.5 bg-[#ffffff] border border-[#E6E2D8] flex items-center gap-2.5 text-xs font-semibold text-[#161616]">
                  <ShieldCheck className="w-4 h-4 text-[#004B87] shrink-0" />
                  <span>Industry Verified Syllabi</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 space-y-3">
              <div className="relative h-[280px] sm:h-[340px] border border-[#E6E2D8] overflow-hidden bg-[#F4F1EA]">
                <Image
                  src="/images/food-safety-training-lab.jpg"
                  alt="Haridra Food Safety Training and Practical Quality Lab"
                  fill
                  className="object-cover"
                  priority
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[#ffffff] border border-[#E6E2D8] px-4 py-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[#161616]">
                  <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
                  <span>Audit-Backed Mentors &amp; Practical Labs</span>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#004B87] font-semibold">
                  {allCourses.length} Total Modules
                </span>
              </div>
            </div>
          </div>

          {/* 3 Prominent Training Track Action Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            {TRAINING_TRACKS.map((track) => {
              const Icon = track.icon;
              const isSelected = catalogFilter === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => handleTrackSelect(track.id)}
                  className={`group text-left px-6 py-5 border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isSelected
                      ? "bg-[#2E7D32] border-[#2E7D32] text-white shadow-sm"
                      : "bg-[#004B87] border-[#004B87] text-white hover:bg-[#2E7D32] hover:border-[#2E7D32]"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-10 h-10 bg-white/15 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="min-w-0">
                      <span className="text-base font-heading font-semibold block leading-snug">
                        {track.title}
                      </span>
                      <span className="text-[11px] text-white/85 block truncate mt-0.5">
                        Explore courses &amp; syllabus
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white shrink-0 group-hover:translate-x-1 transition-transform" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          SECTION 2 — COURSE SEARCH BAR & CATALOG EXPLORER
          ========================================================================= */}
      <section
        id="course-explorer"
        className="py-14 lg:py-16 bg-[#F4F1EA] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* Search & Filter Box */}
          <div className="bg-[#ffffff] border border-[#E6E2D8] rounded-xl p-5 sm:p-6 shadow-sm space-y-4">
            <div className="flex flex-col md:flex-row gap-3">
              {/* Main Search Input */}
              <div className="relative flex-1">
                <Search className="w-5 h-5 text-[#4a4a46] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  aria-label="Search all training courses"
                  placeholder="Search courses by topic, skill, HACCP, industrial training, NPD, internship..."
                  value={catalogSearch}
                  onChange={(e) => setCatalogSearch(e.target.value)}
                  className="w-full pl-12 pr-10 py-3.5 rounded-lg border border-[#CBD5E1] bg-[#FDFCF8] focus:bg-white text-sm text-[#161616] focus:outline-none focus:border-[#004B87]"
                />
                {catalogSearch && (
                  <button
                    type="button"
                    onClick={() => setCatalogSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#4a4a46] hover:text-[#161616] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Delivery Mode / Internship Filter */}
              <div className="w-full md:w-56 shrink-0">
                <select
                  aria-label="Filter by delivery mode"
                  value={modeFilter}
                  onChange={(e) => setModeFilter(e.target.value as ModeFilterId)}
                  className="w-full h-full px-4 py-3.5 rounded-lg border border-[#CBD5E1] bg-[#FDFCF8] text-xs sm:text-sm font-medium text-[#161616] focus:outline-none focus:border-[#004B87]"
                >
                  <option value="all">All Modes (Online &amp; Offline)</option>
                  <option value="online">Online Mode</option>
                  <option value="offline">Offline / Lab / Plant</option>
                  <option value="internship">Internship Included</option>
                </select>
              </div>
            </div>

            {/* Category / Track Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap items-center gap-2">
                {CATALOG_FILTER_TABS.map((tab) => {
                  const isActive = catalogFilter === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setCatalogFilter(tab.id);
                        setShowAllCourses(false);
                      }}
                      className={`px-3.5 py-2 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                        isActive
                          ? "bg-[#004B87] border-[#004B87] text-white"
                          : "bg-[#FDFCF8] border-[#E6E2D8] text-[#161616] hover:border-[#004B87]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3 text-xs text-[#4a4a46]">
                <span>
                  Showing <strong className="text-[#161616]">{visibleCatalogCourses.length}</strong>{" "}
                  {isFilteringCatalog || showAllCourses
                    ? `of ${searchedCourses.length} matching courses`
                    : `featured courses (${allCourses.length} total)`}
                </span>
                {isFilteringCatalog && (
                  <button
                    type="button"
                    onClick={() => {
                      setCatalogSearch("");
                      setCatalogFilter("all");
                      setModeFilter("all");
                    }}
                    className="font-semibold text-[#004B87] hover:underline cursor-pointer"
                  >
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Search Results Course Grid */}
          {visibleCatalogCourses.length === 0 ? (
            <div className="bg-[#ffffff] border border-[#E6E2D8] rounded-xl p-12 text-center space-y-3">
              <p className="text-base font-medium text-[#161616]">
                No training courses matched your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCatalogSearch("");
                  setCatalogFilter("all");
                  setModeFilter("all");
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#004B87] text-white text-xs font-semibold cursor-pointer"
              >
                Show All Courses
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visibleCatalogCourses.map((course) => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>

              {!isFilteringCatalog && searchedCourses.length > visibleCatalogCourses.length && (
                <div className="text-center">
                  <button
                    type="button"
                    onClick={() => setShowAllCourses(true)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#004B87] bg-[#ffffff] text-[#004B87] hover:bg-[#004B87] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>View All {searchedCourses.length} Courses</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 3 — PROGRAM ARCHITECTURE METRICS & DUAL PATHWAYS MATRIX
          ========================================================================= */}
      <section className="py-16 lg:py-20 bg-[#FDFCF8] border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 4-Column Program Architecture Strip */}
          <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-l border-[#E6E2D8] bg-[#ffffff]">
            <div className="p-6 border-r border-b border-[#E6E2D8]">
              <p className="text-3xl font-heading font-semibold text-[#004B87]">
                <AnimatedCounter value="03" />
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-[#161616] font-semibold mt-1">
                Core Training Tracks
              </p>
              <p className="text-xs text-[#4a4a46] mt-1">
                Industrial, Food Safety &amp; Product Development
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
                Across {categories.length} university degree disciplines
              </p>
            </div>
            <div className="p-6 border-r border-b border-[#E6E2D8]">
              <p className="text-3xl font-heading font-semibold text-[#2E7D32]">
                <AnimatedCounter value={allCourses.length} />
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-[#161616] font-semibold mt-1">
                Total Verified Courses
              </p>
              <p className="text-xs text-[#4a4a46] mt-1">
                Track courses, awards &amp; student syllabi
              </p>
            </div>
            <div className="p-6 border-r border-b border-[#E6E2D8]">
              <p className="text-3xl font-heading font-semibold text-[#2E7D32]">
                Online &amp; Offline
              </p>
              <p className="text-xs font-mono uppercase tracking-wider text-[#161616] font-semibold mt-1">
                Flexible Delivery + Internships
              </p>
              <p className="text-xs text-[#4a4a46] mt-1">
                Live virtual, campus workshops &amp; factory cohorts
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                Structured Learning Pathways
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Two specialized pathways for academia and industry
              </h2>
            </div>
            <p className="text-sm text-[#4a4a46] max-w-md">
              Select the student pathway to strengthen internship and placement readiness, or choose professional awards tailored to plant operations, catering, and auditing.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Pathway A: Academic Student Training */}
            <div className="bg-[#ffffff] border border-[#E6E2D8] border-t-4 border-t-[#004B87] p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87]">
                    Pathway 01 — University, College &amp; Intern Cohorts
                  </span>
                  <GraduationCap className="w-5 h-5 text-[#004B87] shrink-0" />
                </div>

                <h3 className="text-2xl font-heading font-medium text-[#161616]">
                  Student Academic Skill Modules &amp; Internships
                </h3>

                <p className="text-sm text-[#4a4a46] leading-relaxed">
                  Bridges the divide between academic degree theory and commercial food plant realities. Covers real factory SOPs, lab quality testing, product formulation, nutritional labeling regulations, and hospitality hygiene systems.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 text-xs text-[#161616]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#004B87] shrink-0" />
                    <span>B.Tech Food Science &amp; Tech</span>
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
                  Student / Internship Enquiry →
                </button>
              </div>
            </div>

            {/* Pathway B: Professional Industry Awards */}
            <div className="bg-[#ffffff] border border-[#E6E2D8] border-t-4 border-t-[#2E7D32] p-8 flex flex-col justify-between space-y-6">
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32]">
                    Pathway 02 — Industry &amp; Corporate Teams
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
                    <span>QA / QC Executives &amp; Lab Staff</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>Plant &amp; Line Supervisors</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>Commercial Kitchens &amp; Catering</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-[#2E7D32] shrink-0" />
                    <span>Corporate &amp; Retail Leadership</span>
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
          SECTION 4 — ACADEMIC SPECIALIZATIONS EXPLORER (4 DEGREE DISCIPLINES)
          ========================================================================= */}
      <section
        id="academic-backgrounds"
        className="py-16 lg:py-24 bg-[#F4F1EA] border-b border-[#E6E2D8]"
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
                    className="group flex flex-col justify-between bg-[#ffffff] rounded-xl overflow-hidden border border-[#E6E2D8] shadow-sm hover:shadow-md hover:border-[#004B87]/50 transition-all duration-300"
                  >
                    <Link
                      href={`/training-programs/${subject.slug}`}
                      className="relative w-full h-52 overflow-hidden bg-[#F4F1EA] block shrink-0"
                    >
                      <Image
                        src={subject.image || "/images/food-safety-training-lab.jpg"}
                        alt={subject.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        sizes="(max-width: 768px) 100vw, 33vw"
                      />
                    </Link>

                    <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                      <div className="space-y-2.5">
                        <h4 className="text-lg font-heading font-bold text-[#161616] group-hover:text-[#004B87] transition-colors leading-snug">
                          <Link href={`/training-programs/${subject.slug}`}>
                            {subject.title}
                          </Link>
                        </h4>
                        <p className="text-sm text-[#4A4A46] leading-relaxed line-clamp-3">
                          {subject.shortDescription}
                        </p>
                      </div>

                      <div>
                        <Link
                          href={`/training-programs/${subject.slug}`}
                          className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-[#CBD5E1] text-xs font-semibold text-[#161616] hover:bg-[#004B87] hover:text-white hover:border-[#004B87] transition-colors"
                        >
                          Explore Now
                        </Link>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* =========================================================================
          SECTION 5 — PROFESSIONAL AWARDS CATALOG (12 PROGRAMS)
          ========================================================================= */}
      <section
        id="professional-training"
        className="py-16 lg:py-24 bg-[#FDFCF8] border-b border-[#E6E2D8]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32] block">
                Vocational &amp; Corporate Certification
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Professional Food Safety &amp; Quality Awards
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
                placeholder="Search award title or keyword..."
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
                <CourseCard key={award.id} course={award} />
              ))}
            </div>
          )}

          {/* EOSH UK Accreditation Statement */}
          <div className="bg-[#ffffff] border border-[#E6E2D8] p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Award className="w-6 h-6 text-[#2E7D32] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <h3 className="text-sm font-semibold text-[#161616] uppercase tracking-wider font-mono">
                  Accreditation &amp; Credential Transparency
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
          SECTION 6 — 4-STEP DELIVERY METHODOLOGY
          ========================================================================= */}
      <section className="py-16 lg:py-20 bg-[#F4F1EA] border-b border-[#E6E2D8]">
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
                desc: "Choose Industrial, Food Safety, or Product Development training aligned with your career or plant audit goals."
              },
              {
                step: "02",
                title: "Confirm Mode & Batch",
                desc: "Select Online, Offline, or Internship-integrated cohorts with flexible scheduling and academic concessions."
              },
              {
                step: "03",
                title: "Practical Immersion",
                desc: "Work directly through factory SOPs, formulation labs, hazard simulations, and hygiene audit checklists."
              },
              {
                step: "04",
                title: "Verified Credential",
                desc: "Complete objective module or internship evaluations to earn an institutional or EOSH-scoped certificate."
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
          SECTION 7 — INSTITUTIONAL PARTNERSHIPS SPLIT BANNER
          ========================================================================= */}
      <section className="bg-[#004B87] text-white border-b border-[#E6E2D8]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 px-4 sm:px-6 lg:px-10 py-14 lg:py-20 space-y-6">
            <div className="inline-flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#81C784]">
              <Building2 className="w-4 h-4" />
              <span>University &amp; Corporate MoUs</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-heading font-normal text-white leading-tight tracking-[-0.025em]">
              Custom campus workshops, internships and plant-wide training cohorts.
            </h2>

            <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
              We partner with Deans, Placement Cells, and QA Heads to deliver guest lectures, internship-integrated training, Faculty Development Programs, and turnkey corporate batches scaled to your schedule.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-white/95">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#81C784] shrink-0" />
                <span>Internship-Integrated Training</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#81C784] shrink-0" />
                <span>Plant Hygiene Bootcamps</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#81C784] shrink-0" />
                <span>Campus Workshops &amp; FDPs</span>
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
          SECTION 8 — DUAL-PATHWAY ENQUIRY DESK
          ========================================================================= */}
      <section id="enquiry-section" className="py-16 lg:py-24 bg-[#FDFCF8]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Info Rail */}
            <div className="lg:col-span-4 space-y-6">
              <div className="space-y-3">
                <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                  Registration &amp; Syllabus Desk
                </span>
                <h2 className="text-3xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                  Enquire About Training Programs
                </h2>
                <p className="text-sm text-[#4a4a46] leading-relaxed">
                  Select your pathway to request online/offline batch dates, internship options, detailed curriculum outlines, or institutional concessions.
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
                    <span>Online, offline &amp; internship cohort schedule</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                    <span>Student &amp; institutional batch concession details</span>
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
                  <span>Student / Internship Enquiry</span>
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
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                        Preferred Mode
                      </label>
                      <select
                        value={formData.preferred_mode}
                        onChange={(e) =>
                          setFormData({ ...formData, preferred_mode: e.target.value })
                        }
                        className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                      >
                        <option value="Online & Offline (Flexible)">
                          Online &amp; Offline (Flexible)
                        </option>
                        <option value="Online Live Interactive">
                          Online Live Interactive
                        </option>
                        <option value="Offline (Classroom / Lab / Plant)">
                          Offline (Classroom / Lab / Plant)
                        </option>
                        <option value="Internship-Integrated Program">
                          Internship-Integrated Program
                        </option>
                      </select>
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
                              B.Tech Food Science &amp; Technology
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

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Training Track / Course of Interest
                          </label>
                          <input
                            type="text"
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

                        <div className="space-y-1.5">
                          <label className="text-xs font-semibold text-[#161616] uppercase tracking-wider block">
                            Program / Track of Interest
                          </label>
                          <select
                            value={formData.course_name}
                            onChange={(e) =>
                              setFormData({ ...formData, course_name: e.target.value })
                            }
                            className="w-full px-4 py-3 border border-[#E6E2D8] text-xs text-[#161616] focus:outline-none focus:border-[#004B87] bg-[#ffffff]"
                          >
                            <option value="">-- Select Training Program --</option>
                            <optgroup label="Core Training Tracks">
                              <option value="Industrial Training Track">
                                Industrial Training Track
                              </option>
                              <option value="Food Safety Training Track">
                                Food Safety Training Track
                              </option>
                              <option value="Product Development Training Track">
                                Product Development Training Track
                              </option>
                            </optgroup>
                            <optgroup label="Professional Awards">
                              {professionalAwards.map((a) => (
                                <option key={a.id} value={a.title}>
                                  {a.title}
                                </option>
                              ))}
                            </optgroup>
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
                        Used strictly for academic, internship, and corporate training coordination.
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
