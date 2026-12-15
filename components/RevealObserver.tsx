"use client";

import { useEffect } from "react";

/**
 * Slow fade-and-rise for every element with class "reveal" as it scrolls into view.
 * Content is visible by default; it is only hidden once this script is running,
 * so nothing can stay invisible if JavaScript is slow or blocked.
 */
export function RevealObserver() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const items = Array.from(document.querySelectorAll(".reveal"));

    // Anything already on screen stays as it is.
    const vh = window.innerHeight;
    items.forEach((el) => {
      if (el.getBoundingClientRect().top < vh) el.classList.add("in");
    });
    document.documentElement.classList.add("reveal-on");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );
    items.forEach((el) => !el.classList.contains("in") && io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
