"use client";

import { useEffect, useState, type FormEvent } from "react";
import { waLink } from "@/lib/links";
import { Icon } from "./ui";

const label = "grid gap-2 text-[0.76rem] font-medium uppercase tracking-[0.18em] text-gold-soft";
const field =
  "min-h-[54px] w-full appearance-none rounded-none bg-ivory px-3.5 py-3 text-[1.05rem] normal-case tracking-normal text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold";

/** Name, service and date. On submit, WhatsApp opens with the message ready to send. */
export function BookingForm({ services }: { services: string[] }) {
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    const now = new Date();
    setMinDate(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const date = new Date(`${data.get("date")}T00:00:00`).toLocaleDateString("en-IN", {
      weekday: "long", day: "numeric", month: "long", year: "numeric",
    });
    const message =
      `Namaste! I am ${String(data.get("name")).trim()}.\n` +
      `I would like to book a fitting at Laadli Boutique.\n` +
      `Service: ${data.get("service")}\n` +
      `Preferred date: ${date}`;
    window.open(waLink(message), "_blank", "noopener");
  }

  return (
    <form onSubmit={onSubmit} className="reveal grid gap-[18px]">
      <label className={label}>
        Your name
        <input type="text" name="name" autoComplete="name" required placeholder="e.g. Priya" className={field} />
      </label>
      <label className={label}>
        Service
        <select name="service" required defaultValue="" className={`${field} bg-[url('data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2012%208%22%3E%3Cpath%20d=%22M1%201l5%205%205-5%22%20fill=%22none%22%20stroke=%22%235b1228%22%20stroke-width=%221.5%22/%3E%3C/svg%3E')] bg-[length:12px] bg-[position:right_16px_center] bg-no-repeat pr-10`}>
          <option value="" disabled>Choose a service</option>
          {services.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className={label}>
        Preferred date
        <input type="date" name="date" required min={minDate} className={field} />
      </label>
      <button type="submit" className="btn btn-gold mt-2 w-full">
        <Icon name="wa" />
        Send on WhatsApp
      </button>
      <p className="text-center text-[0.9rem] text-[#ead9d2]">No signup. We confirm your time on WhatsApp.</p>
    </form>
  );
}
