"use client";

import Image from "next/image";
import { Gift } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { getWhatsappUrl } from "@/lib/utils";

export function LoyaltyCard() {
  return (
    <section className="relative bg-white pt-16 sm:pt-20 pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center bg-brand-red rounded-blob p-8 sm:p-12 overflow-hidden relative">
          <div className="absolute -top-8 -right-8 h-32 w-32 rounded-full bg-white/10" aria-hidden="true" />

          <ScrollReveal direction="left">
            <div className="relative rounded-2xl overflow-hidden shadow-soft aspect-[16/10] rotate-[-3deg]">
              <Image
                src={siteConfig.images.loyaltyCard}
                alt="Cartão Fidelidade Super Kids"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow px-4 py-1.5 font-display font-bold text-xs text-brand-ink mb-4">
              <Gift className="h-4 w-4" />
              Cartão Fidelidade
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-4 leading-tight">
              A cada corte, seu filho fica mais perto de um presente!
            </h2>
            <p className="font-body text-white/90 text-lg leading-relaxed mb-7">
              Participe do nosso cartão fidelidade e garanta cortes e mimos
              especiais ao longo do ano. Simples, divertido e recompensador
              para toda a família.
            </p>
            <a href={getWhatsappUrl("Olá! Quero saber mais sobre o Cartão Fidelidade da Super Kids.")} target="_blank" rel="noopener noreferrer">
              <Button variant="yellow" size="lg">
                Saiba mais
              </Button>
            </a>
          </ScrollReveal>
        </div>
      </div>

      <SectionDivider color="#EAF7FF" className="mt-16" />
    </section>
  );
}
