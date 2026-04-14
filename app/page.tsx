"use client";

import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import ManifestoSnapshot from "@/components/Manifestosnapshot";

export default function Home() {
  return (
    <div className="">
      <Hero />
      <ManifestoSnapshot />
      <Footer />
    </div>
  );
}
