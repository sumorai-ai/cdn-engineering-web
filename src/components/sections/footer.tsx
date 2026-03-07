"use client";

import Image from "next/image";
import { Phone, Mail, MapPin, Linkedin } from "lucide-react";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why CDN", href: "#why-cdn" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Footer() {
  return (
    <footer className="bg-navy" aria-label="Site footer">
      <div className="max-w-container-lg mx-auto px-4 md:px-6 pt-space-16 pb-space-12">
        {/* Main grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] gap-10 lg:gap-space-16 pb-space-12 border-b border-white/10">
          {/* Column 1 — Brand */}
          <div className="flex flex-col items-center md:items-start col-span-1 md:col-span-2 lg:col-span-1">
            <Image
              src="/images/cdn-logo.jpg"
              alt="CDN Engineering"
              width={120}
              height={28}
              className="h-7 w-auto object-contain brightness-0 invert mb-space-5"
            />
            <p className="text-[15px] leading-[24px] text-gray-400 max-w-[280px] text-center md:text-left mb-space-6">
              Structural Engineering for South Florida.
            </p>

            {/* Newsletter */}
            <div className="w-full max-w-[300px]">
              <p className="text-small font-medium text-white/60 mb-space-2">
                Project updates &amp; insights
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 h-11 bg-white/[0.08] border border-white/[0.15] rounded-l-radius-md px-4 text-[14px] text-white placeholder:text-white/40 focus:border-blue-500 focus:border-2 focus:outline-none transition-colors"
                />
                <button className="h-11 px-4 bg-blue-500 text-white text-[14px] font-semibold rounded-r-radius-md hover:bg-blue-600 active:scale-[0.98] transition-all duration-200">
                  &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Column 2 — Navigation */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-small font-semibold uppercase tracking-[1px] text-white mb-space-5">
              Navigation
            </h3>
            <ul className="flex flex-col gap-space-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[15px] leading-[24px] text-gray-400 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Contact */}
          <div className="flex flex-col items-center md:items-start">
            <h3 className="text-small font-semibold uppercase tracking-[1px] text-white mb-space-5">
              Contact
            </h3>
            <div className="flex flex-col gap-space-4">
              <a
                href="tel:5613620237"
                className="flex items-center gap-space-3 text-[15px] text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Phone className="w-[18px] h-[18px] stroke-[1.5]" />
                561.362.0237
              </a>
              <a
                href="mailto:info@cdnengineering.com"
                className="flex items-center gap-space-3 text-[15px] text-gray-400 hover:text-white transition-colors duration-200"
              >
                <Mail className="w-[18px] h-[18px] stroke-[1.5]" />
                info@cdnengineering.com
              </a>
              <div className="flex items-start gap-space-3 text-[15px] text-gray-400">
                <MapPin className="w-[18px] h-[18px] stroke-[1.5] flex-shrink-0 mt-0.5" />
                <span>
                  6971 N Federal Hwy, Suite 200
                  <br />
                  Boca Raton, FL 33487
                </span>
              </div>
            </div>

            {/* Social */}
            <div className="flex gap-space-3 mt-space-5">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-9 h-9 rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-200"
              >
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Sub-footer */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-2 pt-6">
          <p className="text-[13px] text-white/40">
            &copy; 2026 CDN Engineering, Inc.
          </p>
          <p className="text-[12px] font-mono font-medium text-white/30 tracking-[0.5px]">
            FL PE #87108 &middot; CA PE #34513
          </p>
        </div>
      </div>
    </footer>
  );
}
