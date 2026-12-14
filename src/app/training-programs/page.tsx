import React, { Suspense } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import TrainingHubView from "@/components/training/TrainingHubView";
import { api } from "@/lib/api";

export const metadata: Metadata = {
  title: "Food Safety Trainings | Haridra Food Safety Assurance",
  description:
    "Explore Industrial Training, Food Safety Training, and Product Development Training in online and offline modes, including internship-integrated programs.",
};

export const revalidate = 60;

export default async function TrainingProgramsPage() {
  const [categories, professionalAwards, allCourses] = await Promise.all([
    api.getAcademicCategories(),
    api.getProfessionalAwards(),
    api.getCourses()
  ]);

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<div className="min-h-screen bg-[#FDFCF8]" />}>
          <TrainingHubView
            categories={categories}
            professionalAwards={professionalAwards}
            allCourses={allCourses}
          />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
