import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CourseItem } from "@/lib/api";

interface CourseCardProps {
  course: CourseItem;
}

export default function CourseCard({ course }: CourseCardProps) {
  const imageSrc = course.image_url || "/images/food-safety-training-lab.jpg";

  return (
    <article className="group flex flex-col justify-between bg-[#ffffff] rounded-xl overflow-hidden border border-[#E6E2D8] shadow-sm hover:shadow-md hover:border-[#004B87]/50 transition-all duration-300">
      {/* Top Clean Course Image */}
      <Link
        href={`/training-programs/${course.slug}`}
        className="relative w-full h-52 overflow-hidden bg-[#F4F1EA] block shrink-0"
      >
        <Image
          src={imageSrc}
          alt={course.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        {course.is_eosh_accredited && (
          <span className="absolute top-3 right-3 bg-[#004B87] text-white text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded shadow-sm">
            EOSH UK
          </span>
        )}
      </Link>

      {/* Clean White Card Body: Title + Description + Explore Now */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
        <div className="space-y-2.5">
          <h3 className="text-lg font-heading font-bold text-[#161616] group-hover:text-[#004B87] transition-colors leading-snug">
            <Link href={`/training-programs/${course.slug}`}>{course.title}</Link>
          </h3>

          <p className="text-sm text-[#4A4A46] leading-relaxed line-clamp-3">
            {course.short_description}
          </p>
        </div>

        <div>
          <Link
            href={`/training-programs/${course.slug}`}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md border border-[#CBD5E1] text-xs font-semibold text-[#161616] hover:bg-[#004B87] hover:text-white hover:border-[#004B87] transition-colors"
          >
            Explore Now
          </Link>
        </div>
      </div>
    </article>
  );
}
