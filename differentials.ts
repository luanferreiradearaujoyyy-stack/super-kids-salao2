import { Heart, GraduationCap, PartyPopper, CalendarCheck, ShieldCheck, Sparkles } from "lucide-react";
import type { Differential } from "@/types";

export const differentials: Differential[] = [
  {
    id: "atendimento-humanizado",
    title: "Atendimento Humanizado",
    description: "Cada criança é tratada com paciência, carinho e atenção individual, do início ao fim.",
    icon: Heart,
  },
  {
    id: "especialistas-criancas",
    title: "Especialistas em Crianças",
    description: "Profissionais treinados especificamente para lidar com o universo e o ritmo infantil.",
    icon: GraduationCap,
  },
  {
    id: "ambiente-divertido",
    title: "Ambiente Divertido",
    description: "Espaço colorido, lúdico e pensado nos mínimos detalhes para encantar os pequenos.",
    icon: PartyPopper,
  },
  {
    id: "agendamento-facil",
    title: "Agendamento Fácil",
    description: "Marque o horário do seu filho em poucos segundos, direto pelo WhatsApp.",
    icon: CalendarCheck,
  },
  {
    id: "seguranca",
    title: "Segurança",
    description: "Materiais e processos pensados para o conforto e a segurança de cada criança.",
    icon: ShieldCheck,
  },
  {
    id: "cortes-modernos",
    title: "Cortes Modernos",
    description: "Sempre atualizados com as tendências, sem perder a essência divertida da marca.",
    icon: Sparkles,
  },
];
