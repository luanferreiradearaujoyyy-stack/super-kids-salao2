/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    // Adicione aqui os domínios de onde as imagens reais serão carregadas
    // (ex: CDN, Cloudinary, etc.) quando as fotos reais forem adicionadas.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
    ],
    formats: ["image/avif", "image/webp"],
    // Necessário para o next/image poder servir o logo e o favicon em SVG
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
  compress: true,
};

export default nextConfig;
