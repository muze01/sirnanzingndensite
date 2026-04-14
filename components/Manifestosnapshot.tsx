"use client";

import { easeOut, motion } from "framer-motion";
import {
  Landmark,
  Stethoscope,
  GraduationCap,
  Zap,
  Droplets,
  Users,
} from "lucide-react";

const pillars = [
  {
    icon: Landmark,
    title: "Good Governance",
    desc: "Transparent, accountable leadership that puts Langtang South first in every decision at the Senate.",
  },
  {
    icon: Stethoscope,
    title: "Healthcare Access",
    desc: "Bringing quality healthcare facilities and services closer to every ward and community.",
  },
  {
    icon: GraduationCap,
    title: "Education",
    desc: "Funding schools, scholarships for our youth, and vocational training to build the next generation.",
  },
  {
    icon: Zap,
    title: "Power & Infrastructure",
    desc: "Advocating for rural electrification and road construction across the senatorial district.",
  },
  {
    icon: Droplets,
    title: "Clean Water",
    desc: "Ensuring potable water reaches every home — a basic right, not a privilege.",
  },
  {
    icon: Users,
    title: "Youth & Women Empowerment",
    desc: "Creating economic opportunities, grants, and representation for our youth and women.",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, delay, ease: easeOut },
});

export default function ManifestoSnapshot() {
  return (
    <section className="bg-[#f0ede8] py-24 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div {...fadeUp(0)} className="text-center mb-14">
          <span className="text-xs font-semibold uppercase tracking-widest text-[#1a7a3c]">
            Our Manifesto
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a2e] mt-3 leading-tight">
            A Clear Vision for{" "}
            <span className="text-[#1a7a3c]">Langtang South</span>
          </h2>
          <p className="text-[#5a5a6e] mt-4 max-w-xl mx-auto text-base leading-relaxed">
            Chief Dr Nanzing N. Nden is committed to delivering real, measurable
            change across six core pillars of development.
          </p>
        </motion.div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {pillars.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              {...fadeUp(i * 0.1)}
              className="bg-white rounded-xl p-6 border border-black/6 hover:border-[#1a7a3c]/30 hover:shadow-md transition-all group"
            >
              <div className="w-11 h-11 rounded-lg bg-[#1a7a3c]/10 flex items-center justify-center mb-4 group-hover:bg-[#1a7a3c] transition-colors">
                <pillar.icon
                  size={20}
                  className="text-[#1a7a3c] group-hover:text-white transition-colors"
                />
              </div>
              <h3 className="text-[#1a1a2e] font-semibold text-base mb-2">
                {pillar.title}
              </h3>
              <p className="text-[#5a5a6e] text-sm leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div {...fadeUp(0.6)} className="text-center mt-12">
          <a
            href="/manifesto"
            className="inline-block border-2 border-[#1a7a3c] text-[#1a7a3c] font-semibold px-8 py-3 rounded-md hover:bg-[#1a7a3c] hover:text-white transition-colors"
          >
            Read Full Manifesto
          </a>
        </motion.div>
      </div>
    </section>
  );
}
