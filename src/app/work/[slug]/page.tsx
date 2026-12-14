import type { Metadata } from "next";
import { notFound } from "next/navigation";
import React from "react";
import Navbar from "@/components/Navbar";
import CaseStudyContent from "@/components/CaseStudyContent";
import Footer from "@/components/Footer";
import { CASE_STUDIES } from "@/data/work";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = CASE_STUDIES.find((c) => c.slug === slug);
  if (!project) {
    return { title: "Case Study | White Ink Design Studio" };
  }
  return {
    title: `${project.client}: ${project.resultHeadline} | White Ink Case Study`,
    description: `How White Ink helped ${project.client} achieve ${project.resultHeadline} with ${project.services.join(", ")}.`,
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = CASE_STUDIES.find((c) => c.slug === slug);

  if (!project) {
    notFound();
  }

  const related = CASE_STUDIES.filter((c) => c.slug !== project.slug)
    .sort((a, b) =>
      a.industrySlug === project.industrySlug
        ? -1
        : b.industrySlug === project.industrySlug
          ? 1
          : 0
    )
    .slice(0, 2);

  return (
    <>
      <Navbar />
      <main>
        <CaseStudyContent project={project} related={related} />
      </main>
      <Footer />
    </>
  );
}
