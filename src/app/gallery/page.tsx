import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/ui/CTASection";
import GalleryClient from "@/components/gallery/GalleryClient";
import { Camera, Award, Users, GraduationCap } from "lucide-react";

export const metadata: Metadata = {
  title: "Photo Gallery | Training, FoSTaC Workshops & Certifications",
  description:
    "Explore verified photos from Haridra Food Safety Assurance training sessions, FSSAI FoSTaC workshops, certificate distributions, and academic collaborations.",
};

export const revalidate = 60;

export default function GalleryPage() {
  const highlights = [
    {
      icon: GraduationCap,
      value: "FoSTaC & EOSH",
      label: "Certified Training Cohorts",
    },
    {
      icon: Award,
      value: "Convocation",
      label: "Candidate Credential Awards",
    },
    {
      icon: Users,
      value: "University MoUs",
      label: "Campus & Industry Workshops",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="flex-1">
        {/* Clean Editorial Split Header */}
        <section className="w-full border-b border-[#E6E2D8]">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="lg:col-span-8 bg-[#FDFCF8] px-6 sm:px-10 lg:px-14 py-14 sm:py-16 border-b lg:border-b-0 lg:border-r border-[#E6E2D8]">
              <div className="max-w-3xl space-y-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#004B87]">
                  <Camera className="w-4 h-4 text-[#004B87]" />
                  <span>Haridra Visual Showcase &amp; Event Archive</span>
                </div>
                <h1 className="text-4xl sm:text-5xl font-heading font-normal tracking-[-0.035em] text-[#161616] leading-[1.06]">
                  Training, Audits &amp;{" "}
                  <span className="text-[#004B87]">Certification Gallery</span>
                </h1>
                <p className="text-sm sm:text-base text-[#4A4A46] font-medium leading-relaxed">
                  Highlights from our Haridra International Safety Training Center cohorts, FSSAI FoSTaC workshops, practical laboratory evaluations, certificate distribution ceremonies, and field outreach drives.
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 bg-[#FDFCF8] px-6 sm:px-10 py-10 flex items-center">
              <div className="grid grid-cols-3 lg:grid-cols-1 gap-3 w-full">
                {highlights.map((item) => (
                  <div
                    key={item.label}
                    className="p-4 bg-[#FDFCF8] border border-[#E6E2D8] flex items-center gap-3.5"
                  >
                    <item.icon className="w-5 h-5 text-[#004B87] shrink-0" />
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-[#161616]">
                        {item.value}
                      </div>
                      <div className="text-[11px] font-medium text-[#4A4A46] leading-tight mt-0.5">
                        {item.label}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Filterable Gallery & Lightbox */}
        <Suspense
          fallback={
            <div className="py-20 text-center text-sm font-semibold text-[#4A4A46]">
              Loading Haridra Photo Gallery...
            </div>
          }
        >
          <GalleryClient />
        </Suspense>

        <CTASection />
      </main>

      <Footer />
    </>
  );
}
