import Image from "next/image";
import { Instagram, Phone, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";
import { getWhatsappUrl, getPhoneUrl } from "@/lib/utils";

const quickLinks = [
  { label: "Sobre", href: "#sobre" },
  { label: "Nosso Espaço", href: "#espaco" },
  { label: "Nossa Equipe", href: "#equipe" },
  { label: "Serviços", href: "#servicos" },
  { label: "FAQ", href: "#faq" },
  { label: "Localização", href: "#localizacao" },
];

export function Footer() {
  return (
    <footer className="bg-brand-ink text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src={siteConfig.images.logo}
              alt={siteConfig.name}
              width={180}
              height={52}
              className="h-11 w-auto brightness-0 invert mb-4"
            />
            <p className="text-white/70 font-body text-sm leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4">Links Rápidos</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-white/70 hover:text-brand-yellow transition-colors text-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4">Contato</h3>
            <ul className="space-y-3 font-body text-sm text-white/70">
              <li className="flex items-start gap-2.5">
                <Phone className="h-4 w-4 mt-0.5 text-brand-yellow shrink-0" />
                <a href={getPhoneUrl()} className="hover:text-brand-yellow transition-colors">
                  {siteConfig.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle className="h-4 w-4 mt-0.5 text-brand-yellow shrink-0" />
                <a
                  href={getWhatsappUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brand-yellow transition-colors"
                >
                  WhatsApp
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 mt-0.5 text-brand-yellow shrink-0" />
                <span>{siteConfig.address.full}</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display font-bold text-lg mb-4">Redes Sociais</h3>
            <a
              href={siteConfig.social.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors px-4 py-2.5 font-body text-sm font-semibold"
            >
              <Instagram className="h-4 w-4 text-brand-yellow" />
              {siteConfig.social.instagram.handle}
            </a>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-body text-xs text-white/50 text-center sm:text-left">
            © {new Date().getFullYear()} {siteConfig.name}. Todos os direitos reservados.
          </p>
          <p className="font-body text-xs text-white/50">
            {siteConfig.address.neighborhood}, {siteConfig.address.city} - {siteConfig.address.state}
          </p>
        </div>
      </div>
    </footer>
  );
}
