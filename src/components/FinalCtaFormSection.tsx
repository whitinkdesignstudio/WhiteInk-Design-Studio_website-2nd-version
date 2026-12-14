"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, CheckCircle2, Clock } from "lucide-react";
import { ALL_SERVICE_OPTIONS, SITE_META } from "@/data/home";

export default function FinalCtaFormSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hi White Ink! I'm ${name || "interested in a project"}.\nPhone: ${
      phone || "-"
    }\nService: ${service || "General Enquiry"}\nBudget: ${
      budget || "To discuss"
    }\nMessage: ${message || "-"}`
  );

  return (
    <section
      id="contact"
      className="py-16 sm:py-24 hero-ambient-bg text-[#181410] relative overflow-hidden border-b border-[#e6dfd3]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Side */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
              Let&apos;s <span className="text-[#c29438]">ink</span> it!
            </h2>
            <p className="text-base sm:text-lg text-[#5e5245] leading-relaxed">
              Tell us about your brand. Whether you need a single logo, packaging, website, or an end-to-end growth partner—we&apos;ll map out the right plan.
            </p>

            <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-white border border-[#e6dfd3] text-sm text-[#24180f] font-semibold shadow-sm">
              <Clock className="w-4 h-4 text-[#c29438]" />
              We reply within 24 hours
            </div>

            <div className="pt-2 space-y-2 text-sm text-[#5e5245]">
              <p>
                India Studio:{" "}
                <a
                  href={`tel:${SITE_META.indiaPhone}`}
                  className="text-[#181410] font-bold hover:text-[#c29438]"
                >
                  {SITE_META.indiaPhone}
                </a>
              </p>
              <p>
                UK Studio:{" "}
                <a
                  href={`tel:${SITE_META.ukPhone}`}
                  className="text-[#181410] font-bold hover:text-[#c29438]"
                >
                  {SITE_META.ukPhone}
                </a>
              </p>
            </div>
          </div>

          {/* Right Side Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7"
          >
            <div className="rounded-3xl bg-white text-[#181410] p-6 sm:p-9 border border-[#e6dfd3] shadow-[0_24px_60px_-20px_rgba(36,24,15,0.14)]">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 rounded-full bg-[#fdfaf3] border border-[#c29438] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7 text-[#c29438]" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#181410]">
                    Enquiry received!
                  </h3>
                  <p className="text-sm text-[#5e5245] max-w-md mx-auto">
                    Thank you, {name || "friend"}. Our team will get back to you within 24 hours. Want an instant reply? Ping us directly on WhatsApp.
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#24180f] text-white text-sm font-bold"
                    >
                      <MessageCircle className="w-4 h-4 text-[#c29438]" />
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-5 py-3 rounded-full border border-[#e6dfd3] text-sm font-semibold text-[#5e5245]"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Patel"
                        className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                        Service Needed *
                      </label>
                      <select
                        required
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                      >
                        <option value="">Select a service</option>
                        {ALL_SERVICE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                        Budget Range
                      </label>
                      <select
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410]"
                      >
                        <option value="">Select budget range</option>
                        <option value="Under ₹50,000">Under ₹50,000</option>
                        <option value="₹50,000 – ₹1,50,000">₹50,000 – ₹1,50,000</option>
                        <option value="₹1,50,000 – ₹5,00,000">₹1,50,000 – ₹5,00,000</option>
                        <option value="₹5,00,000+ / UK (£)">₹5,00,000+ / UK (£)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-[#5e5245] mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us briefly about your brand, timeline, or goals..."
                      className="w-full px-4 py-3 rounded-xl bg-[#fbfaf6] border border-[#e6dfd3] focus:border-[#c29438] focus:bg-white focus:outline-none text-sm font-medium text-[#181410] resize-none"
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="submit"
                      className="bg-[#24180f] hover:bg-[#160e08] text-white font-bold text-sm px-7 py-3.5 rounded-full inline-flex items-center gap-2 transition-all cursor-pointer"
                    >
                      Send
                      <Send className="w-4 h-4 text-[#c29438]" />
                    </button>

                    <a
                      href={`https://wa.me/${SITE_META.indiaPhoneRaw}?text=${whatsappText}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-[#fbfaf6] hover:bg-[#fdfaf3] text-[#181410] border border-[#e6dfd3] hover:border-[#c29438] font-bold text-sm px-6 py-3.5 rounded-full inline-flex items-center gap-2 transition-all"
                    >
                      <MessageCircle className="w-4 h-4 text-[#c29438]" />
                      WhatsApp
                    </a>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
