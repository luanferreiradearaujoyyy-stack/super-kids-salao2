# Super Kids Salão Infantil — Site Institucional

Site institucional premium para a **Super Kids Salão Infantil**, salão de
corte de cabelo infantil localizado no Sudoeste, Brasília - DF.

Construído com **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS**,
**Framer Motion**, **Lucide React** e componentes no estilo **shadcn/ui**.

---

## 🚀 Como rodar o projeto

```bash
# 1. Instalar dependências
npm install

# 2. Rodar em modo desenvolvimento
npm run dev

# 3. Abrir no navegador
http://localhost:3000
```

Para gerar a versão de produção:

```bash
npm run build
npm run start
```

---

## ⚙️ Arquivo central de configuração

**Todas** as informações que mudam com frequência — telefone, WhatsApp,
endereço, mapa, horário de funcionamento, Instagram e caminhos das imagens —
ficam centralizadas em:

```
lib/config.ts
```

Edite esse arquivo para atualizar qualquer um desses dados em todo o site
de uma só vez (rodapé, botões de WhatsApp, seção de localização, CTA final,
Schema.org, SEO local etc.).

---

## 🖼️ Substituindo as imagens

Todas as imagens do site estão em `/public/images` e foram geradas como
**placeholders coloridos** com a identidade visual da marca (script em
`scripts/generate-placeholders.py`).

Para usar as fotos reais, basta substituir os arquivos mantendo os mesmos
nomes (ou atualizar os caminhos em `lib/config.ts` e `data/team.ts`):

| Imagem | Caminho |
|---|---|
| Foto do Hero | `/public/images/hero-salao.jpg` |
| Imagem de compartilhamento (Open Graph) | `/public/images/og-cover.jpg` |
| Galeria "Nosso Espaço" | `/public/images/galeria-1.jpg` a `galeria-6.jpg` |
| Cartão Fidelidade | `/public/images/cartao-fidelidade.jpg` |
| Fotos da equipe | `/public/images/equipe/tio-ed.jpg`, `tio-augusto.jpg`, `tio-ale.jpg` |
| Logo | `/public/images/logo.svg` |
| Favicon | `/public/favicon.svg` |

---

## 📁 Estrutura de pastas

```
app/            → rotas do Next.js (layout, página inicial, SEO, sitemap, robots)
components/     → componentes reutilizáveis (Header, Footer, botões, UI base)
sections/       → cada seção da landing page (Hero, Sobre, Equipe, FAQ...)
lib/            → configuração central (lib/config.ts) e funções utilitárias
data/           → conteúdo estruturado (equipe, serviços, depoimentos, FAQ)
types/          → tipos TypeScript compartilhados
public/         → imagens, favicon e demais arquivos estáticos
scripts/        → script Python para gerar as imagens placeholder
```

---

## ✅ Checklist antes de publicar

- [ ] Substituir todas as imagens placeholder pelas fotos reais do salão
- [ ] Conferir/ajustar as coordenadas exatas do mapa (`lat`/`lng`) em `lib/config.ts`
- [ ] Confirmar o @ real do Instagram em `lib/config.ts`
- [ ] Atualizar o domínio definitivo em `siteConfig.url` (usado no SEO, sitemap e Open Graph)
- [ ] Revisar os depoimentos em `data/testimonials.ts` (atualmente ilustrativos)
- [ ] Adicionar fotos reais da equipe em `data/team.ts`
- [ ] Configurar variável de ambiente/domínio ao fazer o deploy (Vercel recomendado)

---

## 🎨 Identidade visual

- **Azul** `#2DA9FF` · **Amarelo** `#FFD32A` · **Vermelho** `#FF3B30` · **Branco** `#FFFFFF`
- Tipografia: **Baloo 2** (títulos, arredondada e lúdica) + **Nunito** (texto, alta legibilidade)
- Elemento-assinatura: divisor de seção em zigue-zague (`components/SectionDivider.tsx`),
  inspirado no corte de tesoura — reforça a identidade de salão de cabelo em cada
  transição de seção do site.
