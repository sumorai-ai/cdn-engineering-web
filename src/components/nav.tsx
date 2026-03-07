"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why CDN", href: "#why-cdn" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <nav
      aria-label="Main navigation"
      className={cn(
        "fixed top-0 left-0 right-0 z-nav h-16 lg:h-[72px] flex items-center transition-all duration-300 ease-out",
        scrolled || menuOpen
          ? "bg-white shadow-sm border-b border-gray-200"
          : "bg-transparent"
      )}
    >
      <div className="w-full max-w-container-xl mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="relative h-8 w-auto flex-shrink-0">
          <Image
            src="/images/cdn-logo.jpg"
            alt="CDN Engineering"
            width={120}
            height={32}
            className={cn(
              "h-8 w-auto object-contain transition-all duration-300",
              !scrolled && !menuOpen && "brightness-0 invert"
            )}
            priority
          />
        </a>

        {/* Desktop nav links */}
        <div className="hidden lg:flex items-center gap-space-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "text-[15px] font-medium tracking-[0.2px] transition-colors duration-200",
                scrolled
                  ? "text-gray-800 hover:text-blue-500"
                  : "text-white hover:text-white/80"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:block">
          <Button variant="nav" size="sm" asChild>
            <a href="#contact">Get a Proposal</a>
          </Button>
        </div>

        {/* Hamburger */}
        <button
          className="lg:hidden relative w-11 h-11 flex items-center justify-center"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          <div className="relative w-[18px] h-[14px]">
            <span
              className={cn(
                "absolute left-0 h-[2px] w-full transition-all duration-200",
                scrolled || menuOpen ? "bg-gray-800" : "bg-white",
                menuOpen ? "top-[6px] rotate-45" : "top-0"
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-[6px] h-[2px] w-full transition-all duration-200",
                scrolled || menuOpen ? "bg-gray-800" : "bg-white",
                menuOpen && "opacity-0"
              )}
            />
            <span
              className={cn(
                "absolute left-0 h-[2px] w-full transition-all duration-200",
                scrolled || menuOpen ? "bg-gray-800" : "bg-white",
                menuOpen ? "top-[6px] -rotate-45" : "top-[12px]"
              )}
            />
          </div>
        </button>
      </div>

      {/* Mobile overlay */}
      <div
        id="mobile-menu"
        className={cn(
          "lg:hidden fixed inset-0 top-16 bg-navy/[0.98] backdrop-blur-sm z-overlay transition-all duration-250",
          menuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        <div className="flex flex-col items-center pt-space-12 gap-space-2">
          {NAV_LINKS.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="text-white text-2xl font-semibold py-4 w-full text-center hover:opacity-70 transition-opacity"
              style={{ animationDelay: `${i * 50}ms` }}
            >
              {link.label}
            </a>
          ))}
          <div className="mt-space-8 px-4 w-full max-w-xs">
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              asChild
            >
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Get a Proposal
              </a>
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
}
