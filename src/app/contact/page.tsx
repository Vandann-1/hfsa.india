import React from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/ui/CTASection";
import EnquiryForm from "@/components/forms/EnquiryForm";
import type { EnquiryInput } from "@/lib/api";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  ChevronRight,
  MessageSquare,
  ExternalLink,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | Haridra Food Safety Assurance",
  description:
    "Connect with Haridra Food Safety Assurance Pvt. Ltd. at our Registered Head Office or reach us via hfsaindia@gmail.com, work@hfsaindia.com, and +91 9404963449 / +91 7709573367.",
};

interface ContactPageProps {
  searchParams: {
    type?: string;
    course?: string;
  };
}

const ALLOWED_ENQUIRY_TYPES: ReadonlyArray<EnquiryInput["enquiry_type"]> = [
  "consultancy",
  "audit",
  "quality_assurance",
  "technical_consultancy",
  "training",
  "student_training",
  "professional_training",
  "collaboration",
  "general",
];

export default function ContactPage({ searchParams }: ContactPageProps) {
  const rawType = searchParams?.type;
  const enquiryType: EnquiryInput["enquiry_type"] =
    rawType && ALLOWED_ENQUIRY_TYPES.includes(rawType as EnquiryInput["enquiry_type"])
      ? (rawType as EnquiryInput["enquiry_type"])
      : "consultancy";
  const courseName = searchParams?.course || "";

  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#FDFCF8] text-[#161616]">
        {/* =====================================================================
            HERO BANNER — CONTACT US
           ===================================================================== */}
        <section className="relative bg-[#002B4E] text-white border-b border-[#E6E2D8] overflow-hidden">
          <Image
            src="/images/food-safety-consultant.jpg"
            alt="Haridra Food Safety Assurance Contact Banner"
            fill
            priority
            className="object-cover opacity-20"
            sizes="100vw"
          />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 text-center space-y-3">
            <span className="text-[11px] font-mono font-semibold uppercase tracking-[0.2em] text-[#81C784] block">
              Direct Advisory &amp; Training Desk
            </span>
            <h1 className="text-3xl sm:text-5xl font-heading font-normal text-white tracking-[-0.03em]">
              Contact Us
            </h1>
            <nav
              aria-label="Breadcrumb"
              className="flex items-center justify-center gap-2 text-xs text-white/80 font-mono"
            >
              <Link href="/" className="hover:text-white transition-colors">
                Home
              </Link>
              <ChevronRight className="w-3.5 h-3.5 text-[#81C784]" />
              <span className="text-white font-semibold">Contact Us</span>
            </nav>
          </div>
        </section>

        {/* =====================================================================
            3-CARD CENTERED CONTACT MATRIX (ONE REGISTERED OFFICE ONLY)
           ===================================================================== */}
        <section className="py-14 lg:py-16 bg-[#FDFCF8] border-b border-[#E6E2D8]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Registered Head Office (Single Office Only) */}
              <div className="bg-[#004B87] text-white border border-[#004B87] p-7 text-center flex flex-col items-center justify-center space-y-3.5 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white text-[#004B87] flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="text-base font-heading font-semibold text-white tracking-tight">
                  Registered Head Office
                </h2>
                <p className="text-xs sm:text-[13px] text-white/90 leading-relaxed">
                  Corporate Suite 402, Food &amp; Bio-Innovation Park, Bangalore, Karnataka - 560001, India
                </p>
              </div>

              {/* Card 2: Phone Numbers */}
              <div className="bg-[#004B87] text-white border border-[#004B87] p-7 text-center flex flex-col items-center justify-center space-y-3.5 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white text-[#004B87] flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <h2 className="text-base font-heading font-semibold text-white tracking-tight">
                  Phone Number
                </h2>
                <div className="space-y-1.5 text-sm font-medium">
                  <a
                    href="tel:+919404963449"
                    className="block text-white hover:text-[#81C784] transition-colors"
                  >
                    +91 9404963449
                  </a>
                  <a
                    href="tel:+917709573367"
                    className="block text-white hover:text-[#81C784] transition-colors"
                  >
                    +91 7709573367
                  </a>
                  <a
                    href="https://wa.me/919404963449"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 pt-1 text-[11px] font-mono uppercase tracking-wider text-[#81C784] hover:text-white transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>WhatsApp Desk</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Card 3: Mail Address */}
              <div className="bg-[#004B87] text-white border border-[#004B87] p-7 text-center flex flex-col items-center justify-center space-y-3.5 shadow-sm">
                <div className="w-12 h-12 rounded-full bg-white text-[#004B87] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <h2 className="text-base font-heading font-semibold text-white tracking-tight">
                  Mail Address
                </h2>
                <div className="space-y-1.5 text-sm font-medium">
                  <a
                    href="mailto:hfsaindia@gmail.com"
                    className="block text-white hover:text-[#81C784] transition-colors break-all"
                  >
                    hfsaindia@gmail.com
                  </a>
                  <a
                    href="mailto:work@hfsaindia.com"
                    className="block text-white hover:text-[#81C784] transition-colors break-all"
                  >
                    work@hfsaindia.com
                  </a>
                </div>
              </div>
            </div>

            {/* Operating Hours Strip */}
            <div className="bg-[#F4F1EA] border border-[#E6E2D8] px-5 py-3.5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#4a4a46]">
              <Clock className="w-4 h-4 text-[#2E7D32] shrink-0" />
              <span>
                <strong className="text-[#161616]">Operating Hours:</strong> Monday to Saturday, 09:30 AM – 06:30 PM IST
              </span>
            </div>
          </div>
        </section>

        {/* =====================================================================
            CENTERED CONTACT FORM SECTION
           ===================================================================== */}
        <section className="py-14 lg:py-20 bg-[#F4F1EA] border-b border-[#E6E2D8]">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
            <div className="text-center space-y-2">
              <span className="text-xs font-mono font-semibold uppercase tracking-[0.2em] text-[#2E7D32] block">
                — Contact Us —
              </span>
              <h2 className="text-3xl sm:text-4xl font-heading font-normal text-[#161616] tracking-[-0.025em]">
                Feel free to contact with us any time.
              </h2>
              <p className="text-xs sm:text-sm text-[#4a4a46] max-w-xl mx-auto">
                Share your requirements for food safety consultancy, audits, training programs, or internships and our team will respond promptly.
              </p>
            </div>

            <EnquiryForm
              hideHeader
              className="!rounded-none !shadow-none border-[#E6E2D8]"
              defaultType={enquiryType}
              defaultCourseName={courseName}
              defaultSubject={courseName ? `Course Enrollment: ${courseName}` : ""}
            />
          </div>
        </section>

        {/* Final CTA */}
        <CTASection />
      </main>

      <Footer />
    </>
  );
}
