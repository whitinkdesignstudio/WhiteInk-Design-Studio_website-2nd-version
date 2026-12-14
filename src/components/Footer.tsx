import React from "react";
import Link from "next/link";
import Image from "@/components/Image";
import { SITE_META } from "@/data/home";

export default function Footer() {
  return (
    <footer className="bg-[#080808] text-[#9ca3af] pt-14 pb-10 border-t border-white/10">
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/white-ink-logo.webp"
                alt="White Ink Design Studio"
                width={150}
                height={60}
                className="h-12 w-auto object-contain brightness-110"
              />
            </Link>
            <p className="text-sm leading-relaxed text-white/65 max-w-sm">
              Branding, digital marketing, packaging, websites, apps, production, and events under one roof. Studios in Ahmedabad &amp; London.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#c29438]">
              Studio
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Insights
                </Link>
              </li>
              <li>
                <Link href="/wink-ai" className="hover:text-white transition-colors">
                  wink&apos;AI
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Services */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#c29438]">
              Key Services
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services/logo-design"
                  className="hover:text-white transition-colors"
                >
                  Logo &amp; Brand Identity
                </Link>
              </li>
              <li>
                <Link
                  href="/services/performance-marketing"
                  className="hover:text-white transition-colors"
                >
                  Performance Marketing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/packaging-design"
                  className="hover:text-white transition-colors"
                >
                  Package Designing
                </Link>
              </li>
              <li>
                <Link
                  href="/services/website-design"
                  className="hover:text-white transition-colors"
                >
                  Website Design
                </Link>
              </li>
              <li>
                <Link
                  href="/free-audit"
                  className="hover:text-white transition-colors"
                >
                  Free Brand Audit
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-bold uppercase tracking-widest text-[#c29438]">
              Contact
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href={`mailto:${SITE_META.email}`}
                  className="hover:text-white transition-colors"
                >
                  {SITE_META.email}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_META.indiaPhone}`}
                  className="hover:text-white transition-colors"
                >
                  IN: {SITE_META.indiaPhone}
                </a>
              </li>
              <li>
                <a
                  href={`tel:${SITE_META.ukPhone}`}
                  className="hover:text-white transition-colors"
                >
                  UK: {SITE_META.ukPhone}
                </a>
              </li>
              <li className="text-xs text-white/50 pt-1">
                Mithakhali, Ahmedabad 380009 • London, UK
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} White Ink Design Studio. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/refund-policy" className="hover:text-white transition-colors">
              Refund Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
