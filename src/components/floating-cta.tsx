"use client";

import { useEffect, useState } from "react";

export function FloatingCTA() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    const contact = document.getElementById("contact");
    if (!hero || !contact) return;

    let heroOut = false;
    let contactIn = false;

    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        heroOut = !entry.isIntersecting;
        setVisible(heroOut && !contactIn);
      },
      { threshold: 0 }
    );

    const contactObserver = new IntersectionObserver(
      ([entry]) => {
        contactIn = entry.isIntersecting;
        setVisible(heroOut && !contactIn);
      },
      { threshold: 0 }
    );

    heroObserver.observe(hero);
    contactObserver.observe(contact);

    return () => {
      heroObserver.disconnect();
      contactObserver.disconnect();
    };
  }, []);

  return (
    <a
      href="#contact"
      aria-label="Get a Proposal"
      className={`lg:hidden fixed bottom-4 left-4 right-4 z-overlay h-[52px] flex items-center justify-center bg-blue-500 text-white font-semibold text-base rounded-radius-md shadow-lg transition-all duration-300 hover:bg-blue-600 active:bg-blue-600 ${
        visible
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-2 pointer-events-none"
      }`}
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      Get a Proposal &rarr;
    </a>
  );
}
