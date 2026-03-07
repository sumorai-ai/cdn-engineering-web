"use client";

import { Shield, Layers, Building2, MapPin } from "lucide-react";

const CREDENTIALS = [
  {
    icon: Shield,
    label: "PE-Licensed",
    detail: "FL #87108 \u00B7 CA #34513",
  },
  {
    icon: Layers,
    label: "Full-Service",
    detail: "Structural \u00B7 Architectural \u00B7 Electrical \u00B7 Plumbing",
  },
  {
    icon: Building2,
    label: "Trusted By",
    detail: "Lennar \u00B7 Mattamy Homes \u00B7 Private Clients",
  },
  {
    icon: MapPin,
    label: "Based In",
    detail: "Boca Raton, FL",
  },
];

export function CredibilityBar() {
  return (
    <section
      aria-label="Credentials"
      className="border-y border-gray-200 bg-white"
    >
      <div className="max-w-container-lg mx-auto">
        {/* Desktop/Tablet: grid */}
        <div className="hidden md:grid grid-cols-4 divide-x divide-gray-200">
          {CREDENTIALS.map((cred) => (
            <div
              key={cred.label}
              className="flex flex-col items-center text-center py-5 px-4 lg:py-6"
            >
              <cred.icon className="w-7 h-7 text-navy mb-space-2 stroke-[1.5]" />
              <p className="text-small font-semibold uppercase tracking-[0.8px] text-gray-800">
                {cred.label}
              </p>
              <p className="text-[12px] leading-[18px] text-gray-400 mt-1">
                {cred.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Mobile: horizontal scroll */}
        <div className="md:hidden flex overflow-x-auto snap-x snap-mandatory scrollbar-hide">
          {CREDENTIALS.map((cred) => (
            <div
              key={cred.label}
              className="flex-shrink-0 min-w-[260px] snap-center flex flex-col items-center text-center py-5 px-6"
            >
              <cred.icon className="w-7 h-7 text-navy mb-space-2 stroke-[1.5]" />
              <p className="text-small font-semibold uppercase tracking-[0.8px] text-gray-800">
                {cred.label}
              </p>
              <p className="text-[12px] leading-[18px] text-gray-400 mt-1">
                {cred.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
