"use client";

import { LayoutGrid, Home, Hammer } from "lucide-react";
import { SectionHeader } from "@/components/section-header";
import { ServiceCard } from "@/components/service-card";

const SERVICES = [
  {
    icon: LayoutGrid,
    title: "Built for Volume.",
    body: "Model engineering, sign-and-seal packages, and repeat-lot efficiency for multi-unit developments. We scale with your pipeline \u2014 10 units or 200.",
    cta: "Start Your Project",
  },
  {
    icon: Home,
    title: "Designed Around You.",
    body: "Schematic design through permit-ready construction documents for single-family homes, estates, and renovations. One point of contact from first sketch to final stamp.",
    cta: "Start Your Project",
  },
  {
    icon: Hammer,
    title: "Engineered for South Florida.",
    body: "Wind load analysis, foundation design, structural inspections, shop drawing review, and permit support. Every calculation built for local code.",
    cta: "Start Your Project",
  },
];

export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="bg-gray-50 py-space-12 md:py-space-16 lg:py-space-20"
    >
      <div className="max-w-container-lg mx-auto px-4 md:px-6">
        <SectionHeader
          id="services-heading"
          eyebrow="WHAT WE DO"
          heading="One Firm. Every Discipline."
          subheading="Structural, architectural, electrical, and plumbing design \u2014 consolidated under one licensed engineer."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-space-8">
          {SERVICES.map((service, i) => (
            <div
              key={service.title}
              className={i === 2 ? "md:col-span-2 md:max-w-[440px] md:mx-auto lg:col-span-1 lg:max-w-none" : ""}
            >
              <ServiceCard
                icon={service.icon}
                title={service.title}
                body={service.body}
                cta={service.cta}
                href="#contact"
                delay={i * 100}
              />
            </div>
          ))}
        </div>

        <div className="mt-space-10 text-center">
          <a
            href="#contact"
            className="group inline-flex items-center gap-1.5 text-[17px] font-semibold text-blue-500 hover:text-blue-600 transition-colors"
          >
            Discuss Your Project
            <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">
              &rarr;
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
