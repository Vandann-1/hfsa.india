import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { api } from "@/lib/api";
import {
  Award,
  ShieldCheck,
  Users,
  Check,
  Clock,
  Laptop,
  GraduationCap,
  Briefcase,
  Layers,
  ArrowRight,
  BookOpen,
  FileCheck2
} from "lucide-react";

interface CourseDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  const courses = await api.getCourses();
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params
}: CourseDetailPageProps): Promise<Metadata> {
  const course = await api.getCourseBySlug(params.slug);
  if (!course) {
    return { title: "Program Not Found | Haridra Food Safety Assurance" };
  }
  return {
    title: `${course.title} | Training & Education | Haridra`,
    description: course.short_description
  };
}

export const revalidate = 60;

export default async function CourseDetailPage({ params }: CourseDetailPageProps) {
  const course = await api.getCourseBySlug(params.slug);

  if (!course) {
    notFound();
  }

  const allCourses = await api.getCourses();
  const relatedCourses = allCourses
    .filter(
      (c) =>
        c.slug !== course.slug &&
        (c.category_name === course.category_name ||
          c.program_type === course.program_type)
    )
    .slice(0, 3);

  const isStudentSubject = course.program_type === "student_subject";

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#FDFCF8] text-[#161616]">
        {/* =========================================================================
            SECTION 1 — EDITORIAL COURSE HEADER
            ========================================================================= */}
        <section className="bg-[#FDFCF8] border-b border-[#E6E2D8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
            <div className="max-w-4xl space-y-6">
              {/* Breadcrumb */}
              <nav
                aria-label="Breadcrumb"
                className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#4a4a46]"
              >
                <Link
                  href="/training-programs"
                  className="hover:text-[#004B87] font-semibold"
                >
                  Training Programs
                </Link>
                <span>/</span>
                <span className="text-[#004B87] font-semibold">
                  {course.category_name ||
                    (isStudentSubject
                      ? "Academic Track"
                      : "Professional Award")}
                </span>
                <span>/</span>
                <span className="text-[#161616] font-semibold line-clamp-1">{course.title}</span>
              </nav>

              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-3 py-1 border ${
                    isStudentSubject
                      ? "bg-[#ffffff] border-[#004B87] text-[#004B87]"
                      : "bg-[#ffffff] border-[#2E7D32] text-[#2E7D32]"
                  }`}
                >
                  {isStudentSubject ? (
                    <GraduationCap className="w-3.5 h-3.5" />
                  ) : (
                    <Briefcase className="w-3.5 h-3.5" />
                  )}
                  <span>
                    {isStudentSubject
                      ? "Student Academic Module"
                      : "Professional Industry Award"}
                  </span>
                </span>

                {course.is_eosh_accredited && (
                  <span className="inline-flex items-center gap-1.5 bg-[#2E7D32] text-white text-[11px] font-mono font-semibold uppercase tracking-wider px-3 py-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>EOSH UK Accredited Scope</span>
                  </span>
                )}

                {course.internship_included && (
                  <span className="inline-flex items-center gap-1.5 bg-[#004B87] text-white text-[11px] font-mono font-semibold uppercase tracking-wider px-3 py-1">
                    <GraduationCap className="w-3.5 h-3.5" />
                    <span>Internship Integrated</span>
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-normal text-[#161616] leading-[1.08] tracking-[-0.03em]">
                {course.title}
              </h1>

              <p className="text-base sm:text-lg text-[#4a4a46] leading-relaxed max-w-3xl">
                {course.short_description}
              </p>

              {/* 4-Column Quick Specification Strip (Strict rule: NO course levels displayed) */}
              <div className="grid grid-cols-2 md:grid-cols-4 border-t border-l border-[#E6E2D8] bg-[#ffffff] pt-0">
                <div className="p-4 sm:p-5 border-r border-b border-[#E6E2D8]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4a4a46] flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#004B87]" /> Duration
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#161616] mt-1">
                    {course.duration || "Contact For Batch"}
                  </p>
                </div>

                <div className="p-4 sm:p-5 border-r border-b border-[#E6E2D8]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4a4a46] flex items-center gap-1.5">
                    <Laptop className="w-3.5 h-3.5 text-[#004B87]" /> Delivery Format
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#161616] mt-1">
                    {course.delivery_mode || "Hybrid / On-Site"}
                  </p>
                </div>

                <div className="p-4 sm:p-5 border-r border-b border-[#E6E2D8]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4a4a46] flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-[#2E7D32]" /> Program Track
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#161616] mt-1">
                    {course.category_name || (isStudentSubject ? "Academic Module" : "Professional Training")}
                  </p>
                </div>

                <div className="p-4 sm:p-5 border-r border-b border-[#E6E2D8]">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#4a4a46] flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5 text-[#2E7D32]" /> Fee Policy
                  </span>
                  <p className="text-xs sm:text-sm font-semibold text-[#2E7D32] mt-1">
                    Concessions Available
                  </p>
                </div>
              </div>

              {isStudentSubject && (
                <div className="p-4 bg-[#ffffff] border border-[#E6E2D8] border-l-4 border-l-[#004B87] text-xs text-[#4a4a46] leading-relaxed">
                  <strong className="text-[#161616]">Academic Transparency Notice:</strong>{" "}
                  This module provides applied industry skill enrichment and does not constitute an academic university degree conferred by Haridra Food Safety Assurance.
                </div>
              )}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SECTION 2 — SYLLABUS, OUTCOMES & COURSE ENQUIRY RAIL
            ========================================================================= */}
        <section className="py-14 lg:py-20 bg-[#FDFCF8]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left Column (Span 7) */}
              <div className="lg:col-span-7 space-y-10">
                {/* Program Overview */}
                <div className="bg-[#ffffff] border border-[#E6E2D8] p-7 space-y-3">
                  <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87]">
                    <BookOpen className="w-4 h-4" />
                    <span>Program Overview</span>
                  </div>
                  <h2 className="text-2xl font-heading font-normal text-[#161616] tracking-[-0.02em]">
                    Comprehensive Technical Scope
                  </h2>
                  <p className="text-sm text-[#4a4a46] leading-relaxed">
                    {course.full_description || course.short_description}
                  </p>
                </div>

                {/* Curriculum Modules (if provided) */}
                {course.curriculum && course.curriculum.length > 0 && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32] block">
                        Structured Syllabus
                      </span>
                      <h3 className="text-xl font-heading font-medium text-[#161616]">
                        Curriculum & Module Breakdown
                      </h3>
                    </div>

                    <div className="border-t border-l border-[#E6E2D8] bg-[#ffffff]">
                      {course.curriculum.map((mod, idx) => (
                        <div
                          key={idx}
                          className="p-6 border-r border-b border-[#E6E2D8] space-y-3"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-3">
                              <span className="text-xs font-mono font-semibold text-[#004B87]">
                                {mod.module || `Module 0${idx + 1}`}
                              </span>
                              <h4 className="text-base font-semibold text-[#161616]">
                                {mod.title}
                              </h4>
                            </div>
                          </div>
                          {mod.topics && mod.topics.length > 0 && (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                              {mod.topics.map((topic, tIdx) => (
                                <li
                                  key={tIdx}
                                  className="flex items-start gap-2 text-xs text-[#4a4a46]"
                                >
                                  <Check className="w-3.5 h-3.5 text-[#2E7D32] shrink-0 mt-0.5" />
                                  <span>{topic}</span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Target Audience */}
                {course.target_audience && course.target_audience.length > 0 && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] flex items-center gap-2">
                        <Users className="w-4 h-4" />
                        <span>Target Audience</span>
                      </span>
                      <h3 className="text-xl font-heading font-medium text-[#161616]">
                        Who Should Attend This Program
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {course.target_audience.map((item, idx) => (
                        <div
                          key={idx}
                          className="p-4 bg-[#ffffff] border border-[#E6E2D8] flex items-start gap-3"
                        >
                          <Check className="w-4 h-4 text-[#004B87] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-[#161616] leading-relaxed">
                            {item}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Core Competencies / Learning Outcomes */}
                {course.learning_outcomes && course.learning_outcomes.length > 0 && (
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#2E7D32] flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" />
                        <span>Core Competencies</span>
                      </span>
                      <h3 className="text-xl font-heading font-medium text-[#161616]">
                        What You Will Learn
                      </h3>
                    </div>
                    <div className="bg-[#ffffff] border border-[#E6E2D8] divide-y divide-[#E6E2D8]">
                      {course.learning_outcomes.map((outcome, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-3 px-6 py-4"
                        >
                          <Check className="w-4 h-4 text-[#2E7D32] shrink-0 mt-0.5" />
                          <span className="text-xs sm:text-sm text-[#161616] leading-relaxed">
                            {outcome}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Workplace Impact */}
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] flex items-center gap-2">
                      <Briefcase className="w-4 h-4" />
                      <span>Workplace Impact</span>
                    </span>
                    <h3 className="text-xl font-heading font-medium text-[#161616]">
                      Practical Industry Applications
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-6 bg-[#ffffff] border border-[#E6E2D8] border-t-4 border-t-[#004B87] space-y-2">
                      <h4 className="text-sm font-semibold text-[#161616]">
                        Factory & Facility Compliance
                      </h4>
                      <p className="text-xs text-[#4a4a46] leading-relaxed">
                        Direct application to pre-operational hygiene audits, CCP log verification, and handling statutory food safety inspections.
                      </p>
                    </div>

                    <div className="p-6 bg-[#ffffff] border border-[#E6E2D8] border-t-4 border-t-[#2E7D32] space-y-2">
                      <h4 className="text-sm font-semibold text-[#161616]">
                        Quality Assurance & Testing
                      </h4>
                      <p className="text-xs text-[#4a4a46] leading-relaxed">
                        Execution of microbiological swab plans, raw material intake verification, and Certificate of Analysis (COA) reviews.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Delivery, Assessment & Certification Transparency */}
                <div className="bg-[#ffffff] border border-[#E6E2D8] divide-y divide-[#E6E2D8]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-[#E6E2D8]">
                    <div className="p-6 space-y-2">
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#004B87] flex items-center gap-1.5">
                        <Laptop className="w-4 h-4" />
                        <span>Delivery Formats</span>
                      </h4>
                      <p className="text-xs text-[#4a4a46] leading-relaxed">
                        Available via live interactive online classrooms, on-campus university workshops, and on-site factory training batches.
                      </p>
                    </div>
                    <div className="p-6 space-y-2">
                      <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-[#004B87] flex items-center gap-1.5">
                        <FileCheck2 className="w-4 h-4" />
                        <span>Assessment Standards</span>
                      </h4>
                      <p className="text-xs text-[#4a4a46] leading-relaxed">
                        Case-based exercises, hazard identification drills, and an objective end-of-module evaluation to verify applied competency.
                      </p>
                    </div>
                  </div>

                  <div className="p-6 bg-[#F4F1EA] space-y-2">
                    <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#161616]">
                      <Award className="w-4 h-4 text-[#2E7D32]" />
                      <span>Certification Transparency</span>
                    </div>
                    <p className="text-xs text-[#161616] leading-relaxed">
                      {course.certificate_details ||
                        "A verifiable Certificate of Completion is awarded by Haridra Food Safety Assurance Pvt. Ltd. upon meeting evaluation criteria."}
                    </p>
                    <p className="text-xs text-[#4a4a46] pt-2 border-t border-[#E6E2D8]">
                      {course.is_eosh_accredited ? (
                        <>
                          <strong className="text-[#2E7D32]">EOSH UK Accredited:</strong>{" "}
                          Issued under official European Organization for Safety and Health (UK) accredited scope.
                        </>
                      ) : (
                        <>
                          <strong className="text-[#161616]">Haridra Technical Award:</strong>{" "}
                          Conferred under Haridra Institutional Standards for Food Safety & Hygiene Assurance.
                        </>
                      )}
                    </p>
                  </div>
                </div>

                {/* Related Modules */}
                {relatedCourses.length > 0 && (
                  <div className="space-y-4 pt-4">
                    <h3 className="text-xl font-heading font-medium text-[#161616]">
                      Related Training Modules
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {relatedCourses.map((rel) => (
                        <Link
                          key={rel.id}
                          href={`/training-programs/${rel.slug}`}
                          className="group p-5 bg-[#ffffff] border border-[#E6E2D8] hover:border-[#004B87] transition-colors flex flex-col justify-between space-y-3"
                        >
                          <div className="space-y-1.5">
                            <span className="text-[10px] font-mono uppercase tracking-wider font-semibold text-[#004B87]">
                              {rel.category_name || (rel.program_type === "student_subject" ? "Academic Module" : "Professional Award")}
                            </span>
                            <h5 className="text-xs font-semibold text-[#161616] group-hover:text-[#004B87] line-clamp-2 leading-snug">
                              {rel.title}
                            </h5>
                          </div>
                          <div className="flex items-center gap-1 text-[11px] font-semibold text-[#2E7D32]">
                            <span>View Syllabus</span>
                            <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column (Span 5): Direct Enquiry Form */}
              <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
                <div className="bg-[#ffffff] border border-[#E6E2D8] border-t-4 border-t-[#004B87] p-6 sm:p-8 space-y-6">
                  <div className="space-y-2 pb-4 border-b border-[#E6E2D8]">
                    <span className="text-xs font-mono font-semibold uppercase tracking-widest text-[#004B87] block">
                      Program Registration
                    </span>
                    <h3 className="text-2xl font-heading font-normal text-[#161616]">
                      Enquire About This Program
                    </h3>
                    <p className="text-xs text-[#4a4a46] leading-relaxed">
                      Receive the complete module breakdown, upcoming batch schedule, and corporate or student concessions.
                    </p>
                  </div>

                  <EnquiryForm
                    defaultType={
                      isStudentSubject ? "student_training" : "professional_training"
                    }
                    defaultSubject={`Enquiry for ${course.title}`}
                    defaultCourseName={course.title}
                    sourceContext={`/training-programs/${course.slug}`}
                  />
                </div>

                <div className="p-6 bg-[#004B87] text-white space-y-2">
                  <h4 className="text-sm font-semibold text-white">
                    Student & Institutional Concessions
                  </h4>
                  <p className="text-xs text-white/85 leading-relaxed">
                    Group registrations for university departments and corporate factory batches receive institutional pricing. Mention your cohort size in your enquiry.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
