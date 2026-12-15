"use client";

import { useEffect, useState } from "react";
import { BOOK_MESSAGE } from "@/lib/links";
import { Icon, WaLink } from "./ui";

const links = [
  ["#collections", "Collections"],
  ["#stitching", "Custom Stitching"],
  ["#prices", "Prices"],
  ["#about", "About"],
  ["#reviews", "Reviews"],
  ["#visit", "Visit Us"],
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#top"
      aria-label="Laadli Boutique, home"
      className={`inline-flex min-h-12 flex-col justify-center leading-none no-underline ${light ? "text-ivory" : "text-wine"}`}
    >
      <span className="font-serif text-[1.85rem] font-semibold italic leading-none">Laadli</span>
      <span className={`mt-[3px] pl-0.5 text-[0.56rem] uppercase tracking-[0.44em] ${light ? "text-gold" : ""}`}>Boutique</span>
    </a>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header id="top" className="sticky top-0 z-50 border-b border-line bg-ivory/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-3 lg:h-[78px]">
        <Logo />

        <nav
          id="nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col border-b border-line bg-ivory px-5 pb-4 pt-2
            nav:static nav:flex nav:flex-row nav:gap-[30px] nav:border-0 nav:bg-transparent nav:p-0`}
        >
          {links.map(([href, label]) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex min-h-[52px] items-center border-b border-gold/25 font-serif text-2xl font-medium text-wine no-underline last:border-0
                nav:min-h-12 nav:whitespace-nowrap nav:border-0 nav:font-sans nav:text-[0.78rem] nav:uppercase nav:tracking-[0.18em] nav:underline-offset-8 nav:decoration-gold nav:hover:underline"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <WaLink message={BOOK_MESSAGE} className="btn btn-wine !min-h-12 whitespace-nowrap !px-4 !py-2 !text-[0.76rem] !tracking-[0.12em]">
            <Icon name="wa" />
            <span>
              Book<span className="hidden md:inline"> on WhatsApp</span>
            </span>
          </WaLink>
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="nav"
            onClick={() => setOpen(!open)}
            className="grid size-12 cursor-pointer place-content-center gap-[7px] nav:hidden"
          >
            <span className={`block h-[1.5px] w-6 bg-wine transition-transform duration-300 ${open ? "translate-y-[4.25px] rotate-45" : ""}`} />
            <span className={`block h-[1.5px] w-6 bg-wine transition-transform duration-300 ${open ? "-translate-y-[4.25px] -rotate-45" : ""}`} />
          </button>
        </div>
      </div>
    </header>
  );
}
