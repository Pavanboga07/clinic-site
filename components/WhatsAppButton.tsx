"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl } from "@/constants";

export function WhatsAppButton() {
  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Book via WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-teal-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-teal-900/20 transition-all hover:bg-teal-700 hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-teal-600 focus:ring-offset-2 sm:px-5 sm:py-3.5"
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      <span className="hidden sm:inline">Book via WhatsApp</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
