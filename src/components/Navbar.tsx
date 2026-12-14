"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "@/components/Image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ChevronDown,
  Globe,
  Home,
  Menu,
  X,
} from "lucide-react";
import { SERVICE_GROUPS } from "@/data/home";

const NAV_ITEMS = [
  { label: "Home", href: "/", hasHomeIcon: true },
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-3.5 sm:top-4 left-0 right-0 z-50 px-4 sm:px-6 pointer-events-none"
    >
      {/* Desktop Floating Pill Bar (Matches Reference Image) */}
      <div className="hidden lg:flex items-center justify-center gap-1.5 max-w-[1160px] mx-auto pointer-events-auto">
        {/* 1. Circular Brand Logo Pill (Light Theme + Original Logo) */}
        <Link
          href="/"
          aria-label="White Ink Design Studio Home"
          className="w-12 h-12 rounded-full bg-white/95 backdrop-blur-md border border-[#e6dfd3] flex items-center justify-center shrink-0 shadow-[0_10px_28px_-12px_rgba(36,24,15,0.14)] hover:scale-105 hover:border-[#c29438] transition-all"
        >
          <Image
            src="/assets/white-ink-logo.webp"
            alt="White Ink"
            width={34}
            height={34}
            className="w-7 h-7 object-contain"
            priority
          />
        </Link>

        {/* 2. Main Navigation Pill Capsule */}
        <nav className="relative flex items-center gap-1 px-1.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md border border-[#e6dfd3] shadow-[0_12px_32px_-12px_rgba(36,24,15,0.12)]">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);

            if (item.hasDropdown) {
              return (
                <div
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={item.href}
                    className={`relative z-10 px-4 py-2 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-1 transition-colors ${
                      active
                        ? "bg-[#fbf5e6] text-[#181410] border border-[#d8c18e] font-bold shadow-xs"
                        : "text-[#5e5245] hover:text-[#181410]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180 text-[#c29438]" : ""
                      }`}
                    />
                  </Link>

                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[760px] z-50"
                      >
                        <div className="rounded-3xl bg-[#fbfaf6] border border-[#e6dfd3] shadow-[0_24px_60px_-18px_rgba(36,24,15,0.25)] p-6 grid grid-cols-3 gap-5">
                          {SERVICE_GROUPS.map((group) => (
                            <div key={group.id} className="space-y-2">
                              <p className="text-xs font-bold uppercase tracking-wider text-[#c29438]">
                                {group.title}
                              </p>
                              <ul className="space-y-1.5">
                                {group.services.map((svc) => (
                                  <li key={svc.href}>
                                    <Link
                                      href={svc.href}
                                      onClick={() => setServicesOpen(false)}
                                      className="text-[13px] font-medium text-[#181410] hover:text-[#c29438] transition-colors block py-0.5"
                                    >
                                      {svc.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-4 py-2 rounded-full text-[13.5px] font-semibold inline-flex items-center gap-1.5 transition-colors ${
                  active
                    ? "bg-[#fbf5e6] text-[#181410] border border-[#d8c18e] font-bold shadow-xs"
                    : "text-[#5e5245] hover:text-[#181410]"
                }`}
              >
                {item.hasHomeIcon && <Home className="w-3.5 h-3.5" />}
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 3. Secondary Pill: Free Audit */}
        <Link
          href="/free-audit"
          className={`px-4 py-3 rounded-full border text-[13px] font-bold inline-flex items-center gap-1.5 shadow-[0_10px_28px_-12px_rgba(36,24,15,0.12)] transition-colors backdrop-blur-md ${
            isActive("/free-audit")
              ? "bg-[#fbf5e6] text-[#181410] border-[#d8c18e]"
              : "bg-white/95 border-[#e6dfd3] text-[#181410] hover:border-[#c29438]"
          }`}
        >
          <Globe className="w-3.5 h-3.5 text-[#c29438]" />
          Free Audit
        </Link>

        {/* 4. Right CTA Pill + Connected Circular Arrow */}
        <Link
          href="/contact"
          className="group flex items-center gap-1 p-1 rounded-full bg-white/95 backdrop-blur-md border border-[#e6dfd3] shadow-[0_12px_32px_-12px_rgba(36,24,15,0.14)]"
        >
          <span className="px-4 py-2 rounded-full bg-[#c29438] group-hover:bg-[#ad8027] text-[#181410] text-[13px] font-extrabold tracking-wide transition-colors">
            LET&apos;S INK IT!
          </span>
          <span className="w-9 h-9 rounded-full bg-[#c29438] group-hover:bg-[#ad8027] text-[#181410] flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
            <ArrowRight className="w-4 h-4" />
          </span>
        </Link>
      </div>

      {/* Mobile Floating Pill Header */}
      <div className="lg:hidden flex items-center justify-between gap-2 px-3 py-2 rounded-full bg-white/95 backdrop-blur-md border border-[#e6dfd3] shadow-[0_12px_32px_-12px_rgba(36,24,15,0.14)] pointer-events-auto">
        <Link href="/" className="flex items-center gap-2 pl-1">
          <Image
            src="/assets/white-ink-logo.webp"
            alt="White Ink"
            width={32}
            height={32}
            className="w-7 h-7 object-contain"
            priority
          />
          <span className="text-xs font-extrabold tracking-wide text-[#181410]">
            WHITE INK
          </span>
        </Link>

        <div className="flex items-center gap-1.5">
          <Link
            href="/contact"
            className="px-3.5 py-2 rounded-full bg-[#c29438] text-[#181410] text-xs font-extrabold"
          >
            LET&apos;S INK IT!
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="w-9 h-9 rounded-full bg-[#fbfaf6] border border-[#e6dfd3] text-[#181410] flex items-center justify-center"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden mt-2 max-h-[78svh] overflow-y-auto rounded-3xl bg-white/95 backdrop-blur-md border border-[#e6dfd3] p-5 space-y-2 text-[#181410] shadow-2xl pointer-events-auto"
          >
            {[
              { label: "Home", href: "/" },
              { label: "Work", href: "/work" },
              { label: "Services", href: "/services", hasSubmenu: true },
              { label: "About", href: "/about" },
              { label: "Free Audit", href: "/free-audit" },
              { label: "Contact", href: "/contact" },
            ].map((item) => {
              if (item.hasSubmenu) {
                return (
                  <div key={item.href} className="space-y-1.5">
                    <div
                      className={`flex items-center justify-between rounded-full ${
                        isActive(item.href)
                          ? "bg-[#fbf5e6] text-[#181410] border border-[#d8c18e]"
                          : "text-[#5e5245] hover:bg-[#fbfaf6] hover:text-[#181410]"
                      }`}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="flex-1 px-4 py-2.5 text-sm font-bold"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileServicesOpen((v) => !v)}
                        aria-label="Toggle Services Submenu"
                        className="px-4 py-2.5 text-[#181410] cursor-pointer"
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-200 ${
                            mobileServicesOpen ? "rotate-180 text-[#c29438]" : ""
                          }`}
                        />
                      </button>
                    </div>

                    <AnimatePresence initial={false}>
                      {mobileServicesOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden pl-3 pr-1 space-y-3 pt-1 pb-2"
                        >
                          {SERVICE_GROUPS.map((group) => (
                            <div
                              key={`mob-${group.id}`}
                              className="rounded-2xl bg-[#fbfaf6] border border-[#e6dfd3] p-3 space-y-1.5"
                            >
                              <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#c29438]">
                                {group.title}
                              </p>
                              <ul className="space-y-1">
                                {group.services.map((svc) => (
                                  <li key={`mob-${svc.href}`}>
                                    <Link
                                      href={svc.href}
                                      onClick={() => {
                                        setMobileServicesOpen(false);
                                        setMobileOpen(false);
                                      }}
                                      className={`block py-1 text-[13px] font-semibold transition-colors ${
                                        isActive(svc.href)
                                          ? "text-[#c29438] font-bold"
                                          : "text-[#181410] hover:text-[#c29438]"
                                      }`}
                                    >
                                      {svc.name}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block px-4 py-2.5 rounded-full text-sm font-bold ${
                    isActive(item.href)
                      ? "bg-[#fbf5e6] text-[#181410] border border-[#d8c18e]"
                      : "text-[#5e5245] hover:bg-[#fbfaf6] hover:text-[#181410]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
