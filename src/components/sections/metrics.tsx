"use client";

import { useCountUp } from "@/hooks/use-count-up";

const STATS = [
  { end: 200, suffix: "+", label: "Units Engineered" },
  { end: 20, suffix: "+", label: "Years Experience" },
  { end: 2, suffix: "", label: "State Licenses" },
  { end: 100, suffix: "%", label: "PE-Led Projects" },
];

function Stat({
  end,
  suffix,
  label,
}: {
  end: number;
  suffix: string;
  label: string;
}) {
  const { ref, display } = useCountUp(end, suffix);

  return (
    <div ref={ref} className="flex flex-col items-center text-center py-4">
      <span className="text-[36px] leading-[42px] lg:text-[48px] lg:leading-[56px] font-extrabold text-white">
        {display}
      </span>
      <span className="text-[12px] lg:text-[14px] leading-[20px] font-medium text-white/60 uppercase tracking-[1px] mt-space-2">
        {label}
      </span>
    </div>
  );
}

export function Metrics() {
  return (
    <section
      aria-label="Company metrics"
      className="bg-gradient-to-br from-navy to-navy-600 py-space-12 md:py-space-12 lg:py-space-16"
    >
      <div className="max-w-container-lg mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x lg:divide-white/[0.12]">
          {STATS.map((stat) => (
            <Stat key={stat.label} {...stat} />
          ))}
        </div>
      </div>
    </section>
  );
}
