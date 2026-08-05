import { siteConfig } from "@/lib/config";
import type { GalleryImage } from "@/types";

// As imagens abaixo referenciam os placeholders configurados em lib/config.ts.
// Basta trocar os arquivos em /public/images pelas fotos reais do salão —
// nenhum componente precisa ser alterado.
export const galleryImages: GalleryImage[] = siteConfig.images.gallery.map(
  (src, index) => ({
    id: `galeria-${index + 1}`,
    src,
    alt: `Espaço Super Kids Salão Infantil - foto ${index + 1}`,
  })
);
