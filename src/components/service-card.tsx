"use client";

import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  body: string;
  cta: string;
  href: string;
  delay?: number;
}

export function ServiceCard({
  icon: Icon,
  title,
  body,
  cta,
  href,
  delay = 0,
}: ServiceCardProps) {
  const { ref, isVisible } = useScrollReveal(delay);

  return (
    <div
      ref={ref}
      className={cn(
        "group relative bg-white border border-gray-200 rounded-radius-lg p-space-8 flex flex-col min-h-[280px] lg:min-h-[320px] cursor-pointer overflow-hidden transition-all duration-200 ease-out",
        "hover:shadow-md hover:-translate-y-0.5 hover:border-l-[3px] hover:border-l-blue-500",
        "focus-within:ring-2 focus-within:ring-blue-500",
        isVisible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-4"
      )}
      style={{
        transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
        transitionDuration: "400ms",
      }}
    >
      {/* Icon */}
      <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center mb-space-6">
        <Icon className="w-7 h-7 text-navy stroke-[1.5]" />
      </div>

      {/* Title */}
      <h3 className="text-h3 font-bold text-navy mb-space-3">{title}</h3>

      {/* Body */}
      <p className="text-base leading-[26px] text-gray-600 mb-space-6 flex-1">
        {body}
      </p>

      {/* CTA Link */}
      <a
        href={href}
        className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-blue-500 hover:text-blue-600 transition-colors"
      >
        {cta}
        <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
          &rarr;
        </span>
      </a>
    </div>
  );
}
