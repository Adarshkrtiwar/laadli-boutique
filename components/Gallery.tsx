"use client";

import { useEffect, useRef, useState } from "react";
import type { Collection, Design } from "@/content/site";
import { waLink } from "@/lib/links";
import { Fmt, Icon, Photo } from "./ui";

type Open = { title: string; items: Design[]; index: number; message: (d: Design) => string };

/* ---------- Full-screen gallery with thumbnails and WhatsApp enquiry ---------- */
function Lightbox({ open, setOpen }: { open: Open; setOpen: (o: Open | null) => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const touchX = useRef<number | null>(null);
  const { title, items, index, message } = open;
  const item = items[index];
  const go = (n: number) => setOpen({ ...open, index: (index + n + items.length) % items.length });

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  const navBtn = "grid size-12 shrink-0 cursor-pointer place-items-center rounded-full border border-gold/50 text-ivory";

  return (
    <dialog
      ref={ref}
      aria-labelledby="lb-title"
      onClose={() => setOpen(null)}
      onKeyDown={(e) => {
        if (e.key === "ArrowLeft") go(-1);
        if (e.key === "ArrowRight") go(1);
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
      }}
      className="on-dark m-0 h-full max-h-full w-full max-w-full bg-wine-deep p-0 text-ivory backdrop:bg-black/80"
    >
      <div className="mx-auto grid h-full max-w-[620px] grid-rows-[auto_minmax(0,1fr)_auto_auto_auto] gap-2.5 px-4 pb-[calc(16px+env(safe-area-inset-bottom))] pt-2">
        <div className="flex items-center justify-between">
          <h2 id="lb-title" className="!text-[1.7rem] italic !text-ivory">{title}</h2>
          <button type="button" autoFocus aria-label="Close gallery" onClick={() => ref.current?.close()} className={`${navBtn} !border-transparent`}>
            <Icon name="close" />
          </button>
        </div>

        <div className="grid min-h-0 grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2">
          <button type="button" aria-label="Previous design" onClick={() => go(-1)} className={navBtn}>
            <Icon name="arrow" className="size-5 rotate-180" />
          </button>
          <Photo key={item.src} src={item.src} alt={item.name} contain sizes="(min-width: 620px) 500px, 75vw" className="h-full" />
          <button type="button" aria-label="Next design" onClick={() => go(1)} className={navBtn}>
            <Icon name="arrow" />
          </button>
        </div>

        <p aria-live="polite" className="text-center font-serif text-[1.3rem] font-medium">
          <Fmt text={item.name} />
          <span className="ml-2 font-sans text-[0.8rem] font-normal tracking-widest text-gold-soft">
            {index + 1} / {items.length}
          </span>
        </p>

        <div className="flex justify-center gap-2 overflow-x-auto p-1">
          {items.map((it, i) => (
            <button
              key={it.src}
              type="button"
              aria-label={`Show ${it.name}`}
              aria-current={i === index}
              onClick={() => setOpen({ ...open, index: i })}
              className={`w-14 shrink-0 cursor-pointer border ${i === index ? "border-gold" : "border-transparent opacity-60"}`}
            >
              <Photo src={it.src} alt="" sizes="56px" className="aspect-square" />
            </button>
          ))}
        </div>

        <a href={waLink(message(item))} target="_blank" rel="noopener" className="btn btn-gold w-full">
          <Icon name="wa" />
          Enquire on WhatsApp
        </a>
      </div>
    </dialog>
  );
}

/* ---------- Collections: each card opens its gallery ---------- */
export function CollectionsGrid({ collections }: { collections: Collection[] }) {
  const [open, setOpen] = useState<Open | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 items-start gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-11">
        {collections.map((c) => (
          <button
            key={c.name}
            type="button"
            className="reveal group block w-full cursor-pointer text-center"
            onClick={() =>
              setOpen({
                title: c.name,
                items: c.designs,
                index: 0,
                message: (d) =>
                  `Namaste! I am interested in "${d.name}" from your ${c.name} collection. Please share the details and price.`,
              })
            }
          >
            <span className="arch-frame p-1.5">
              <Photo src={c.designs[0].src} alt={`${c.name} by Laadli Boutique`} className="arch aspect-[3/4]" />
            </span>
            <span className="mt-3.5 block font-serif text-[1.45rem] font-medium leading-tight text-wine">{c.name}</span>
            <span className="mt-1 block text-[0.86rem] text-muted">{c.blurb}</span>
            <span className="mt-2 inline-block border-b border-gold pb-0.5 text-[0.7rem] font-medium uppercase tracking-[0.2em] text-wine">
              View designs
            </span>
          </button>
        ))}
      </div>
      {open && <Lightbox open={open} setOpen={setOpen} />}
    </>
  );
}

/* ---------- Customers in our outfits ---------- */
export function CustomerGrid({ customers }: { customers: Design[] }) {
  const [open, setOpen] = useState<Open | null>(null);
  return (
    <>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-[18px]">
        {customers.map((c, i) => (
          <button
            key={c.src}
            type="button"
            aria-label={`Open ${c.name}`}
            className="reveal group block w-full cursor-pointer"
            onClick={() =>
              setOpen({
                title: "Our Laadlis",
                items: customers,
                index: i,
                message: (d) =>
                  `Namaste! I saw "${d.name}" in your customer gallery and would like something similar. Please share the details and price.`,
              })
            }
          >
            <Photo
              src={c.src}
              alt="Customer wearing an outfit by Laadli Boutique"
              className={`aspect-[4/5] ${i % 3 === 0 ? "arch" : ""}`}
            />
          </button>
        ))}
      </div>
      {open && <Lightbox open={open} setOpen={setOpen} />}
    </>
  );
}
