import React from "react";
import Link from "next/link";
import { PhoneCall, Mail, MessageSquare, CheckCircle2, ArrowRight } from "lucide-react";

interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryBtnText?: string;
  primaryBtnLink?: string;
  secondaryBtnText?: string;
  secondaryBtnLink?: string;
}

export default function CTASection({
  title = "Building a safer, stronger food industry together",
  subtitle = "Whether you are a food manufacturing plant seeking HACCP or GMP compliance, a university department planning student skill certifications, or a commercial kitchen wanting independent hygiene audits — Haridra is your trusted technical partner.",
  primaryBtnText = "Request Technical Consultation",
  primaryBtnLink = "/contact",
  secondaryBtnText = "Contact Education Team",
  secondaryBtnLink = "/contact?type=training",
}: CTASectionProps) {
  return (
    <section className="w-full border-t border-[#E6E2D8]">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* Left Panel: Warm Cream (#FDFCF8) with Ink Black Typography */}
        <div className="bg-[#FDFCF8] text-[#161616] px-6 sm:px-12 lg:px-16 py-16 sm:py-20 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
          <div className="max-w-xl space-y-5">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#2E7D32]">
              Institutional Food Safety &amp; Quality Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-normal tracking-[-0.035em] text-[#161616] leading-[1.06]">
              {title}
            </h2>
          </div>

          <div className="pt-8 mt-8 border-t border-[#161616]/15 flex flex-wrap gap-x-6 gap-y-2.5 text-xs font-semibold text-[#161616]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
              <span>Science-Driven Methodologies</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#004B87] shrink-0" />
              <span>EOSH-Accredited Initiatives</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[#2E7D32] shrink-0" />
              <span>Strict Client Confidentiality</span>
            </div>
          </div>
        </div>

        {/* Right Panel: Corporate Blue (#004B87) with Crisp White Typography & Green/Cream Buttons */}
        <div className="bg-[#004B87] text-white px-6 sm:px-12 lg:px-16 py-16 sm:py-20 flex flex-col justify-between space-y-8">
          <div className="max-w-xl space-y-4">
            <span className="inline-block text-[11px] font-bold uppercase tracking-[0.18em] text-[#81C784]">
              Partner With Haridra
            </span>
            <p className="text-base sm:text-lg text-white font-normal leading-relaxed">
              {subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-2">
            <Link
              href={primaryBtnLink}
              className="inline-flex items-center justify-center gap-2.5 bg-[#2E7D32] hover:bg-[#388E3C] text-white font-bold px-6 py-3.5 transition-colors text-xs uppercase tracking-wider"
            >
              <PhoneCall className="w-4 h-4" />
              <span>{primaryBtnText}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href={secondaryBtnLink}
              className="inline-flex items-center justify-center gap-2 border border-white text-white hover:bg-[#FDFCF8] hover:text-[#004B87] font-bold px-6 py-3.5 transition-colors text-xs uppercase tracking-wider"
            >
              <Mail className="w-4 h-4" />
              <span>{secondaryBtnText}</span>
            </Link>

            <a
              href="https://wa.me/919791082789"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-[#FDFCF8] hover:bg-white text-[#004B87] font-bold px-5 py-3.5 transition-colors text-xs uppercase tracking-wider"
            >
              <MessageSquare className="w-4 h-4 text-[#2E7D32]" />
              <span>WhatsApp Desk</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
