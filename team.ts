import type { TeamMember } from "@/types";

// Substitua "photo" pelo caminho da foto real de cada profissional
// (ex: "/images/equipe/tio-ed.jpg") quando estiverem disponíveis.
export const team: TeamMember[] = [
  {
    id: "tio-ed",
    name: "Tio Ed",
    role: "Especialista em corte infantil",
    photo: "/images/equipe/tio-ed.jpg",
  },
  {
    id: "tio-augusto",
    name: "Tio Augusto",
    role: "Especialista em corte infantil",
    photo: "/images/equipe/tio-augusto.jpg",
  },
  {
    id: "tio-ale",
    name: "Tio Alê",
    role: "Especialista em corte infantil",
    photo: "/images/equipe/tio-ale.jpg",
  },
];
