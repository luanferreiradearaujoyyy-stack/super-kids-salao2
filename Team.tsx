"use client";

import Image from "next/image";
import { Scissors } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SectionDivider } from "@/components/SectionDivider";
import { Card } from "@/components/ui/card";
import { team } from "@/data/team";

export function Team() {
  return (
    <section id="equipe" className="relative bg-white pt-16 sm:pt-20 pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12">
          <span className="font-display font-bold text-brand-red text-sm uppercase tracking-wide">
            Quem cuida do seu pequeno
          </span>
          <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-brand-ink mt-2">
            Nossa Equipe
          </h2>
        </ScrollReveal>

        <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
          {team.map((member, i) => (
            <ScrollReveal key={member.id} delay={i * 0.1}>
              <Card className="p-5 text-center hover:-translate-y-2 transition-transform duration-300 h-full">
                <div className="relative mx-auto mb-4 h-40 w-40 rounded-full overflow-hidden border-4 border-brand-yellow shadow-card">
                  <Image
                    src={member.photo}
                    alt={member.name}
                    fill
                    sizes="160px"
                    className="object-cover"
                  />
                </div>
                <h3 className="font-display font-extrabold text-xl text-brand-ink flex items-center justify-center gap-2">
                  {member.name}
                  <Scissors className="h-4 w-4 text-brand-blue" />
                </h3>
                <p className="font-body text-brand-ink-soft mt-1">{member.role}</p>
              </Card>
            </ScrollReveal>
          ))}
        </div>
      </div>

      <SectionDivider color="#FFF9E5" className="mt-16" />
    </section>
  );
}
