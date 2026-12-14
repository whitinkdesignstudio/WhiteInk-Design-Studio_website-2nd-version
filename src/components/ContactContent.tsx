"use client";

import React, { useState } from "react";
import Image from "@/components/Image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { ALL_SERVICE_OPTIONS, OFFICES, SITE_META } from "@/data/home";

const TIMELINE_OPTIONS = [
  "Immediately (this week)",
  "Within 2–4 weeks",
  "1–2 months",
  "Just exploring / planning",
];

export default function ContactContent() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((item) => item !== svc) : [...prev, svc]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappSummary = encodeURIComponent(
    `Hi White Ink! New enquiry from ${name || "-"}${
      company ? ` (${company})` : ""
    }.\nPhone: ${phone || "-"}\nEmail: ${email || "-"}\nServices: ${
      selectedServices.length ? selectedServices.join(", ") : "To discuss"
    }\nBudget: ${budget || "-"}\nTimeline: ${timeline || "-"}\nMessage: ${
      message || "-"
    }`
  );

  return (
    <>
      {/* 1. First Section: Header + Split Form/Visual + 3-Column Contact Strip (Matching Reference Image) */}
      <section className="hero-ambient-bg overflow-x-hidden pt-28 sm:pt-36 pb-16 sm:pb-20 border-b border-[#e6dfd3]">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9 space-y-10">
          {/* Top Split Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <h1 className="text-[clamp(36px,4.8vw,64px)] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#181410]">
                Contact Us
              </h1>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-sm sm:text-[15px] text-[#5e5245] lg:whitespace-nowrap md:text-right leading-relaxed"
            >
              Tell us about your brand and goals—our Ahmedabad &amp; London teams reply within 24 hours.
            </motion.p>
          </div>

          {/* Main Split Card: Form Left + Tall Visual Card Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left: Clean White Form Card */}
            <motion.div
              initial={{ opacity: 0, x: -70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 rounded-3xl bg-white border border-[#e6dfd3] p-6 sm:p-8 shadow-[0_18px_50px_-22px_rgba(36,24,15,0.1)]"
            >
              {submitted ? (
                <div className="py-14 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#fdfaf3] border border-[#c29438] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-[#c29438]" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#181410]">
                    Enquiry sent!
                  </h2>
                  <p className="text-sm text-[#5e5245] max-w-md mx-auto">
                    Thank you, {name || "friend"}. We&apos;ve received your brief and will reach out within 24 hours.
                  </p>
                  <div className="flex flex-wrap justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${whatsappSummary}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#24180f] text-white text-sm font-bold"
                    >
                      <MessageCircle className="w-4 h-4 text-[#c29438]" />
                      Send on WhatsApp too
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3 rounded-full border border-[#e6dfd3] text-sm font-semibold text-[#5e5245] cursor-pointer"
                    >
                      Submit another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 81605 11477"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Brand / Company
                      </label>
                      <input
                        type="text"
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. WellScience"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Budget Range
                      </label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      >
                        <option value="">Choose budget...</option>
                        <option value="Under ₹50,000">Under ₹50,000</option>
                        <option value="₹50,000 – ₹1,50,000">₹50,000 – ₹1,50,000</option>
                        <option value="₹1,50,000 – ₹5,00,000">₹1,50,000 – ₹5,00,000</option>
                        <option value="₹5,00,000+ / UK (£)">₹5,00,000+ / UK (£)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#181410] mb-1.5">
                        Timeline
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410]"
                      >
                        <option value="">When to start...</option>
                        {TIMELINE_OPTIONS.map((t) => (
                          <option key={t} value={t}>
                            {t}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Compact Multi-Select Services */}
                  <div>
                    <label className="block text-xs font-bold text-[#181410] mb-1.5">
                      Services Needed
                    </label>
                    <div className="flex flex-wrap gap-1.5">
                      {ALL_SERVICE_OPTIONS.slice(0, 10).map((svc) => {
                        const active = selectedServices.includes(svc);
                        return (
                          <button
                            key={svc}
                            type="button"
                            onClick={() => toggleService(svc)}
                            className={`px-2.5 py-1 rounded-full text-[11px] font-bold border transition-all cursor-pointer ${
                              active
                                ? "bg-[#24180f] text-white border-[#24180f]"
                                : "bg-[#fbfaf6] text-[#5e5245] border-[#e6dfd3] hover:border-[#c29438]"
                            }`}
                          >
                            {svc}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#181410] mb-1.5">
                      Message / Project Brief
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Anything else we should know?"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm text-[#181410] resize-none"
                    />
                  </div>

                  {/* Submit Pill + Connected Arrow Button (Matching Reference Image) */}
                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <span className="px-6 py-3 rounded-full bg-[#24180f] group-hover:bg-[#160e08] text-white text-sm font-bold transition-colors">
                        Send enquiry
                      </span>
                      <span className="w-11 h-11 rounded-full bg-[#24180f] group-hover:bg-[#c29438] text-[#c29438] group-hover:text-[#181410] flex items-center justify-center transition-colors">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </button>

                    <a
                      href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${whatsappSummary}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-3 rounded-full bg-[#fbfaf6] hover:bg-[#fdfaf3] border border-[#e6dfd3] hover:border-[#c29438] text-sm font-bold text-[#181410] inline-flex items-center gap-2 transition-colors"
                    >
                      <MessageCircle className="w-4 h-4 text-[#c29438]" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </motion.div>

            {/* Right: Tall Brand Visual Card (Matching Reference Image) */}
            <motion.div
              initial={{ opacity: 0, x: 70 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5 relative min-h-[380px] rounded-3xl overflow-hidden bg-[#181410] border border-[#e6dfd3] shadow-[0_24px_60px_-20px_rgba(36,24,15,0.18)]"
            >
              <Image
                src="/assets/hero-3d-mockup.webp"
                alt="White Ink Design Studio Ahmedabad & London"
                fill
                className="object-cover"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181410]/85 via-[#181410]/15 to-transparent" />

              {/* Top-Right Pill Badge */}
              <span className="absolute top-5 right-5 px-4 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/30 text-xs font-bold text-white whitespace-nowrap">
                Your Brand Journey
              </span>

              {/* Bottom Caption */}
              <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#dfc076]">
                  Ahmedabad • London
                </p>
                <p className="text-lg sm:text-xl font-extrabold leading-snug">
                  Branding, packaging, web &amp; marketing under one roof.
                </p>
              </div>
            </motion.div>
          </div>

          {/* 3-Column Minimal Contact Info Strip (Matching Reference Image) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 text-center"
          >
            <div className="flex flex-col items-center space-y-2.5">
              <div className="w-11 h-11 rounded-full bg-white border border-[#e6dfd3] flex items-center justify-center shadow-xs">
                <Phone className="w-4 h-4 text-[#24180f]" />
              </div>
              <h2 className="text-sm font-extrabold text-[#181410]">
                Call &amp; WhatsApp
              </h2>
              <div className="text-xs sm:text-sm text-[#5e5245] space-y-0.5">
                <p>
                  <a href={`tel:${SITE_META.indiaPhone}`} className="hover:text-[#c29438] font-medium">
                    IN: {SITE_META.indiaPhone}
                  </a>
                </p>
                <p>
                  <a href={`tel:${SITE_META.ukPhone}`} className="hover:text-[#c29438] font-medium">
                    UK: {SITE_META.ukPhone}
                  </a>
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center space-y-2.5">
              <div className="w-11 h-11 rounded-full bg-white border border-[#e6dfd3] flex items-center justify-center shadow-xs">
                <Clock className="w-4 h-4 text-[#24180f]" />
              </div>
              <h2 className="text-sm font-extrabold text-[#181410]">
                Working Hours
              </h2>
              <div className="text-xs sm:text-sm text-[#5e5245] space-y-0.5">
                <p>Mon – Sat: 10am – 7pm IST</p>
                <p>Replies within 24 hours</p>
              </div>
            </div>

            <div className="flex flex-col items-center space-y-2.5">
              <div className="w-11 h-11 rounded-full bg-white border border-[#e6dfd3] flex items-center justify-center shadow-xs">
                <Mail className="w-4 h-4 text-[#24180f]" />
              </div>
              <h2 className="text-sm font-extrabold text-[#181410]">
                Write to Us
              </h2>
              <div className="text-xs sm:text-sm text-[#5e5245] space-y-0.5">
                <p>
                  <a href={`mailto:${SITE_META.email}`} className="hover:text-[#c29438] font-medium">
                    {SITE_META.email}
                  </a>
                </p>
                <p>New briefs &amp; partnerships</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Offices + Map */}
      <section className="py-16 sm:py-20 bg-[#fdfaf3] border-b border-[#e6dfd3] overflow-x-hidden">
        <div className="max-w-[1260px] mx-auto px-5 sm:px-9 space-y-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#c29438] whitespace-nowrap">
              Our Studios
            </span>
            <h2 className="text-[clamp(28px,3.6vw,42px)] font-extrabold text-[#181410]">
              Visit our studios
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {OFFICES.map((office, idx) => (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -70 : 70 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="rounded-3xl bg-white border border-[#e6dfd3] overflow-hidden shadow-[0_12px_36px_-18px_rgba(36,24,15,0.1)]"
              >
                <div className="aspect-[16/9] w-full bg-[#f7f4ec] border-b border-[#e6dfd3]">
                  <iframe
                    title={`${office.city} Studio Map`}
                    src={
                      office.city === "Ahmedabad"
                        ? "https://www.google.com/maps?q=Mithakhali,Ahmedabad,380009&output=embed"
                        : "https://www.google.com/maps?q=London,United+Kingdom&output=embed"
                    }
                    className="w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
                <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold uppercase tracking-widest text-[#c29438]">
                      {office.country}
                    </span>
                    <h3 className="text-xl font-extrabold text-[#181410]">
                      {office.city}
                    </h3>
                    <p className="text-sm text-[#5e5245] flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-[#c29438] shrink-0 mt-0.5" />
                      <span>{office.address}</span>
                    </p>
                  </div>
                  <a
                    href={office.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 shrink-0 px-5 py-2.5 rounded-full bg-[#24180f] text-white text-xs font-bold hover:bg-[#160e08] transition-colors self-start sm:self-center"
                  >
                    Get directions
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#c29438]" />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
