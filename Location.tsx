"use client";

import { MapPin, Phone, MessageCircle, Instagram, Clock } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";
import { Card } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";
import { getWhatsappUrl, getPhoneUrl, cn } from "@/lib/utils";

export function Location() {
  return (
    <section id="localizacao" className="relative bg-brand-blue-light/60 pt-16 sm:pt-20 pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <span className="font-display font-bold text-brand-red text-sm uppercase tracking-wide">
            Venha nos visitar
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-ink mt-2">
            Localização
          </h2>
        </ScrollReveal>

        <div className="grid lg:grid-cols-5 gap-6 sm:gap-8">
          <ScrollReveal direction="left" className="lg:col-span-3">
            <div className="rounded-2xl overflow-hidden shadow-card border-4 border-white h-full min-h-[340px]">
              <iframe
                title={`Mapa - ${siteConfig.name}`}
                src={siteConfig.address.mapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: 340 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full"
              />
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" className="lg:col-span-2">
            <Card className="p-6 sm:p-8 h-full flex flex-col gap-6">
              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-xl bg-brand-blue flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-ink">Endereço</p>
                  <a
                    href={siteConfig.address.mapsLinkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-brand-ink-soft hover:text-brand-blue-dark transition-colors"
                  >
                    {siteConfig.address.line1}
                    <br />
                    {siteConfig.address.neighborhood}, {siteConfig.address.city} -{" "}
                    {siteConfig.address.state}
                    <br />
                    CEP {siteConfig.address.zip}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-xl bg-brand-red flex items-center justify-center shrink-0">
                  <Phone className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-ink">Telefone</p>
                  <a
                    href={getPhoneUrl()}
                    className="font-body text-sm text-brand-ink-soft hover:text-brand-blue-dark transition-colors"
                  >
                    {siteConfig.contact.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-xl bg-[#25D366] flex items-center justify-center shrink-0">
                  <MessageCircle className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-ink">WhatsApp</p>
                  <a
                    href={getWhatsappUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-brand-ink-soft hover:text-brand-blue-dark transition-colors"
                  >
                    Agendar agora
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-11 w-11 rounded-xl bg-brand-yellow flex items-center justify-center shrink-0">
                  <Instagram className="h-5 w-5 text-brand-ink" />
                </div>
                <div>
                  <p className="font-display font-bold text-brand-ink">Instagram</p>
                  <a
                    href={siteConfig.social.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-brand-ink-soft hover:text-brand-blue-dark transition-colors"
                  >
                    {siteConfig.social.instagram.handle}
                  </a>
                </div>
              </div>

              <div className="border-t border-brand-blue/10 pt-5">
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="h-5 w-5 text-brand-blue" />
                  <p className="font-display font-bold text-brand-ink">Horário de Funcionamento</p>
                </div>
                <ul className="space-y-1.5">
                  {siteConfig.hours.map((h) => (
                    <li
                      key={h.day}
                      className="flex items-center justify-between font-body text-sm"
                    >
                      <span className="text-brand-ink-soft">{h.day}</span>
                      <span
                        className={cn(
                          "font-semibold",
                          h.closed ? "text-brand-red" : "text-brand-ink"
                        )}
                      >
                        {h.time}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </ScrollReveal>
        </div>
      </div>

      <SectionDivider color="#FF3B30" className="mt-16" />
    </section>
  );
}
