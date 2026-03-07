"use client";

import { User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

export function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-white py-space-12 md:py-space-16 lg:py-space-20"
    >
      <div
        ref={ref}
        className={cn(
          "max-w-container-lg mx-auto px-4 md:px-6 flex flex-col lg:flex-row gap-8 lg:gap-space-16 items-center transition-all duration-[400ms]",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{
          transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
        }}
      >
        {/* Photo placeholder */}
        <div className="w-full lg:w-[40%]">
          <div className="w-full max-h-[320px] lg:max-h-none aspect-[4/5] rounded-radius-lg bg-gray-200 flex items-center justify-center overflow-hidden">
            <User className="w-20 h-20 text-gray-400" />
          </div>
        </div>

        {/* Text */}
        <div className="w-full lg:w-[60%] text-center lg:text-left">
          <p className="text-small font-semibold uppercase tracking-[1.5px] text-blue-500 mb-space-3">
            MEET THE ENGINEER
          </p>
          <h2
            id="about-heading"
            className="text-[24px] leading-[30px] md:text-[28px] md:leading-[36px] lg:text-h1 font-bold text-navy mb-space-3"
          >
            Casey D. Najjar, PE, MS
          </h2>
          <p className="text-base text-gray-600 mb-space-4">
            Principal &middot; Structural Engineer
          </p>
          <p className="text-base leading-[26px] text-gray-600 mb-space-6 lg:text-left">
            You won&apos;t get a sales rep. You&apos;ll get the licensed
            Professional Engineer who stamps your plans. Casey leads every
            project directly &mdash; from first consultation through
            permit-ready documents. Two decades of South Florida structural
            design. Two state licenses. One point of contact.
          </p>
          <p className="text-small font-medium text-gold mb-space-6">
            FL PE #87108 &middot; CA #34513 &middot;{" "}
            <span className="font-mono">MS Structural Engineering</span>
          </p>
          <Button variant="primary" asChild>
            <a href="#contact">Work With Casey &rarr;</a>
          </Button>
        </div>
      </div>
    </section>
  );
}
