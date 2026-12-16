import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, PhoneCall, Mail } from "lucide-react";

const HEAD_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Training Programs", href: "/training-programs" },
  { label: "Resources", href: "/resources" },
  { label: "Industries", href: "/industries" },
  { label: "Collaborations", href: "/collaborations" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#161616] text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Clean Black Footer Row: Brand + Head Navigation Points Only */}
        <div className="py-14 lg:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start border-b border-neutral-800">
          {/* Left: Brand Lockup */}
          <div className="lg:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3.5 group">
              <div className="relative w-12 h-12 rounded-full overflow-hidden bg-[#FDFCF8] border border-neutral-700 flex items-center justify-center p-1 shrink-0">
                <Image
                  src="/images/haridra-full-logo.png"
                  alt="Haridra Food Safety Assurance Official Logo"
                  width={191}
                  height={193}
                  className="object-contain w-full h-full"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-heading font-semibold text-xl text-white tracking-tight leading-none">
                  HARIDRA
                </span>
                <span className="text-[10px] tracking-[0.16em] font-semibold uppercase text-neutral-400 mt-1">
                  Food Safety Assurance Pvt. Ltd.
                </span>
              </div>
            </Link>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              Independent food safety consultancy, hygiene audits, quality assurance, and industry-aligned education.
            </p>

            <div className="pt-1 space-y-2 text-xs font-semibold text-neutral-300">
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <a
                  href="tel:+919404963449"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <PhoneCall className="w-3.5 h-3.5 text-[#81C784]" />
                  <span>+91 9404963449</span>
                </a>
                <span className="text-neutral-600">/</span>
                <a
                  href="tel:+917709573367"
                  className="hover:text-white transition-colors"
                >
                  +91 7709573367
                </a>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <a
                  href="mailto:hfsaindia@gmail.com"
                  className="inline-flex items-center gap-2 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-[#81C784]" />
                  <span>hfsaindia@gmail.com</span>
                </a>
                <span className="text-neutral-600">/</span>
                <a
                  href="mailto:work@hfsaindia.com"
                  className="hover:text-white transition-colors"
                >
                  work@hfsaindia.com
                </a>
              </div>
            </div>
          </div>

          {/* Right: Clean Head Points Only (No Sub-Lists) */}
          <div className="lg:col-span-7">
            <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-neutral-500 mb-5">
              Navigation
            </div>
            <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-4">
              {HEAD_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group inline-flex items-center gap-1.5 text-sm font-medium text-neutral-200 hover:text-white transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-neutral-500 group-hover:text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Compliance Line */}
        <div className="py-6 flex flex-col gap-2.5 text-xs text-neutral-400">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <p className="text-neutral-300">
              © {currentYear} Haridra Food Safety Assurance Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-neutral-400">
              Designed &amp; Managed by{" "}
              <a
                href="https://www.v2labsglobal.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-white font-semibold hover:text-[#81C784] transition-colors underline decoration-neutral-600 underline-offset-4 hover:decoration-[#81C784]"
              >
                <span>V2 Labs Global</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </p>
          </div>
          <p className="text-[11px] text-neutral-500">
            Independent technical advisory &amp; skill training organization; EOSH UK accreditation applies strictly to designated scoped qualifications.
          </p>
        </div>
      </div>
    </footer>
  );
}
