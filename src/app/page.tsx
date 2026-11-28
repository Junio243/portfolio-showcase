'use client';

import { useState, useEffect } from 'react';
import {
  Github,
  ExternalLink,
  Mail,
  MapPin,
  Code,
  Database,
  Server,
  Zap,
  Brain,
  BookOpen,
  Shield,
  Globe,
  Terminal,
  Sparkles,
  ChevronRight,
  Moon,
  Sun,
  Loader2,
} from 'lucide-react';

interface Project {
  name: string;
  description: string;
  longDescription: string;
  stack: string[];
  repo: string;
  demo?: string;
  ciUrl?: string;
  featured: boolean;
  category: 'saas' | 'api' | 'extension' | 'dashboard' | 'education' | 'ai';
  metrics?: {
    users?: string;
    uptime?: string;
    requests?: string;
  };
  features: string[];
  screenshots?: string[];
}

const projects: Project[] = [
  {
    name: 'SignFlow',
    description: 'Plataforma de assinatura digital multilíngue com segurança avançada',
    longDescription: 'SaaS completo para assinatura digital de documentos com suporte a PT/EN/ES, middleware de autenticação, security headers (CSP, HSTS), auditoria completa, webhooks, certificados digitais ICP-Brasil e organizações/teams.',
    stack: ['Next.js 15', 'Supabase', 'Tailwind CSS', 'TypeScript', 'pdf-lib', 'Vercel'],
    repo: 'https://github.com/Junio243/signflow',
    demo: 'https://signflow-beta.vercel.app/',
    ciUrl: 'https://github.com/Junio243/signflow/actions/workflows/ci.yml',
    featured: true,
    category: 'saas',
    metrics: { users: '100+', uptime: '99.9%', requests: '10k+/dia' },
    features: [
      'Autenticação multilíngue (PT/EN/ES)',
      'Middleware de segurança com CSP/HSTS',
      'Editor de PDF com assinaturas visuais',
      'Auditoria completa de ações',
      'Webhooks com HMAC-SHA256',
      'Certificados digitais ICP-Brasil',
      'Organizações e permissões (RBAC)',
      'Rate limiting e proteção DDoS',
    ],
  },
  {
    name: 'DocVault API',
    description: 'API REST de gestão de documentos com controle de versão e integridade',
    longDescription: 'API robusta para gerenciamento de PDFs com autenticação JWT, verificação de integridade SHA-256, versionamento automático, webhooks HMAC, rate limiting com Upstash Redis e documentação OpenAPI.',
    stack: ['Next.js 14', 'Supabase', 'Upstash Redis', 'Vitest', 'TypeScript', 'Zod'],
    repo: 'https://github.com/Junio243/docvault-api',
    demo: 'https://docvault-api-cl21.vercel.app/',
    ciUrl: 'https://github.com/Junio243/docvault-api/actions/workflows/ci.yml',
    featured: true,
    category: 'api',
    metrics: { uptime: '99.95%', requests: '5k+/dia' },
    features: [
      'Autenticação JWT + Refresh tokens',
      'Verificação SHA-256 de integridade',
      'Versionamento automático de documentos',
      'Webhooks HMAC para eventos',
      'Rate limiting distribuído (Upstash)',
      'Documentação OpenAPI/Swagger',
      'Testes automatizados (Vitest)',
      'Deploy contínuo na Vercel',
    ],
  },
  {
    name: 'Escrita IA',
    description: 'Extensão Chrome para revisão ortográfica, gramatical e reescrita com IA',
    longDescription: 'Extensão MV3 que integra provedores OpenAI-compatíveis (OpenRouter, Ollama, LM Studio, Groq) para revisão de texto em tempo real no navegador. Suporte a múltiplos idiomas, templates de prompt, histórico local e configuração flexível de modelos.',
    stack: ['JavaScript', 'Chrome Extension MV3', 'OpenAI API', 'OpenRouter', 'Ollama'],
    repo: 'https://github.com/Junio243/escrita-ia',
    demo: 'https://junio243.github.io/escrita-ia/',
    featured: true,
    category: 'extension',
    metrics: { users: '500+' },
    features: [
      'Múltiplos provedores IA (OpenAI, OpenRouter, Ollama, Groq)',
      'Revisão ortográfica/gramatical em tempo real',
      'Reescrita com templates personalizáveis',
      'Suporte a PT-BR, EN, ES',
      'Histórico local de revisões',
      'Configuração de temperatura/max-tokens',
      'Modo offline com modelos locais',
    ],
  },
  {
    name: 'Neural Link Observer',
    description: 'Dashboard cyberpunk de monitoramento AI em HTML/CSS/JS puro',
    longDescription: 'SPA single-file com tema Dark Cyber, Glassmorphism, visualização de atividade neural, terminal de comandos, feeds de log estilo Matrix. Zero dependências, zero build, performance extrema.',
    stack: ['HTML5', 'CSS3', 'Vanilla JS', 'Canvas API', 'Web Workers'],
    repo: 'https://github.com/Junio243/neural-link-observer',
    featured: true,
    category: 'dashboard',
    features: [
      'Tema Dark Cyber com Glassmorphism',
      'Visualização de atividade neural (Canvas)',
      'Terminal interativo com comandos',
      'Feeds de log estilo Matrix',
      'Animações CSS performáticas',
      'Zero dependências externas',
      'Funciona offline',
      '< 50KB total',
    ],
  },
  {
    name: 'CogniLingua',
    description: 'Plataforma de aprendizado adaptativo de idiomas (Espanhol)',
    longDescription: 'Sistema full-stack com backend NestJS e frontend Next.js para aprendizado adaptativo de espanhol. Algoritmos de repetição espaçada, exercícios interativos, progresso personalizado, gamificação e relatórios detalhados.',
    stack: ['NestJS', 'Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'Tailwind'],
    repo: 'https://github.com/Junio243/CogniLingua',
    demo: 'https://cogni-lingua.vercel.app',
    ciUrl: 'https://github.com/Junio243/CogniLingua/actions/workflows/ci.yml',
    featured: false,
    category: 'education',
    metrics: { users: '200+' },
    features: [
      'Algoritmo de repetição espaçada (SM-2)',
      'Exercícios adaptativos por nível',
      'Gamificação (XP, streaks, conquistas)',
      'Relatórios de progresso detalhados',
      'Backend NestJS + Prisma ORM',
      'Frontend Next.js 14 + App Router',
      'Autenticação JWT segura',
    ],
  },
  {
    name: 'Estudo Inteligente AI',
    description: 'PDFs → resumos + quizzes + videoaulas com IA (PT-BR)',
    longDescription: 'Plataforma que transforma PDFs de estudo em resumos estruturados, quizzes interativos e roteiros de videoaulas usando Gemini. Foco em estudantes brasileiros com interface em PT-BR.',
    stack: ['Vite', 'React', 'Gemini API', 'TypeScript', 'Tailwind'],
    repo: 'https://github.com/Junio243/estudo-inteligente-ai',
    demo: 'https://estudo-inteligente-ai.onrender.com',
    ciUrl: 'https://github.com/Junio243/estudo-inteligente-ai/actions/workflows/ci.yml',
    featured: false,
    category: 'ai',
    features: [
      'Extração de texto de PDFs',
      'Resumos automáticos com IA',
      'Geração de quizzes interativos',
      'Roteiros de videoaulas',
      'Interface 100% PT-BR',
      'Integração Gemini Pro',
      'Deploy no Render/Netlify',
    ],
  },
  {
    name: 'AI Browser Assistant',
    description: 'Extensão Chrome: Gemini como agente ReAct com visão + memória',
    longDescription: 'Agente de IA no navegador que usa Gemini Vision para "ver" a página, raciocina com padrão ReAct e mantém memória de longo prazo. Executa tarefas complexas como preenchimento de formulários, extração de dados e navegação autônoma.',
    stack: ['JavaScript', 'Chrome Extension MV3', 'Gemini Vision', 'ReAct Pattern'],
    repo: 'https://github.com/Junio243/AI-Browser-Assistant',
    demo: 'https://ai-assistant-landing-page-kappa.vercel.app/',
    ciUrl: 'https://github.com/Junio243/AI-Browser-Assistant/actions/workflows/ci.yml',
    featured: false,
    category: 'extension',
    features: [
      'Gemini Vision para análise visual',
      'Raciocínio ReAct (Reasoning + Acting)',
      'Memória de longo prazo (vector store)',
      'Execução autônoma de tarefas',
      'Manifesto V3 (MV3)',
      'Privacidade local-first',
    ],
  },
];

const categories = [
  { id: 'all', label: 'Todos', icon: Sparkles },
  { id: 'featured', label: 'Destaque', icon: Zap },
  { id: 'saas', label: 'SaaS', icon: Database },
  { id: 'api', label: 'APIs', icon: Server },
  { id: 'extension', label: 'Extensões', icon: Code },
  { id: 'dashboard', label: 'Dashboards', icon: Terminal },
  { id: 'education', label: 'Educação', icon: BookOpen },
  { id: 'ai', label: 'IA', icon: Brain },
];

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState('featured');
  const [darkMode, setDarkMode] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) {
      setDarkMode(JSON.parse(saved));
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
    }
  }, []);

  useEffect(() => {
    if (mounted) {
      localStorage.setItem('darkMode', JSON.stringify(darkMode));
      document.documentElement.classList.toggle('dark', darkMode);
    }
  }, [darkMode, mounted]);

  const filteredProjects = projects.filter((p) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'featured') return p.featured;
    return p.category === activeCategory;
  });

  const stats = {
    projects: projects.length,
    featured: projects.filter(p => p.featured).length,
    categories: new Set(projects.map(p => p.category)).size,
    production: projects.filter(p => p.demo).length,
  };

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-dark-950">
        <Loader2 className="w-12 h-12 animate-spin text-primary-600" />
      </div>
    );
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'dark' : ''}`}>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-white/80 dark:bg-dark-950/80 border-b border-slate-200 dark:border-dark-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-primary-600 to-violet-600 bg-clip-text text-transparent">
                AJCL
              </span>
              <span className="text-sm text-slate-500 dark:text-slate-400 hidden sm:block">
                Portfólio
              </span>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-slate-100 dark:bg-dark-800 hover:bg-slate-200 dark:hover:bg-dark-700 transition-colors"
                aria-label={darkMode ? 'Modo claro' : 'Modo escuro'}
              >
                {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
              </button>
              <a
                href="https://github.com/Junio243"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-100 dark:bg-dark-800 hover:bg-slate-200 dark:hover:bg-dark-700 transition-colors"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="mailto:canutojunio72@gmail.com"
                className="p-2 rounded-lg bg-slate-100 dark:bg-dark-800 hover:bg-slate-200 dark:hover:bg-dark-700 transition-colors"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium mb-6">
              <Zap className="w-4 h-4" />
              <span>6 Projetos em Produção</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-balance mb-6">
              Alexandre Júnio Canuto Lopes
              <br />
              <span className="bg-gradient-to-r from-primary-600 via-violet-600 to-pink-600 bg-clip-text text-transparent">
                Desenvolvedor Full Stack & IA
              </span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto mb-8 leading-relaxed">
              Técnico em Administração (Escola Técnica de Ceilândia) • Estudante de Psicologia & Gestão RH
              <br />
              Especialista em Next.js, Supabase, TypeScript e Inteligência Artificial
              <br />
              Brasília, DF — Brasil
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <a
                href="https://github.com/Junio243"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-primary-600 text-white font-medium hover:bg-primary-700 transition-all shadow-lg shadow-primary-600/25"
              >
                <Github className="w-5 h-5" />
                Ver no GitHub
              </a>
              <a
                href="mailto:canutojunio72@gmail.com"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-100 dark:bg-dark-800 text-slate-900 dark:text-white font-medium hover:bg-slate-200 dark:hover:bg-dark-700 transition-all border border-slate-200 dark:border-dark-700"
              >
                <Mail className="w-5 h-5" />
                Contato
              </a>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 animate-slide-up">
            {[
              { label: 'Projetos', value: stats.projects, icon: Code },
              { label: 'Em Produção', value: stats.production, icon: Globe },
              { label: 'Em Destaque', value: stats.featured, icon: Zap },
              { label: 'Categorias', value: stats.categories, icon: Sparkles },
            ].map((stat) => (
              <div
                key={stat.label}
                className="p-6 rounded-2xl bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-700 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-3 mb-2">
                  <stat.icon className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                  <span className="text-sm text-slate-500 dark:text-slate-400">{stat.label}</span>
                </div>
                <div className="text-3xl font-bold text-slate-900 dark:text-white">{stat.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="px-4 sm:px-6 lg:px-8 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2 justify-center">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                  activeCategory === cat.id
                    ? 'bg-primary-600 text-white shadow-lg shadow-primary-600/25'
                    : 'bg-slate-100 dark:bg-dark-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-dark-700'
                }`}
              >
                <cat.icon className="w-4 h-4" />
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-4 sm:px-6 lg:px-8 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
          {filteredProjects.length === 0 && (
            <div className="text-center py-12 text-slate-500 dark:text-slate-400">
              Nenhum projeto encontrado nesta categoria.
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 dark:border-dark-700 bg-slate-50/50 dark:bg-dark-950/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid gap-8 md:grid-cols-3">
            <div>
              <h3 className="text-lg font-semibold mb-4">Alexandre Júnio Canuto Lopes</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                Desenvolvedor Full Stack apaixonado por criar produtos que resolvem problemas reais.
                Especialista em Next.js, Supabase, TypeScript e Inteligência Artificial.
              </p>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <MapPin className="w-4 h-4" />
                <span>Brasília, DF — Brasil</span>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Links</h3>
              <ul className="space-y-2 text-slate-600 dark:text-slate-400">
                <li><a href="https://github.com/Junio243" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-2"><Github className="w-4 h-4" /> GitHub</a></li>
                <li><a href="mailto:canutojunio72@gmail.com" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-2"><Mail className="w-4 h-4" /> Email</a></li>
                <li><a href="https://linkedin.com/in/alexandre-junio" target="_blank" rel="noopener noreferrer" className="hover:text-primary-600 dark:hover:text-primary-400 transition-colors flex items-center gap-2"><ExternalLink className="w-4 h-4" /> LinkedIn</a></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Stack Principal</h3>
              <div className="flex flex-wrap gap-2">
                {['Next.js', 'Supabase', 'TypeScript', 'Tailwind', 'React', 'Vercel', 'PostgreSQL', 'Gemini AI'].map((tech) => (
                  <span key={tech} className="px-3 py-1 text-xs rounded-full bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-100 dark:border-primary-800">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-slate-200 dark:border-dark-700 text-center text-sm text-slate-500 dark:text-slate-400">
            <p>Desenvolvido com ❤️ por Alexandre Júnio Canuto Lopes</p>
            <p className="mt-1">© 2026 — Todos os direitos reservados</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const categoryIcons: Record<string, React.ComponentType<{ className?: string }>> = {
    saas: Database,
    api: Server,
    extension: Code,
    dashboard: Terminal,
    education: BookOpen,
    ai: Brain,
  };
  const CategoryIcon = categoryIcons[project.category] || Code;

  return (
    <article className="group relative overflow-hidden rounded-2xl bg-white dark:bg-dark-900 border border-slate-200 dark:border-dark-700 shadow-sm hover:shadow-xl transition-all duration-300">
      {/* Category Badge */}
      <div className="absolute top-4 left-4 z-10">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-primary-50 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 border border-primary-100 dark:border-primary-800">
          <CategoryIcon className="w-3 h-3" />
          {project.category.charAt(0).toUpperCase() + project.category.slice(1)}
        </span>
      </div>

      {/* Featured Badge */}
      {project.featured && (
        <div className="absolute top-4 right-4 z-10">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 border border-amber-100 dark:border-amber-800">
            <Zap className="w-3 h-3" />
            Destaque
          </span>
        </div>
      )}

      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white truncate">{project.name}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{project.description}</p>
          </div>
        </div>

        {/* Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.stack.slice(0, 5).map((tech) => (
            <span key={tech} className="px-2.5 py-1 text-xs rounded bg-slate-100 dark:bg-dark-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-dark-700">
              {tech}
            </span>
          ))}
          {project.stack.length > 5 && (
            <span className="px-2.5 py-1 text-xs rounded bg-slate-100 dark:bg-dark-800 text-slate-500 dark:text-slate-400 border border-slate-200 dark:border-dark-700">
              +{project.stack.length - 5}
            </span>
          )}
        </div>

        {/* Features */}
        <div className="mb-4">
          <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Principais Features</h4>
          <ul className="space-y-1">
            {project.features.slice(0, 4).map((feature, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
                <Shield className="w-4 h-4 text-primary-500 dark:text-primary-400 flex-shrink-0" />
                <span className="truncate">{feature}</span>
              </li>
            ))}
            {project.features.length > 4 && (
              <li className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-500">
                <span>+{project.features.length - 4} mais...</span>
              </li>
            )}
          </ul>
        </div>

        {/* Metrics */}
        {project.metrics && (
          <div className="flex items-center gap-4 mb-4 pt-4 border-t border-slate-100 dark:border-dark-800">
            {Object.entries(project.metrics).map(([key, value]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className="text-xs text-slate-500 dark:text-slate-400">{key}:</span>
                <span className="text-sm font-medium text-slate-900 dark:text-white">{value}</span>
              </div>
            ))}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100 dark:border-dark-800">
          <a
            href={project.repo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 text-white font-medium text-sm hover:bg-primary-700 transition-all"
          >
            <Github className="w-4 h-4" />
            Código
          </a>
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 dark:bg-dark-800 text-slate-700 dark:text-slate-300 font-medium text-sm hover:bg-slate-200 dark:hover:bg-dark-700 transition-all border border-slate-200 dark:border-dark-700"
            >
              <ExternalLink className="w-4 h-4" />
              Demo
            </a>
          )}
          {project.ciUrl && (
            <a
              href={project.ciUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-green-50 dark:bg-green-900/30 text-green-700 dark:text-green-300 font-medium text-sm hover:bg-green-100 dark:hover:bg-green-900/50 transition-all border border-green-100 dark:border-green-800"
            >
              <Zap className="w-4 h-4" />
              CI
            </a>
          )}
        </div>
      </div>
    </article>
  );
}