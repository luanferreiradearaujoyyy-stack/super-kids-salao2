"use client";

import { motion } from "framer-motion";
import { MessageCircle, Star, Sparkles } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { getWhatsappUrl } from "@/lib/utils";

export function FinalCTA() {
  return (
    <section className="relative bg-brand-red overflow-hidden py-16 sm:py-20">
      <div className="absolute inset-0 opacity-15" aria-hidden="true">
        <Star className="absolute top-8 left-[10%] h-8 w-8 text-white fill-white animate-float" />
        <Sparkles className="absolute bottom-10 right-[14%] h-10 w-10 text-white animate-wiggle" />
        <Star className="absolute bottom-16 left-[25%] h-5 w-5 text-white fill-white animate-float-slow" />
        <Sparkles className="absolute top-14 right-[22%] h-6 w-6 text-white animate-float" />
      </div>

      <div className="relative mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 text-center">
        <ScrollReveal>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-white mb-5 leading-tight">
            Agende agora mesmo o horário do seu pequeno.
          </h2>
          <p className="font-body text-white/90 text-lg mb-9">
            Poucos cliques e o corte mais divertido do Sudoeste está marcado.
          </p>

          <motion.a
            href={getWhatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
            animate={{ scale: [1, 1.04, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Button variant="yellow" size="lg" className="text-lg sm:text-xl h-16 sm:h-20 px-10 sm:px-14">
              <MessageCircle className="h-6 w-6 sm:h-7 sm:w-7" />
              Agendar pelo WhatsApp
            </Button>
          </motion.a>
        </ScrollReveal>
      </div>
    </section>
  );
}
