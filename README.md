# Portfolio Showcase

Portfólio interativo de **6 projetos em produção** desenvolvidos com Next.js, Supabase, TypeScript e Inteligência Artificial.

## 🚀 Projetos em Destaque

| Projeto | Descrição | Stack | Demo | CI |
|---------|-----------|-------|------|-----|
| **SignFlow** | Plataforma de assinatura digital multilíngue | Next.js 15, Supabase, Tailwind | [Live](https://signflow-beta.vercel.app/) | ![CI](https://github.com/Junio243/signflow/actions/workflows/ci.yml/badge.svg) |
| **DocVault API** | API REST de gestão de documentos | Next.js 14, Supabase, Upstash | [Live](https://docvault-api-cl21.vercel.app/) | ![CI](https://github.com/Junio243/docvault-api/actions/workflows/ci.yml) |
| **Escrita IA** | Extensão Chrome para revisão com IA | Chrome MV3, OpenAI, Ollama | [Landing](https://junio243.github.io/escrita-ia/) | - |
| **Neural Link Observer** | Dashboard cyberpunk de monitoramento AI | HTML5, CSS3, Vanilla JS | [Repo](https://github.com/Junio243/neural-link-observer) | ![CI](https://github.com/Junio243/neural-link-observer/actions/workflows/ci.yml) |
| **CogniLingua** | Aprendizado adaptativo de idiomas | NestJS, Next.js, TypeScript | [Live](https://cogni-lingua.vercel.app) | ![CI](https://github.com/Junio243/CogniLingua/actions/workflows/ci.yml) |
| **Estudo Inteligente AI** | PDFs → resumos + quizzes + videoaulas | Vite, React, Gemini | [Live](https://estudo-inteligente-ai.onrender.com) | ![CI](https://github.com/Junio243/estudo-inteligente-ai/actions/workflows/ci.yml) |

## 🛠️ Stack Tecnológica

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Deploy**: GitHub Pages (static export)
- **CI/CD**: GitHub Actions
- **Fontes**: Inter, JetBrains Mono

## 📦 Desenvolvimento Local

```bash
# Instalar dependências
npm install

# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview do build estático
npm run start
```

## 🌐 Deploy no GitHub Pages

O deploy é automático via GitHub Actions quando há push na branch `main`.

1. O workflow `deploy-pages.yml` faz build com `next build && next export`
2. O resultado em `./out` é publicado no GitHub Pages
3. Disponível em: `https://junio243.github.io/portfolio-showcase/`

## 📁 Estrutura

```
portfolio-showcase/
├── .github/workflows/deploy-pages.yml  # Deploy automático
├── src/
│   ├── app/
│   │   ├── globals.css                 # Estilos globais + Tailwind
│   │   ├── layout.tsx                  # Layout raiz + metadata SEO
│   │   └── page.tsx                    # Página principal (PortfolioPage)
│   └── components/                     # Componentes reutilizáveis (futuro)
├── public/                             # Assets estáticos
├── next.config.js                      # Config Next.js (static export)
├── tailwind.config.js                  # Config Tailwind (tema customizado)
├── tsconfig.json                       # Config TypeScript
└── package.json                        # Dependências
```

## 🎨 Features do Portfólio

- ✅ **Tema Dark/Light** com persistência localStorage
- ✅ **Filtros por categoria** (SaaS, APIs, Extensões, Dashboards, Educação, IA)
- ✅ **Cards interativos** com stack, features, métricas e links
- ✅ **SEO otimizado** (Open Graph, Twitter Cards, JSON-LD)
- ✅ **Responsivo** (mobile-first, breakpoints Tailwind)
- ✅ **Acessibilidade** (semantic HTML, focus states, contraste)
- ✅ **Performance** (static export, otimizações Next.js)
- ✅ **Animações** (fade-in, slide-up, hover effects)

## 📄 Licença

MIT — Livre para uso, modificação e distribuição.

---

**Desenvolvido por [Alexandre Júnio Canuto Lopes](https://github.com/Junio243)**