"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { getWhatsappUrl, cn } from "@/lib/utils";

const navLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Espaço", href: "#espaco" },
  { label: "Equipe", href: "#equipe" },
  { label: "Serviços", href: "#servicos" },
  { label: "Depoimentos", href: "#depoimentos" },
  { label: "FAQ", href: "#faq" },
  { label: "Localização", href: "#localizacao" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-40 transition-all duration-300",
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-soft py-2"
          : "bg-transparent py-4"
      )}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#topo" className="flex items-center gap-2 shrink-0">
          <Image
            src={siteConfig.images.logo}
            alt={siteConfig.name}
            width={180}
            height={52}
            priority
            className="h-10 w-auto sm:h-12"
          />
        </a>

        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body font-semibold text-brand-ink hover:text-brand-blue-dark transition-colors text-sm"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a href={getWhatsappUrl()} target="_blank" rel="noopener noreferrer">
            <Button variant="whatsapp" size="sm">
              Agendar pelo WhatsApp
            </Button>
          </a>
        </div>

        <button
          className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full bg-brand-blue-light text-brand-blue-dark"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden mx-4 mt-3 rounded-2xl bg-white shadow-soft border-2 border-brand-blue/10 p-4">
          <nav className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-body font-semibold text-brand-ink hover:text-brand-blue-dark py-2.5 px-2 rounded-lg hover:bg-brand-blue-light transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href={getWhatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2"
            >
              <Button variant="whatsapp" className="w-full">
                Agendar pelo WhatsApp
              </Button>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
