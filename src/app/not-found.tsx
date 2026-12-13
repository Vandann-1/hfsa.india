import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ShieldAlert, Home, PhoneCall, GraduationCap } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] flex items-center justify-center bg-[#FDFCF8] py-16 px-4">
        <div className="max-w-xl w-full text-center space-y-6 bg-[#ffffff] p-8 sm:p-12 border border-[#E6E2D8]">
          <div className="w-16 h-16 mx-auto bg-[#FDFCF8] text-[#004B87] flex items-center justify-center border border-[#E6E2D8]">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-wider text-[#004B87] uppercase">
              Error 404 • Resource Not Found
            </span>
            <h1 className="text-3xl sm:text-4xl font-heading font-normal tracking-[-0.03em] text-[#161616]">
              Page Not Found
            </h1>
            <p className="text-sm text-[#4A4A46] leading-relaxed max-w-md mx-auto">
              The page or resource you are looking for may have been moved, updated, or is temporarily unavailable.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#004B87] hover:bg-[#2E7D32] text-white text-xs font-bold uppercase tracking-wider px-6 py-3 transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Return to Home</span>
            </Link>

            <Link
              href="/training-programs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FDFCF8] hover:bg-[#2E7D32] text-[#161616] hover:text-[#fdfcf8] text-xs font-bold uppercase tracking-wider px-6 py-3 transition-colors"
            >
              <GraduationCap className="w-4 h-4 text-[#004B87]" />
              <span>Browse Training Catalog</span>
            </Link>

            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#FDFCF8] hover:bg-[#FDFCF8] text-[#161616] text-xs font-bold uppercase tracking-wider px-6 py-3 transition-colors border border-[#E6E2D8]"
            >
              <PhoneCall className="w-4 h-4 text-[#004B87]" />
              <span>Contact Support</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
