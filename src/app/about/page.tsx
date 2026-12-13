import React from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CTASection from "@/components/ui/CTASection";
import AboutClientView from "@/components/about/AboutClientView";
import { api } from "@/lib/api";

export const metadata: Metadata = {
  title: "About Us | Institutional Profile & Quality Mission | Haridra",
  description:
    "Learn about Haridra Food Safety Assurance Pvt. Ltd., our corporate vision, mission, ISO 9001:2015 & EOSH UK accreditations, technical scope, leadership, and ethical principles."
};

export const revalidate = 60;

export default async function AboutPage() {
  const team = await api.getTeam();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <AboutClientView team={team} />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
