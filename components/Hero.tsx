"use client";

import { motion, easeOut } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, Star } from "lucide-react";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay, ease: easeOut },
});

const stats = [
  { value: "35+", label: "Years of Service" },
  { value: "15+", label: "Community Projects" },
  { value: "1", label: "Vision for Plateau South" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#f0ede8] flex items-center overflow-hidden">
      {/* Decorative green background shape */}
      <div className="absolute right-0 top-0 w-full md:w-[55%] h-full min-h-screen bg-[#1a7a3c] clip-hero z-0" />

      <div className="" />

      <div className="relative z-20 max-w-6xl mx-auto px-6 py-24 w-full flex flex-col md:flex-row items-center gap-12">
        {/* Left — Text Content */}
        <div className="flex-1 flex flex-col gap-6">
          {/* Party badge */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-2 w-fit">
            <Star size={14} className="text-[#c9a84c]" fill="#c9a84c" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#1a7a3c]">
              APC · Plateau South Senatorial District
            </span>
          </motion.div>

          {/* Name */}
          <motion.h1
            {...fadeUp(0.15)}
            className="text-[#1a1a2e] text-4xl md:text-5xl lg:text-6xl font-bold leading-tight"
          >
            Chief Dr <br />
            <span className="text-[#1a7a3c]">Nanzing N.</span> Nden
          </motion.h1>

          {/* Slogan */}
          <motion.p
            {...fadeUp(0.3)}
            className="text-[#3a3a4e] text-lg md:text-xl font-medium max-w-md leading-relaxed"
          >
            "Rooted in the People, Rising for Plateau South — A New Dawn for Plateau
            South."
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.45)} className="flex flex-wrap gap-4 mt-2">
            <Link
              href="/manifesto"
              className="bg-[#1a7a3c] text-white font-semibold px-7 py-3 rounded-md hover:bg-[#145f2e] transition-colors"
            >
              Our Manifesto
            </Link>
            <Link
              href="/support"
              className="border-2 border-[#1a7a3c] text-[#1a7a3c] font-semibold px-7 py-3 rounded-md hover:bg-[#1a7a3c] hover:text-white transition-colors"
            >
              Support the Campaign
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            {...fadeUp(0.6)}
            className="flex gap-8 mt-6 border-t border-[#1a7a3c]/20 pt-6"
          >
            {stats.map((s) => (
              <div key={s.label}>
                <p className="text-2xl font-bold text-[#1a7a3c]">{s.value}</p>
                <p className="text-xs text-[#5a5a6e] uppercase tracking-wide">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right — Candidate Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex-1 flex justify-center items-end relative"
        >
          <div className="relative w-75 md:w-95 lg:w-105 aspect-3/4">
            {/* Gold decorative ring */}
            <div className="absolute -top-3 -left-3 w-full h-full rounded-2xl border-2 border-[#c9a84c] z-0" />

            <Image
              src="/uploads/22.jpg"
              alt="Chief Dr Nanzing N Nden"
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover object-top rounded-2xl z-10 relative"
              priority
            />

            {/* Name card overlay */}
            {/* <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm rounded-xl px-4 py-3 z-20">
              <p className="text-[#1a1a2e] font-bold text-sm">
                Chief Dr Nanzing N. Nden
              </p>
              <p className="text-[#1a7a3c] text-xs font-medium">
                Senatorial Aspirant · Plateau South
              </p>
            </div> */}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-[#1a7a3c]"
      >
        <ChevronDown size={28} />
      </motion.div>

      {/* Clip path style */}
      <style>{`
        .clip-hero {
          clip-path: polygon(20% 0%, 100% 0%, 100% 100%, 0% 100%);
        }
        @media (max-width: 768px) {
          .clip-hero {
            clip-path: none;
            opacity: 0.08;
            width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
