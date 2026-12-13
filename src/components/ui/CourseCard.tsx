import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Award, Layers } from "lucide-react";
import { CourseItem } from "@/lib/api";

interface CourseCardProps {
  course: CourseItem;
}

export default function CourseCard({ course }: CourseCardProps) {
  const isStudentSubject = course.program_type === "student_subject";

  return (
    <div className="group flex flex-col justify-between bg-[#ffffff] overflow-hidden border border-[#E6E2D8] hover:border-[#004B87] transition-colors duration-200">
      <div>
        {/* Optional Course Image Banner */}
        {course.image_url ? (
          <div className="relative w-full h-44 overflow-hidden bg-[#002B4E]">
            <Image
              src={course.image_url}
              alt={course.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-500"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
            <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-white text-[11px] font-mono">
              <span className="bg-[#004B87] border border-white/20 px-2.5 py-0.5 text-white font-bold">
                {course.code}
              </span>
              <span className="text-white font-medium font-sans">
                {isStudentSubject ? "Academic Module" : "Professional Award"}
              </span>
            </div>
          </div>
        ) : null}

        <div className="p-6">
          {/* Top Badges (if no image) */}
          {!course.image_url && (
            <div className="flex items-center justify-between gap-2 mb-3">
              <span className="text-[11px] font-mono font-bold px-2.5 py-1 bg-[#FDFCF8] text-[#004B87] border border-[#E6E2D8]">
                {course.code}
              </span>
              {course.is_eosh_accredited ? (
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold px-2.5 py-1 bg-[#2E7D32] text-white">
                  <Award className="w-3.5 h-3.5" />
                  <span>EOSH UK Scope</span>
                </span>
              ) : (
                <span className="text-[11px] font-semibold px-2.5 py-1 bg-[#FDFCF8] text-[#161616] border border-[#E6E2D8]">
                  {course.category_name || (isStudentSubject ? "Academic Specialization" : "Professional Award")}
                </span>
              )}
            </div>
          )}

          {/* Title */}
          <h3 className="text-lg font-heading font-semibold text-[#161616] group-hover:text-[#004B87] transition-colors mb-2 leading-snug">
            {course.title}
          </h3>

          {/* Short description */}
          <p className="text-xs text-[#4A4A46] leading-relaxed mb-4 line-clamp-3">
            {course.short_description}
          </p>

          {/* Target Audience / Scope Box */}
          {course.target_audience && course.target_audience.length > 0 && (
            <div className="p-3 bg-[#FDFCF8] border border-[#E6E2D8] text-xs">
              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#2E7D32] block mb-0.5">
                Target Audience
              </span>
              <p className="text-[#4A4A46] text-[11px] line-clamp-1 font-medium">
                {course.target_audience.slice(0, 2).join(", ")}
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer & CTA */}
      <div className="px-6 pb-6 pt-3 border-t border-[#E6E2D8] flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-[11px] text-[#4A4A46] font-medium">
          <Layers className="w-3.5 h-3.5 text-[#2E7D32] shrink-0" />
          <span>Industry Syllabus</span>
        </div>

        <Link
          href={`/training-programs/${course.slug}`}
          className="inline-flex items-center gap-1.5 bg-[#004B87] hover:bg-[#2E7D32] text-white text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-colors"
        >
          <span>View Syllabus</span>
          <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
