import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Manifesto", href: "/manifesto" },
  { label: "Gallery", href: "/gallery" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

const socials = [
  { icon: Facebook, href: "#", label: "Facebook" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Instagram, href: "#", label: "Instagram" },
  { icon: Youtube, href: "#", label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-white">
      {/* Top green bar */}
      <div className="h-1 w-full bg-linear-to-r from-[#1a7a3c] via-[#c9a84c] to-[#cc2229]" />

      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1 flex flex-col gap-4">
          <div className="flex items-center gap-3">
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
              <span className="text-sm font-semibold">
                Chief Dr Nanzing N. Nden
              </span>
              <span className="text-[10px] text-[#1a7a3c] uppercase tracking-widest">
                Plateau South · 2027
              </span>
            </div>
          </div>
          <p className="text-white/50 text-sm leading-relaxed">
            Rooted in the people. Rising for Plateau South. A new dawn for Plateau
            South.
          </p>
          {/* Socials */}
          <div className="flex gap-3 mt-2">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:border-[#1a7a3c] hover:bg-[#1a7a3c]/20 transition-all"
              >
                <s.icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#c9a84c] mb-5">
            Quick Links
          </h4>
          <ul className="flex flex-col gap-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-white/60 text-sm hover:text-white transition-colors"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#c9a84c] mb-5">
            Contact
          </h4>
          <ul className="flex flex-col gap-4">
            <li className="flex items-start gap-3 text-white/60 text-sm">
              <MapPin size={15} className="shrink-0 mt-0.5 text-[#1a7a3c]" />
              Campaign Office, Langtang, Plateau State, Nigeria
            </li>
            <li className="flex items-center gap-3 text-white/60 text-sm">
              <Phone size={15} className="shrink-0 text-[#1a7a3c]" />
              +234 800 000 0000
            </li>
            <li className="flex items-center gap-3 text-white/60 text-sm">
              <Mail size={15} className="shrink-0 text-[#1a7a3c]" />
              info@ndenlangtsouth.com
            </li>
          </ul>
        </div>

        {/* Support CTA */}
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-widest text-[#c9a84c] mb-5">
            Join the Movement
          </h4>
          <p className="text-white/50 text-sm leading-relaxed mb-5">
            Be part of the change. Volunteer, donate, or spread the word.
          </p>
          <Link
            href="/support"
            className="inline-block bg-[#1a7a3c] text-white text-sm font-semibold px-6 py-3 rounded-md hover:bg-[#145f2e] transition-colors w-full text-center"
          >
            Support the Campaign
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.07] px-6 py-5 pb-20">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-2 text-white/30 text-xs">
          <p>
            © {new Date().getFullYear()} Chief Dr Nanzing N. Nden Campaign. All
            rights reserved.
          </p>
          <p>
            APC · All Progressives Congress · Plateau South Senatorial District
          </p>
        </div>
      </div>
    </footer>
  );
}
