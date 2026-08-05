"use client";

import { CheckCircle2 } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";

const highlights = [
  "Ambiente 100% infantil",
  "Profissionais especializados",
  "Atendimento humanizado",
  "Ambiente confortável",
  "Muito carinho",
];

export function About() {
  return (
    <section id="sobre" className="relative bg-white pt-4 pb-16 sm:pb-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <span className="font-display font-bold text-brand-blue text-sm uppercase tracking-wide">
            Quem somos
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-ink mt-2 mb-6">
            Bem-vindo à Super Kids
          </h2>
          <p className="font-body text-lg text-brand-ink-soft leading-relaxed max-w-3xl mx-auto mb-10">
            A Super Kids é um salão especializado exclusivamente em cortes
            infantis, criado para tornar o momento do corte de cabelo leve,
            divertido e livre de choro. Cada detalhe do nosso espaço foi
            pensado para acolher as crianças e deixar os pais tranquilos.
          </p>
        </ScrollReveal>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 sm:gap-6">
          {highlights.map((item, i) => (
            <ScrollReveal key={item} delay={i * 0.08}>
              <div className="flex flex-col items-center gap-2.5 rounded-2xl bg-brand-blue-light/60 py-6 px-3 h-full">
                <CheckCircle2 className="h-7 w-7 text-brand-blue" />
                <span className="font-display font-bold text-sm text-brand-ink leading-tight">
                  {item}
                </span>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <SectionDivider color="#EAF7FF" className="mt-16" />
    </section>
  );
}
