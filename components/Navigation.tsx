"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Manifesto", href: "/manifesto" },
  { label: "Gallery", href: "/gallery" },
  // { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b-[3px] border-[#1a7a3c] sticky top-0 z-50 shadow-sm">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-17.5">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 no-underline">
          {/* <div className="w-12 h-12 rounded-full bg-[#1a7a3c] border-[3px] border-[#c9a84c] flex items-center justify-center shrink-0">
            <span className="text-white font-bold text-[11px] font-serif">
              APC
            </span>
          </div> */}
          <div className="relative w-12 h-12 rounded-full overflow-hidden border-[3px] border-[#c9a84c] shrink-0">
            <Image
              src="/uploads/2.jpg"
              alt="Campaign Logo"
              fill
              sizes="48px"
              className="object-cover"
              priority
            />
          </div>

          <div className="flex flex-col leading-tight">
            <span className="text-[15px] font-semibold text-[#1a1a2e]">
              Chief Dr Nanzing N Nden
            </span>
            <span className="text-[10px] text-[#1a7a3c] uppercase tracking-widest">
              Langtang South · Senate 2027
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-1 list-none m-0 p-0">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-[#1a1a2e] text-sm font-medium px-4 py-2 rounded-md hover:text-[#1a7a3c] hover:bg-[#1a7a3c]/10 transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
          <li>
            <Link
              href="/support"
              className="ml-2 bg-[#1a7a3c] text-white text-sm font-medium px-5 py-2 rounded-md hover:bg-[#145f2e] transition-colors"
            >
              Support Us
            </Link>
          </li>
        </ul>

        {/* Hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
          className="md:hidden p-2 rounded-md text-[#1a1a2e]"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-black/[0.07] px-6 pb-4 pt-3 flex flex-col gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-[#1a1a2e] text-[15px] font-medium px-3 py-2 rounded-md border-l-[3px] border-transparent hover:text-[#1a7a3c] hover:bg-[#1a7a3c]/[0.07] hover:border-[#1a7a3c] transition-all"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/support"
            onClick={() => setIsOpen(false)}
            className="mt-2 bg-[#1a7a3c] text-white text-[15px] font-medium px-3 py-2 rounded-md text-center hover:bg-[#145f2e] transition-colors"
          >
            Support Us
          </Link>
        </div>
      )}
    </nav>
  );
}
