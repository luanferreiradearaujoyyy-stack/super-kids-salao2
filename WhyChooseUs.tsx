"use client";

import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";
import { differentials } from "@/data/differentials";

export function WhyChooseUs() {
  return (
    <section className="relative bg-brand-blue pt-16 sm:pt-20 pb-16 sm:pb-24 overflow-hidden">
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div className="absolute top-10 left-10 h-32 w-32 rounded-full bg-white blur-2xl" />
        <div className="absolute bottom-10 right-16 h-40 w-40 rounded-full bg-white blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <span className="font-display font-bold text-brand-yellow text-sm uppercase tracking-wide">
            Nossos diferenciais
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mt-2">
            Por Que Escolher a Super Kids
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {differentials.map((item, i) => {
            const Icon = item.icon;
            return (
              <ScrollReveal key={item.id} delay={i * 0.07}>
                <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20 p-6 h-full hover:bg-white/20 transition-colors">
                  <div className="h-12 w-12 rounded-xl bg-brand-yellow flex items-center justify-center mb-4">
                    <Icon className="h-6 w-6 text-brand-ink" />
                  </div>
                  <h3 className="font-display font-extrabold text-lg text-white mb-1.5">
                    {item.title}
                  </h3>
                  <p className="font-body text-sm text-white/80 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <SectionDivider color="#FFFFFF" className="mt-16" />
    </section>
  );
}
