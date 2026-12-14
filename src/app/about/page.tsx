import type { Metadata } from "next";
import React from "react";
import Navbar from "@/components/Navbar";
import AboutContent from "@/components/AboutContent";
import Footer from "@/components/Footer";
import { ABOUT_META, TEAM_MEMBERS } from "@/data/about";
import { SITE_META } from "@/data/home";

export const metadata: Metadata = {
  title: ABOUT_META.title,
  description: ABOUT_META.description,
  openGraph: {
    title: ABOUT_META.title,
    description: ABOUT_META.description,
    type: "website",
  },
};

export default function AboutPage() {
  const personSchemas = {
    "@context": "https://schema.org",
    "@graph": TEAM_MEMBERS.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      worksFor: {
        "@type": "Organization",
        name: "White Ink Design Studio",
        url: SITE_META.url,
      },
      sameAs: member.linkedin,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchemas) }}
      />
      <Navbar />
      <main>
        <AboutContent />
      </main>
      <Footer />
    </>
  );
}
