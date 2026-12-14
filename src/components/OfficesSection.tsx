"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, MessageCircle, Mail, ArrowUpRight } from "lucide-react";
import { OFFICES, SITE_META } from "@/data/home";

export default function OfficesSection() {
  return (
    <section
      id="offices"
      className="py-16 sm:py-24 bg-[#fbfaf6] border-b border-[#e6dfd3]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
              Ahmedabad and London
            </h2>
          </div>

          <a
            href={`mailto:${SITE_META.email}`}
            className="inline-flex items-center gap-2 text-sm font-bold text-[#24180f] hover:text-[#c29438] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#c29438]" />
            {SITE_META.email}
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {OFFICES.map((office, idx) => {
            const isUk = office.city === "London";
            return (
              <motion.div
                key={office.city}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className={`rounded-3xl p-7 sm:p-9 border border-[#e6dfd3] hover:border-[#c29438]/70 transition-all shadow-[0_12px_36px_-18px_rgba(36,24,15,0.1)] ${
                  isUk ? "bg-[#fdfaf3]" : "bg-white"
                } text-[#181410]`}
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#c29438]">
                      {office.country}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
                      {office.city}
                    </h3>
                  </div>
                  <a
                    href={office.mapHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold px-3.5 py-2 rounded-full border border-[#e6dfd3] bg-[#fbfaf6] text-[#5e5245] hover:border-[#c29438] hover:text-[#181410] transition-colors"
                  >
                    Map
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>

                <div className="space-y-4 mb-7">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#c29438] shrink-0 mt-1" />
                    <p className="text-sm leading-relaxed text-[#5e5245]">
                      {office.address}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-[#c29438] shrink-0" />
                    <a
                      href={office.phoneHref}
                      className="text-sm font-bold text-[#181410] hover:text-[#c29438] transition-colors"
                    >
                      {office.phone}
                    </a>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a
                    href={office.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold bg-[#24180f] text-white hover:bg-[#160e08] transition-colors"
                  >
                    <Phone className="w-4 h-4 text-[#c29438]" />
                    Call
                  </a>
                  <a
                    href={office.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-bold border border-[#e6dfd3] bg-white text-[#181410] hover:border-[#c29438] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4 text-[#c29438]" />
                    WhatsApp
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
