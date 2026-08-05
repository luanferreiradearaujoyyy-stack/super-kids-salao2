"use client";

import { useEffect } from "react";

/**
 * Trava o scroll do <body> enquanto `locked` for true.
 * Usado pelo lightbox da seção "Nosso Espaço" para impedir que a página
 * role por trás do modal aberto.
 */
export function useLockBodyScroll(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = original;
    };
  }, [locked]);
}
