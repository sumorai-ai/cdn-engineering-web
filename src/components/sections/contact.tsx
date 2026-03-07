"use client";

import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { cn } from "@/lib/utils";

export function Contact() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-gray-50 py-space-12 md:py-space-16 lg:py-space-20"
    >
      <div
        ref={ref}
        className={cn(
          "max-w-container-lg mx-auto px-4 md:px-6 flex flex-col lg:flex-row gap-8 lg:gap-space-16 transition-all duration-[400ms]",
          isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}
        style={{
          transitionTimingFunction: "cubic-bezier(0.25, 0.1, 0.25, 1)",
        }}
      >
        {/* Left — Info */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          <h2
            id="contact-heading"
            className="text-[24px] leading-[30px] md:text-[28px] md:leading-[36px] lg:text-h1 font-bold text-navy mb-space-4"
          >
            Let&apos;s Engineer Your Next Project.
          </h2>
          <p className="text-base text-gray-600 mb-space-8">
            Tell us about your build. We&apos;ll respond within one business day
            with a custom proposal.
          </p>

          <div className="flex flex-col gap-space-4">
            <a
              href="tel:5613620237"
              className="flex items-center justify-center lg:justify-start gap-space-3 text-[20px] font-semibold text-navy hover:text-blue-500 transition-colors min-h-[56px]"
            >
              <Phone className="w-[18px] h-[18px] text-gray-400 stroke-[1.5]" />
              561.362.0237
            </a>
            <a
              href="mailto:info@cdnengineering.com"
              className="flex items-center justify-center lg:justify-start gap-space-3 text-base text-gray-600 hover:text-blue-500 transition-colors min-h-[48px]"
            >
              <Mail className="w-[18px] h-[18px] text-gray-400 stroke-[1.5]" />
              info@cdnengineering.com
            </a>
            <div className="flex items-start justify-center lg:justify-start gap-space-3 text-[14px] text-gray-600">
              <MapPin className="w-[18px] h-[18px] text-gray-400 stroke-[1.5] flex-shrink-0 mt-0.5" />
              <span>
                6971 N Federal Hwy, Suite 200
                <br />
                Boca Raton, FL 33487
              </span>
            </div>
            <div className="flex items-center justify-center lg:justify-start gap-space-3 text-[14px] text-gray-600">
              <Clock className="w-[18px] h-[18px] text-gray-400 stroke-[1.5]" />
              Mon&ndash;Fri 8:00 AM &ndash; 5:00 PM EST
            </div>
          </div>
        </div>

        {/* Right — Form */}
        <div className="w-full lg:w-1/2">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
