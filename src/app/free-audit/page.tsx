import type { Metadata } from "next";
import React from "react";
import Navbar from "@/components/Navbar";
import FreeAuditContent from "@/components/FreeAuditContent";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Free Brand & Marketing Audit | White Ink",
  description:
    "Get a free review of your website, social media, Google reviews and ads. Report in 48 hours, no obligation.",
  openGraph: {
    title: "Free Brand & Marketing Audit | White Ink",
    description:
      "Get a free review of your website, social media, Google reviews and ads. Report in 48 hours, no obligation.",
    type: "website",
  },
};

export default function FreeAuditPage() {
  return (
    <>
      <Navbar />
      <main>
        <FreeAuditContent />
      </main>
      <Footer />
    </>
  );
}
