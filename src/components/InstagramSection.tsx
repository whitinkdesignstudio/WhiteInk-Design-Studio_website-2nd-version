"use client";

import React from "react";
import Image from "@/components/Image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { INSTAGRAM_FEED } from "@/data/home";

export default function InstagramSection() {
  return (
    <section
      id="instagram"
      className="py-16 sm:py-24 bg-[#fbfaf6] text-[#181410] border-b border-[#e6dfd3]"
    >
      <div className="max-w-[1380px] mx-auto px-5 sm:px-9">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <h2 className="text-[clamp(28px,3.6vw,44px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#181410]">
              Fresh from the feed
            </h2>
          </div>

          <a
            href="https://www.instagram.com/whiteinkdesignstudio/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 self-start sm:self-auto px-6 py-3 rounded-full bg-[#24180f] hover:bg-[#160e08] text-white text-sm font-bold transition-colors"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="w-4 h-4 text-[#c29438]"
              aria-hidden="true"
            >
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
            Follow us
            <ArrowUpRight className="w-4 h-4 text-[#c29438]" />
          </a>
        </div>

        {/* 6-post feed grid (lazy-loaded per Sheet SEO Tip) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {INSTAGRAM_FEED.map((post, idx) => (
            <motion.a
              key={post.title}
              href="https://www.instagram.com/whiteinkdesignstudio/"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative aspect-[4/5] rounded-2xl overflow-hidden bg-[#f7f4ec] border border-[#e6dfd3] hover:border-[#c29438] shadow-[0_10px_28px_-14px_rgba(36,24,15,0.12)] transition-all"
            >
              <Image
                src={post.image}
                alt={post.title}
                fill
                loading="lazy"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#181410]/85 via-[#181410]/15 to-transparent" />
              <div className="absolute bottom-3 left-3 right-3">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#dfc076]">
                  {post.tag}
                </span>
                <p className="text-xs sm:text-sm font-bold text-white leading-tight mt-0.5">
                  {post.title}
                </p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
