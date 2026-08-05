"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";
import { testimonials } from "@/data/testimonials";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 5000, stopOnInteraction: false }),
  ]);
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section id="depoimentos" className="relative bg-brand-blue-light/60 pt-16 sm:pt-20 pb-16 sm:pb-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <span className="font-display font-bold text-brand-red text-sm uppercase tracking-wide">
            O que os pais dizem
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-ink mt-2">
            Avaliações
          </h2>
        </ScrollReveal>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {testimonials.map((t) => (
                <div key={t.id} className="flex-[0_0_100%] px-2">
                  <div className="bg-white rounded-xl2 shadow-card p-8 sm:p-10 text-center mx-auto max-w-2xl">
                    <Quote className="h-8 w-8 text-brand-blue/30 mx-auto mb-4" />
                    <div className="flex justify-center gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-brand-yellow text-brand-yellow" />
                      ))}
                    </div>
                    <p className="font-body text-lg text-brand-ink leading-relaxed mb-5">
                      &ldquo;{t.comment}&rdquo;
                    </p>
                    <p className="font-display font-bold text-brand-blue-dark">{t.name}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Depoimento anterior"
            className="hidden sm:flex absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 h-11 w-11 items-center justify-center rounded-full bg-white shadow-card text-brand-blue-dark hover:bg-brand-blue-light transition-colors"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Próximo depoimento"
            className="hidden sm:flex absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 h-11 w-11 items-center justify-center rounded-full bg-white shadow-card text-brand-blue-dark hover:bg-brand-blue-light transition-colors"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <div className="flex justify-center gap-2 mt-8">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => emblaApi?.scrollTo(i)}
              aria-label={`Ir para depoimento ${i + 1}`}
              className={cn(
                "h-2.5 rounded-full transition-all",
                selectedIndex === i ? "w-7 bg-brand-blue" : "w-2.5 bg-brand-blue/25"
              )}
            />
          ))}
        </div>
      </div>

      <SectionDivider color="#FFFFFF" className="mt-16" />
    </section>
  );
}
