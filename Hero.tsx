"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FloatingDecor } from "@/components/FloatingDecor";
import { SectionDivider } from "@/components/SectionDivider";
import { siteConfig } from "@/lib/config";
import { getWhatsappUrl } from "@/lib/utils";

export function Hero() {
  return (
    <section
      id="topo"
      className="relative overflow-hidden bg-gradient-to-b from-brand-blue-light via-white to-white pt-28 sm:pt-32"
    >
      <FloatingDecor />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 items-center pb-16 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="text-center lg:text-left"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-yellow/90 px-4 py-1.5 font-display font-bold text-xs sm:text-sm text-brand-ink mb-5">
              <Sparkles className="h-4 w-4" />
              Especialistas em corte infantil no Sudoeste
            </span>

            <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-brand-ink leading-[1.08] mb-5">
              {siteConfig.tagline}
            </h1>

            <p className="font-body text-lg sm:text-xl text-brand-ink-soft max-w-xl mx-auto lg:mx-0 mb-8 leading-relaxed">
              Transformamos o momento do corte em uma experiência divertida,
              segura e inesquecível.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <a href={getWhatsappUrl()} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto">
                <Button variant="whatsapp" size="lg" className="w-full sm:w-auto">
                  <MessageCircle className="h-5 w-5" />
                  Agendar pelo WhatsApp
                </Button>
              </a>
              <a href="#espaco" className="w-full sm:w-auto">
                <Button variant="secondary" size="lg" className="w-full sm:w-auto">
                  Conhecer o Espaço
                </Button>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
            className="relative"
          >
            <div className="relative rounded-blob overflow-hidden shadow-soft border-8 border-white aspect-[4/3]">
              <Image
                src={siteConfig.images.hero}
                alt="Ambiente colorido e divertido do salão Super Kids"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <motion.div
              className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-soft px-5 py-3 border-2 border-brand-yellow hidden sm:block"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <p className="font-display font-extrabold text-brand-ink text-sm">⭐ 5.0 de avaliação</p>
              <p className="font-body text-xs text-brand-ink-soft">por centenas de famílias</p>
            </motion.div>
          </motion.div>
        </div>
      </div>

      <SectionDivider color="#FFFFFF" />
    </section>
  );
}
