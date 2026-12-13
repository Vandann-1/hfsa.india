import React from "react";
import Link from "next/link";
import {
  ShieldCheck,
  ClipboardCheck,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Users,
  ArrowRight,
} from "lucide-react";
import { ServiceItem } from "@/lib/api";

const iconMap: Record<string, React.ElementType> = {
  ShieldCheck,
  ClipboardCheck,
  CheckCircle2,
  Cpu,
  GraduationCap,
  Users,
};

interface ServiceCardProps {
  service: ServiceItem;
  featured?: boolean;
}

export default function ServiceCard({ service, featured = false }: ServiceCardProps) {
  const Icon = iconMap[service.icon_name] || ShieldCheck;

  return (
    <div
      className={`group relative flex flex-col justify-between bg-[#ffffff] p-7 border transition-colors duration-200 ${
        featured
          ? "border-[#004B87]"
          : "border-[#E6E2D8] hover:border-[#004B87]"
      }`}
    >
      <div>
        {/* Top Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="w-12 h-12 p-3 bg-[#E8F5E9] text-[#2E7D32] group-hover:bg-[#004B87] group-hover:text-white transition-colors duration-200 flex items-center justify-center">
            <Icon className="w-6 h-6" />
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#004B87] px-2.5 py-1 bg-[#FDFCF8] border border-[#E6E2D8]">
            Service 0{service.order}
          </span>
        </div>

        {/* Title & Tagline */}
        <h3 className="text-2xl font-heading font-semibold text-[#161616] group-hover:text-[#004B87] transition-colors mb-2 leading-snug">
          {service.title}
        </h3>
        <p className="text-xs font-bold uppercase tracking-wider text-[#2E7D32] mb-4 line-clamp-1">
          {service.tagline}
        </p>

        {/* Description */}
        <p className="text-sm text-[#4A4A46] leading-relaxed mb-6">
          {service.short_description}
        </p>

        {/* Scope highlights */}
        <div className="space-y-2 mb-6 pt-4 border-t border-[#E6E2D8]">
          <div className="text-[11px] font-bold text-[#004B87] uppercase tracking-[0.14em]">
            Key Scope Areas
          </div>
          {service.scope_of_services.slice(0, 3).map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-[#4A4A46]">
              <span className="w-1.5 h-1.5 bg-[#2E7D32] mt-1.5 shrink-0" />
              <span className="line-clamp-1 font-medium">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action CTA */}
      <div className="pt-2">
        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center justify-between w-full px-4 py-3 bg-[#004B87] hover:bg-[#2E7D32] text-white text-xs font-bold uppercase tracking-wider transition-colors duration-200"
        >
          <span>Explore Methodology &amp; Scope</span>
          <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
