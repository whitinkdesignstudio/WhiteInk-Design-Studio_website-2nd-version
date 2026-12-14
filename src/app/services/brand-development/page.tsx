import type { Metadata } from "next";
import React from "react";
import Navbar from "@/components/Navbar";
import BrandDevelopmentContent from "@/components/BrandDevelopmentContent";
import Footer from "@/components/Footer";
import { BRAND_FAQS } from "@/data/brandDevelopment";

export const metadata: Metadata = {
  title: "Brand Development Services in India | White Ink, Ahmedabad",
  description:
    "Strategy, identity and launch for new brands and brands ready to grow up. One team from the first workshop to the launch kit.",
  openGraph: {
    title: "Brand Development Services in India | White Ink, Ahmedabad",
    description:
      "Strategy, identity and launch for new brands and brands ready to grow up. One team from the first workshop to the launch kit.",
    type: "website",
  },
};

export default function BrandDevelopmentPage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BRAND_FAQS.map((faq) => ({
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
        <BrandDevelopmentContent />
      </main>
      <Footer />
    </>
  );
}
