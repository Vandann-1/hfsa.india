import React from "react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { ShieldAlert, Home, ArrowLeft, PhoneCall, GraduationCap } from "lucide-react";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] flex items-center justify-center bg-surface-offwhite py-16 px-4">
        <div className="max-w-xl w-full text-center space-y-6 bg-white p-8 sm:p-12 rounded-3xl shadow-soft-xl border border-slate-200">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center border border-amber-200">
            <ShieldAlert className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-mono font-bold tracking-wider text-[#004B87] uppercase">
              Error 404 • Resource Not Found
            </span>
            <h1 className="text-3xl sm:text-4xl font-heading font-black text-slate-900">
              Page Not Found
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
              The page or resource you are looking for may have been moved, updated, or is temporarily unavailable.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href="/"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#004B87] hover:bg-[#00335e] text-white text-xs font-bold px-6 py-3 rounded-xl shadow-sm transition-colors"
            >
              <Home className="w-4 h-4" />
              <span>Return to Home</span>
            </Link>

            <Link
              href="/training-programs"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold px-6 py-3 rounded-xl transition-colors"
            >
              <GraduationCap className="w-4 h-4 text-[#4CAF50]" />
              <span>Browse Training Catalog</span>
            </Link>

            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-50 hover:bg-emerald-100 text-[#1b5e20] text-xs font-bold px-6 py-3 rounded-xl transition-colors border border-emerald-200"
            >
              <PhoneCall className="w-4 h-4 text-[#4CAF50]" />
              <span>Contact Support</span>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
