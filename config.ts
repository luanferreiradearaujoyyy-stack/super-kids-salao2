/**
 * ============================================================================
 * ARQUIVO CENTRAL DE CONFIGURAÇÃO — SUPER KIDS SALÃO INFANTIL
 * ============================================================================
 * Todas as informações de contato, endereço, redes sociais, mapa e horário
 * de funcionamento do site ficam concentradas aqui.
 *
 * Para atualizar qualquer dado do site (telefone, endereço, Instagram,
 * horário, imagens padrão, etc.) basta editar este arquivo — nenhum outro
 * componente precisa ser tocado.
 * ============================================================================
 */

export const siteConfig = {
  name: "Super Kids Salão Infantil",
  shortName: "Super Kids",
  tagline: "O corte de cabelo que as crianças adoram!",
  description:
    "Salão de corte de cabelo especializado em crianças no Sudoeste, Brasília - DF. Ambiente divertido, seguro e profissionais especializados em atendimento infantil.",
  url: "https://www.superkidssalaoinfantil.com.br", // atualizar com o domínio real quando publicado

  // ---------------------------------------------------------------------------
  // CONTATO
  // ---------------------------------------------------------------------------
  contact: {
    phoneDisplay: "(61) 3542-8208",
    phoneRaw: "556135428208", // formato internacional, usado para links tel:/whatsapp
    whatsappNumber: "556135428208",
    whatsappDefaultMessage:
      "Olá! Gostaria de agendar um horário para corte infantil na Super Kids.",
    email: "contato@superkidssalaoinfantil.com.br", // atualizar quando houver e-mail oficial
  },

  // ---------------------------------------------------------------------------
  // ENDEREÇO
  // ---------------------------------------------------------------------------
  address: {
    line1: "CLSW 101 Bloco A, Loja 32",
    neighborhood: "Sudoeste",
    city: "Brasília",
    state: "DF",
    zip: "70670-511",
    country: "Brasil",
    countryCode: "BR",
    full: "CLSW 101 Bloco A, Loja 32, Sudoeste, Brasília - DF, CEP 70670-511",
    // Coordenadas aproximadas do Sudoeste/Brasília - ajustar para o ponto exato quando disponível
    lat: -15.8038,
    lng: -47.9346,
    // URL de embed do Google Maps apontando para o endereço configurado acima
    mapsEmbedUrl:
      "https://www.google.com/maps?q=CLSW+101+Bloco+A+Loja+32,+Sudoeste,+Bras%C3%ADlia+-+DF,+70670-511&output=embed",
    // Link "abrir no Google Maps" (app ou navegador)
    mapsLinkUrl:
      "https://www.google.com/maps/search/?api=1&query=CLSW+101+Bloco+A+Loja+32,+Sudoeste,+Bras%C3%ADlia+-+DF,+70670-511",
  },

  // ---------------------------------------------------------------------------
  // HORÁRIO DE FUNCIONAMENTO
  // Edite os horários abaixo conforme necessário — a seção de horário no site
  // é gerada automaticamente a partir desta lista.
  // ---------------------------------------------------------------------------
  hours: [
    { day: "Segunda-feira", time: "09:00 – 19:00", closed: false },
    { day: "Terça-feira", time: "09:00 – 19:00", closed: false },
    { day: "Quarta-feira", time: "09:00 – 19:00", closed: false },
    { day: "Quinta-feira", time: "09:00 – 19:00", closed: false },
    { day: "Sexta-feira", time: "09:00 – 19:00", closed: false },
    { day: "Sábado", time: "09:00 – 18:00", closed: false },
    { day: "Domingo", time: "Fechado", closed: true },
  ],

  // ---------------------------------------------------------------------------
  // REDES SOCIAIS
  // ---------------------------------------------------------------------------
  social: {
    instagram: {
      handle: "@superkidssalaoinfantil", // ajustar para o @ real do Instagram
      url: "https://www.instagram.com/superkidssalaoinfantil",
    },
    facebook: {
      url: "", // preencher se houver
    },
  },

  // ---------------------------------------------------------------------------
  // IMAGENS PADRÃO (placeholders — substituir pelas fotos reais em /public/images)
  // ---------------------------------------------------------------------------
  images: {
    logo: "/images/logo.svg",
    favicon: "/favicon.svg",
    hero: "/images/hero-salao.jpg",
    ogImage: "/images/og-cover.jpg",
    loyaltyCard: "/images/cartao-fidelidade.jpg",
    gallery: [
      "/images/galeria-1.jpg",
      "/images/galeria-2.jpg",
      "/images/galeria-3.jpg",
      "/images/galeria-4.jpg",
      "/images/galeria-5.jpg",
      "/images/galeria-6.jpg",
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
