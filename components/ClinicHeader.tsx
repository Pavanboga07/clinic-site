"use client";

import Link from "next/link";
import { useState } from "react";
import { Calendar, Menu, Phone, X } from "lucide-react";
import { BrandLogo } from "@/components/BrandLogo";
import { CLINIC_INFO } from "@/constants";

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Doctors", href: "#doctors" },
  { label: "Hours", href: "#hours" },
  { label: "Book Visit", href: "#book" },
];

export function ClinicHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/95 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-4 sm:h-20">
        <Link href="/" className="shrink-0" onClick={() => setOpen(false)}>
          <BrandLogo />
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-teal-700"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/admin"
            className="text-sm font-medium text-slate-500 transition-colors hover:text-slate-900"
          >
            Clinic Desk
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={CLINIC_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition-colors hover:text-teal-700"
          >
            <Phone className="h-4 w-4 text-teal-600" />
            <span className="hidden lg:inline">{CLINIC_INFO.phoneDisplay}</span>
          </a>
          <a
            href="#book"
            className="inline-flex items-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-teal-700"
          >
            <Calendar className="h-4 w-4" />
            Book Now
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 text-slate-700 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container flex flex-col gap-1 py-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-700"
              >
                {item.label}
              </a>
            ))}
            <Link
              href="/admin"
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-50"
            >
              Clinic Desk
            </Link>
            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
              >
                <Phone className="h-4 w-4 text-teal-600" />
                {CLINIC_INFO.phoneDisplay}
              </a>
              <a
                href="#book"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white"
              >
                <Calendar className="h-4 w-4" />
                Book Appointment
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
