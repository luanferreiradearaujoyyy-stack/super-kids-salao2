interface SectionDividerProps {
  /** Cor de preenchimento do zigue-zague (deve casar com o fundo da seção SEGUINTE) */
  color?: string;
  /** Inverte o desenho (usado quando o divisor fica no topo em vez da base) */
  flip?: boolean;
  className?: string;
}

/**
 * Divisor de seção em zigue-zague — o elemento-assinatura visual do site.
 * Faz referência direta ao universo da tesoura/corte de cabelo (como o corte
 * "picotado" de uma tesoura zigue-zague), reforçando a identidade do salão
 * em cada transição de seção, em vez de uma onda genérica.
 */
export function SectionDivider({
  color = "#FFFFFF",
  flip = false,
  className = "",
}: SectionDividerProps) {
  // 20 dentes ao longo da largura do viewBox (0-1000)
  const teeth = 20;
  const step = 1000 / teeth;
  let path = `M0,${flip ? 0 : 40} `;
  for (let i = 0; i <= teeth; i++) {
    const x = i * step;
    const y = i % 2 === 0 ? (flip ? 0 : 40) : flip ? 40 : 0;
    path += `L${x},${y} `;
  }
  path += flip ? "L1000,40 L0,40 Z" : "L1000,40 L0,40 Z";

  return (
    <div
      className={`w-full overflow-hidden leading-[0] ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1000 40"
        preserveAspectRatio="none"
        className="w-full h-6 sm:h-10 block"
      >
        <path d={path} fill={color} />
      </svg>
    </div>
  );
}
