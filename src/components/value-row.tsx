"use client";

import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface ValueRowProps {
  imagePosition: "left" | "right";
  eyebrow: string;
  heading: string;
  body: string;
  metric: string;
  gradientFrom?: string;
  gradientTo?: string;
}

export function ValueRow({
  imagePosition,
  eyebrow,
  heading,
  body,
  metric,
  gradientFrom = "from-navy-600/60",
  gradientTo = "to-blue-500/30",
}: ValueRowProps) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={cn(
        "flex flex-col lg:flex-row gap-6 lg:gap-space-16 items-center transition-all duration-[400ms]",
        imagePosition === "right" && "lg:flex-row-reverse",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      )}
      style={{
        transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
      }}
    >
      {/* Image placeholder */}
      <div className="w-full lg:w-1/2">
        <div
          className={cn(
            "w-full h-[200px] md:h-[280px] lg:h-[360px] rounded-radius-lg bg-gradient-to-br",
            gradientFrom,
            gradientTo
          )}
        />
      </div>

      {/* Text */}
      <div className="w-full lg:w-1/2">
        <p className="text-small font-medium uppercase tracking-[1.5px] text-gold mb-space-3">
          {eyebrow}
        </p>
        <h3 className="text-[20px] leading-[26px] md:text-[22px] md:leading-[28px] lg:text-h3 font-bold text-navy mb-space-3">
          {heading}
        </h3>
        <p className="text-base leading-[26px] text-gray-600 mb-space-6">
          {body}
        </p>
        <div className="bg-blue-100 rounded-radius-md px-4 py-3 inline-block">
          <p className="text-[14px] font-semibold text-navy">{metric}</p>
        </div>
      </div>
    </div>
  );
}
