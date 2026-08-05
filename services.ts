import { Baby, Scissors, Zap, User } from "lucide-react";
import type { Service } from "@/types";

export const services: Service[] = [
  {
    id: "primeiro-corte",
    title: "Primeiro Corte",
    description:
      "Um momento único e emocionante, feito com todo o cuidado para ser leve, tranquilo e inesquecível para a família.",
    icon: Baby,
  },
  {
    id: "corte-infantil",
    title: "Corte Infantil",
    description:
      "Cortes modernos e divertidos, pensados especialmente para o estilo e a personalidade de cada criança.",
    icon: Scissors,
  },
  {
    id: "corte-radical",
    title: "Corte Radical",
    description:
      "Para quem gosta de ousar! Desenhos, degradês e estilos diferenciados com muita criatividade.",
    icon: Zap,
  },
  {
    id: "corte-tradicional",
    title: "Corte Tradicional",
    description:
      "Cortes clássicos e bem feitos, com o padrão de qualidade e capricho Super Kids em cada detalhe.",
    icon: User,
  },
];
