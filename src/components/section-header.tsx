import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  eyebrow: string;
  eyebrowColor?: "blue" | "gold";
  heading: string;
  subheading?: string;
  align?: "center" | "left";
  id?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowColor = "blue",
  heading,
  subheading,
  align = "center",
  id,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col mb-space-10",
        align === "center" && "items-center text-center",
        align === "left" && "items-start text-left"
      )}
    >
      <p
        className={cn(
          "text-small font-semibold uppercase tracking-[1.5px] mb-space-3",
          eyebrowColor === "blue" && "text-blue-500",
          eyebrowColor === "gold" && "text-gold"
        )}
      >
        {eyebrow}
      </p>
      <h2
        id={id}
        className="text-h2 md:text-[36px] md:leading-[42px] lg:text-h1 font-bold text-navy mb-space-4 text-balance"
      >
        {heading}
      </h2>
      {subheading && (
        <p className="text-body text-gray-600 max-w-[560px]">{subheading}</p>
      )}
    </div>
  );
}
