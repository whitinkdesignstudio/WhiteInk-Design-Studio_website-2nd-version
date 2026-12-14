import type { Metadata } from "next";
import React from "react";
import Navbar from "@/components/Navbar";
import ContactContent from "@/components/ContactContent";
import Footer from "@/components/Footer";
import { SITE_META } from "@/data/home";

export const metadata: Metadata = {
  title: "Contact White Ink | Ahmedabad & London",
  description:
    "Call, WhatsApp or email White Ink. Studios in Ahmedabad and London. We reply within 24 hours.",
  openGraph: {
    title: "Contact White Ink | Ahmedabad & London",
    description:
      "Call, WhatsApp or email White Ink. Studios in Ahmedabad and London. We reply within 24 hours.",
    type: "website",
  },
};

export default function ContactPage() {
  const localBusinessSchema = {
    "@context": "https://schema.org",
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
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <Navbar />
      <main>
        <ContactContent />
      </main>
      <Footer />
    </>
  );
}
