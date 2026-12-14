import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/ui/CTASection";
import GalleryClient from "@/components/gallery/GalleryClient";

export const metadata: Metadata = {
  title: "Gallery | Food Safety Trainings, Audits & Consultancy | Haridra",
  description:
    "Explore real moments from Haridra Food Safety Assurance training cohorts, FSSAI FoSTaC workshops, certificate distributions, audits, and industry outreach.",
};

export const revalidate = 60;

export default function GalleryPage() {
  return (
    <>
      <Navbar />

      <main className="flex-1 bg-[#FDFCF8]">
        {/* Clean Centered Editorial Header (Matches Responsive Showcase Style) */}
        <section className="w-full bg-[#FDFCF8] pt-12 sm:pt-16 pb-6 sm:pb-8">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-heading font-semibold tracking-[-0.025em] text-[#161616] leading-[1.15]">
              Gallery - Food Safety Trainings, Audits &amp; Consultancy in Action
            </h1>
            <p className="text-sm sm:text-base text-[#4A4A46] leading-relaxed max-w-2xl mx-auto">
              Explore real moments from our Haridra International Safety Training Center cohorts, FSSAI FoSTaC workshops, practical quality assessments, certificate distributions, and industry compliance outreach.
            </p>
          </div>
        </section>

        {/* Responsive Photo Masonry Grid & Lightbox */}
        <GalleryClient />

        <CTASection />
      </main>

      <Footer />
    </>
  );
}
