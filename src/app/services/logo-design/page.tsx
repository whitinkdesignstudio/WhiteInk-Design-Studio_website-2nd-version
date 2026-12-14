import type { Metadata } from "next";
import React from "react";
import Navbar from "@/components/Navbar";
import LogoDesignContent from "@/components/LogoDesignContent";
import Footer from "@/components/Footer";
import { LOGO_FAQS } from "@/data/logoDesign";

export const metadata: Metadata = {
  title: "Logo & Brand Identity in India | White Ink",
  description:
    "From finding the name to a full brand book. Choose how we create it: astrology-guided, redesigned from a reference, or built from your own idea.",
  openGraph: {
    title: "Logo & Brand Identity in India | White Ink",
    description:
      "From finding the name to a full brand book. Choose how we create it: astrology-guided, redesigned from a reference, or built from your own idea.",
    type: "website",
  },
};

export default function LogoDesignPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: LOGO_FAQS.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <Navbar />
      <main>
        <LogoDesignContent />
      </main>
      <Footer />
    </>
  );
}
