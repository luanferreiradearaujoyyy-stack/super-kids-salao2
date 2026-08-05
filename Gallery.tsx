"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, Expand } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";
import { galleryImages } from "@/data/gallery";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

export function Gallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  useLockBodyScroll(activeIndex !== null);

  const close = () => setActiveIndex(null);
  const next = () =>
    setActiveIndex((i) => (i === null ? null : (i + 1) % galleryImages.length));
  const prev = () =>
    setActiveIndex((i) =>
      i === null ? null : (i - 1 + galleryImages.length) % galleryImages.length
    );

  return (
    <section id="espaco" className="relative bg-brand-blue-light/60 pt-16 sm:pt-20 pb-16 sm:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <span className="font-display font-bold text-brand-blue text-sm uppercase tracking-wide">
            Conheça o espaço
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-ink mt-2">
            Nosso Espaço
          </h2>
        </ScrollReveal>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {galleryImages.map((image, index) => (
            <ScrollReveal key={image.id} delay={(index % 3) * 0.08}>
              <button
                onClick={() => setActiveIndex(index)}
                className="group relative block w-full aspect-square rounded-2xl overflow-hidden shadow-card border-4 border-white focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand-blue/40"
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-brand-ink/0 group-hover:bg-brand-ink/30 transition-colors flex items-center justify-center">
                  <Expand className="h-7 w-7 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </button>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-brand-ink/90 flex items-center justify-center p-4"
            onClick={close}
            role="dialog"
            aria-modal="true"
            aria-label="Visualização ampliada da foto"
          >
            <button
              onClick={close}
              aria-label="Fechar"
              className="absolute top-5 right-5 h-11 w-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <X className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              aria-label="Foto anterior"
              className="absolute left-3 sm:left-6 h-11 w-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              aria-label="Próxima foto"
              className="absolute right-3 sm:right-6 h-11 w-11 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white"
            >
              <ChevronRight className="h-6 w-6" />
            </button>

            <motion.div
              key={activeIndex}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl aspect-[4/3] rounded-2xl overflow-hidden"
            >
              <Image
                src={galleryImages[activeIndex].src}
                alt={galleryImages[activeIndex].alt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <SectionDivider color="#FFFFFF" className="mt-16" />
    </section>
  );
}
