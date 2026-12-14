import type { Metadata } from "next";
import React, { Suspense } from "react";
import Navbar from "@/components/Navbar";
import WorkPortfolioClient from "@/components/WorkPortfolioClient";
import Footer from "@/components/Footer";
import { WORK_META } from "@/data/work";

export const metadata: Metadata = {
  title: WORK_META.title,
  description: WORK_META.description,
  openGraph: {
    title: WORK_META.title,
    description: WORK_META.description,
    type: "website",
  },
};

export default function WorkPage() {
  return (
    <>
      <Navbar />
      <main>
        <Suspense
          fallback={
            <div className="min-h-screen bg-[#fbfaf6] pt-36 px-9 text-center text-[#5e5245]">
              Loading portfolio...
            </div>
          }
        >
          <WorkPortfolioClient />
        </Suspense>
      </main>
      <Footer />
    </>
  );
}
