"use client";

import { MessageCircle } from "lucide-react";
import { getWhatsappUrl } from "@/lib/utils";

export function WhatsAppFloatButton() {
  return (
    <a
      href={getWhatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Agendar horário pelo WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-8 sm:right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-soft animate-pulse-ring transition-transform hover:scale-110 active:scale-95"
    >
      <MessageCircle className="h-8 w-8 text-white" strokeWidth={2.25} />
      <span className="sr-only">Fale conosco no WhatsApp</span>
    </a>
  );
}
