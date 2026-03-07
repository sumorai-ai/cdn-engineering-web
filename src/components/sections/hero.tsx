"use client";

import { Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

export function Hero() {
  const { ref, isVisible } = useScrollReveal(200);

  return (
    <section
      id="hero"
      className="relative min-h-screen lg:min-h-[700px] lg:max-h-[960px] flex flex-col lg:flex-row overflow-hidden"
    >
      {/* Mobile image (top) */}
      <div className="lg:hidden relative h-[40vh] w-full">
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy-600 to-navy-600" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-navy/40" />
      </div>

      {/* Left panel — Content */}
      <div className="relative w-full lg:w-[55%] bg-gradient-to-br from-navy via-navy to-navy-600 flex flex-col justify-center px-5 py-8 md:px-10 md:py-16 lg:pl-20 lg:pr-16 lg:py-space-24">
        <div
          ref={ref}
          className={cn(
            "max-w-[580px] mx-auto lg:mx-0 text-center lg:text-left transition-all duration-[600ms]",
            isVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 translate-y-6"
          )}
          style={{
            transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
          }}
        >
          {/* Eyebrow */}
          <p className="text-small font-medium uppercase tracking-[1.5px] text-gold mb-space-6">
            Structural Engineering &middot; Boca Raton, FL
          </p>

          {/* H1 */}
          <h1 className="text-[36px] leading-[42px] md:text-[44px] md:leading-[50px] lg:text-display font-extrabold text-white mb-space-6 max-w-[520px] mx-auto lg:mx-0">
            From Concept to Permit.
          </h1>

          {/* Subheadline */}
          <p className="text-base lg:text-[18px] lg:leading-[28px] text-gray-200 max-w-[520px] mx-auto lg:mx-0 mb-space-8">
            Full-service structural and architectural design for production
            builders and custom homes. PE-led. Permit-ready.
          </p>

          {/* CTA Group */}
          <div className="flex flex-col md:flex-row items-center gap-3 md:gap-space-4 mb-space-8">
            <Button variant="primaryLg" size="lg" className="w-full md:w-auto" asChild>
              <a href="#contact">Get a Proposal &rarr;</a>
            </Button>
            <Button variant="secondary" size="lg" className="w-full md:w-auto" asChild>
              <a href="#services">View Our Services &darr;</a>
            </Button>
          </div>

          {/* Trust Badge */}
          <div className="flex items-center justify-center lg:justify-start gap-1.5 text-gray-400">
            <Shield className="w-3.5 h-3.5 text-gold" />
            <span className="text-small font-medium tracking-[0.3px]">
              FL PE #87108 &middot; 200+ Units Engineered
            </span>
          </div>
        </div>
      </div>

      {/* Right panel — Image placeholder (desktop/tablet) */}
      <div className="hidden lg:block relative w-[45%]">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-600/80 via-navy-600/40 to-blue-500/20" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-transparent to-transparent opacity-80" />
      </div>
    </section>
  );
}
