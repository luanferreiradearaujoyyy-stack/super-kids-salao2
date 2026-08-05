import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { siteConfig } from "./config";

/**
 * Combina classes do Tailwind de forma segura, resolvendo conflitos
 * (ex: "p-2" vs "p-4") assim como o utilitário usado pelo shadcn/ui.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Gera a URL do WhatsApp com o número e a mensagem pré-preenchida
 * definidos em lib/config.ts. Usada em todos os botões "Agendar".
 */
export function getWhatsappUrl(customMessage?: string) {
  const message = customMessage ?? siteConfig.contact.whatsappDefaultMessage;
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.contact.whatsappNumber}?text=${encodedMessage}`;
}

/**
 * Formata o link de telefone para uso em <a href="tel:...">.
 */
export function getPhoneUrl() {
  return `tel:+${siteConfig.contact.phoneRaw}`;
}
