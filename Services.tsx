"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";
import { Card } from "@/components/ui/card";
import { services } from "@/data/services";

export function Services() {
  return (
    <section id="servicos" className="relative bg-[#FFF9E5] pt-16 sm:pt-20 pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <span className="font-display font-bold text-brand-blue text-sm uppercase tracking-wide">
            O que fazemos
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-ink mt-2">
            Nossos Serviços
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <ScrollReveal key={service.id} delay={i * 0.08}>
                <Card className="p-6 h-full hover:-translate-y-2 hover:shadow-soft transition-all duration-300">
                  <div className="h-14 w-14 rounded-2xl bg-brand-blue flex items-center justify-center mb-5">
                    <Icon className="h-7 w-7 text-white" />
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-brand-ink mb-2">
                    {service.title}
                  </h3>
                  <p className="font-body text-sm text-brand-ink-soft leading-relaxed">
                    {service.description}
                  </p>
                </Card>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <SectionDivider color="#FFFFFF" className="mt-16" />
    </section>
  );
}
