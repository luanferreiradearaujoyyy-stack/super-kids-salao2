"use client";

import { motion } from "framer-motion";
import { Star, Sparkle } from "lucide-react";

interface FloatingDecorProps {
  className?: string;
}

/**
 * Camada decorativa com formas orgânicas (blobs), estrelas e confete,
 * usada para dar o clima lúdico e "premium infantil" às seções do site.
 * Puramente decorativo — aria-hidden para não atrapalhar leitores de tela.
 */
export function FloatingDecor({ className = "" }: FloatingDecorProps) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <motion.div
        className="absolute -top-10 -left-10 h-40 w-40 rounded-full bg-brand-yellow/30 blur-2xl"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-1/3 right-0 h-56 w-56 rounded-full bg-brand-blue/20 blur-3xl"
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <Star className="absolute top-16 right-[18%] h-6 w-6 text-brand-yellow animate-float fill-brand-yellow" />
      <Star className="absolute bottom-24 left-[10%] h-4 w-4 text-brand-red animate-float-slow fill-brand-red" />
      <Sparkle className="absolute top-1/2 left-[6%] h-8 w-8 text-brand-blue animate-wiggle" />
      <Sparkle className="absolute bottom-10 right-[12%] h-5 w-5 text-brand-yellow animate-float fill-brand-yellow" />
    </div>
  );
}
