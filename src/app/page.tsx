import React from "react";
import IntroPreloader from "@/components/IntroPreloader";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ClientLogosSection from "@/components/ClientLogosSection";
import ServicesHubSection from "@/components/ServicesHubSection";
import NumbersSection from "@/components/NumbersSection";
import FeaturedWorkSection from "@/components/FeaturedWorkSection";
import ProcessSection from "@/components/ProcessSection";
import IndustriesSection from "@/components/IndustriesSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import InstagramSection from "@/components/InstagramSection";
import OfficesSection from "@/components/OfficesSection";
import FaqSection from "@/components/FaqSection";
import FinalCtaFormSection from "@/components/FinalCtaFormSection";
import Footer from "@/components/Footer";
import { HOME_FAQS, SITE_META } from "@/data/home";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        name: "White Ink Design Studio",
        url: SITE_META.url,
        email: SITE_META.email,
        telephone: SITE_META.indiaPhone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Mithakhali",
          addressLocality: "Ahmedabad",
          postalCode: "380009",
          addressCountry: "IN",
        },
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: SITE_META.googleRating,
          reviewCount: SITE_META.reviewCount,
        },
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <IntroPreloader />
      <Navbar />
      <main>
        <HeroSection />
        <ClientLogosSection />
        <ServicesHubSection />
        <NumbersSection />
        <FeaturedWorkSection />
        <ProcessSection />
        <IndustriesSection />
        <TestimonialsSection />
        <InstagramSection />
        <OfficesSection />
        <FaqSection />
        <FinalCtaFormSection />
      </main>
      <Footer />
    </>
  );
}
