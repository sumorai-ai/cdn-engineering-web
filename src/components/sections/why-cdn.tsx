import { SectionHeader } from "@/components/section-header";
import { ValueRow } from "@/components/value-row";

const ROWS = [
  {
    imagePosition: "left" as const,
    eyebrow: "SCALE",
    heading: "No Project Too Large. None Too Small.",
    body: "We engineered 200+ units for Lennar in 2025. The same PE who signed those plans designs your custom waterfront home. Same rigor. Same license. Every time.",
    metric: "200+ units engineered in 2025",
    gradientFrom: "from-navy/70",
    gradientTo: "to-navy-600/50",
  },
  {
    imagePosition: "right" as const,
    eyebrow: "CONSOLIDATION",
    heading: "Four Consultants. Replaced by One.",
    body: "Structural. Architectural. Electrical. Plumbing. Most owners coordinate three or four firms. CDN delivers all four disciplines with a single point of accountability \u2014 fewer handoffs, faster permits.",
    metric: "4 disciplines under one roof",
    gradientFrom: "from-navy-600/60",
    gradientTo: "to-blue-400/30",
  },
  {
    imagePosition: "left" as const,
    eyebrow: "LOCAL EXPERTISE",
    heading: "We Build Where You Build.",
    body: "HVHZ wind loads. Flood zone compliance. FBC 8th Edition. We live in the same regulatory environment as your project \u2014 which means cleaner submissions and fewer review cycles.",
    metric: "Fewer plan-review cycles",
    gradientFrom: "from-blue-600/50",
    gradientTo: "to-navy/60",
  },
];

export function WhyCDN() {
  return (
    <section
      id="why-cdn"
      aria-labelledby="why-cdn-heading"
      className="bg-white py-space-12 md:py-space-16 lg:py-space-20"
    >
      <div className="max-w-container-lg mx-auto px-4 md:px-6">
        <SectionHeader
          id="why-cdn-heading"
          eyebrow="WHY CDN ENGINEERING"
          heading="What Others Split Up, We Own."
          subheading="Three reasons builders and homeowners choose CDN over the next firm on the list."
        />

        <div className="flex flex-col gap-10 md:gap-space-12 lg:gap-space-16">
          {ROWS.map((row) => (
            <ValueRow key={row.eyebrow} {...row} />
          ))}
        </div>
      </div>
    </section>
  );
}
