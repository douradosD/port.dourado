﻿import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BriefcaseBusiness,
  ExternalLink,
  FolderGit2,
  GitBranch,
  GraduationCap,
  Link2,
  Mail,
  Menu,
  Phone,
  Sparkles,
  X,
} from 'lucide-react'

const technologies = [
  {
    name: 'HTML',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg',
  },
  {
    name: 'CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg',
  },
  {
    name: 'JavaScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
  },
  {
    name: 'React',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
  },
  {
    name: 'TypeScript',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg',
  },
  {
    name: 'Tailwind CSS',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    name: 'Bootstrap',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/bootstrap/bootstrap-original.svg',
  },
  {
    name: 'Python',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
  },
  {
    name: 'Git',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
  },
  {
    name: 'GitHub',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg',
    iconWrapperClass: 'bg-white',
    iconClass: 'brightness-0',
  },
  {
    name: 'Codewars',
    icon: 'https://cdn.simpleicons.org/codewars/B1361E',
  },
]

const education = [
  {
    title: 'Engenharia de Software',
    subtitle: 'Graduacao em andamento',
    description:
      'Base teorica e pratica em desenvolvimento de software, logica, arquitetura e construcao de solucoes digitais.',
  },
  {
    title: 'Curso de Front-end',
    subtitle: 'Escola DNC',
    description:
      'Formacao focada em HTML, CSS, JavaScript, React e criacao de interfaces responsivas e modernas.',
  },
  {
    title: 'Curso de Python',
    subtitle: 'Santander',
    description:
      'Aprofundamento em logica de programacao, automacao, fundamentos da linguagem e boas praticas.',
  },
]

const projects = [
  {
    name: 'Projeto Landing Page',
    description:
      'Landing page responsiva com foco em apresentacao visual, hierarquia de informacao e experiencia clara para o usuario.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/douradosD/projeto-landing-page',
    demo: null,
  },
  {
    name: 'Gerenciador de Tarefas',
    description:
      'Aplicacao interativa para organizacao de tarefas com acoes de adicionar, concluir e remover itens da lista.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/douradosD/Gerenciador-de-Tarefas',
    demo: null,
  },
  {
    name: 'Projeto 02 - Site Completo',
    description:
      'Site com multiplas secoes, layout mais robusto e atencao especial ao visual, usabilidade e organizacao do codigo.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/douradosD/projeto02',
    demo: null,
  },
  {
    name: 'Portfolio 01',
    description:
      'Versao anterior do portfolio pessoal, criada para apresentar habilidades, trajetoria e projetos de forma profissional.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/douradosD/port01',
    demo: null,
  },
]

const contacts = [
  {
    label: 'E-mail',
    value: 'douradosoldado@gmail.com',
    href: 'mailto:douradosoldado@gmail.com',
    icon: Mail,
  },
  {
    label: 'WhatsApp',
    value: '+55 86 99595-3738',
    href: 'https://wa.me/5586995953738',
    icon: Phone,
  },
  {
    label: 'LinkedIn',
    value: 'Carlos Eduardo Macedo Dourado',
    href: 'https://www.linkedin.com/in/carlos-eduardo-macedo-dourado-40aaa9189?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    icon: Link2,
  },
  {
    label: 'GitHub',
    value: 'github.com/douradosD',
    href: 'https://github.com/douradosD',
    icon: GitBranch,
  },
]

const navItems = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Tecnologias', href: '#tecnologias' },
  { label: 'Formacao', href: '#formacao' },
  { label: 'Projetos', href: '#projetos' },
  { label: 'Contato', href: '#contato' },
]

function SectionHeader({ eyebrow, title, highlight, description }) {
  return (
    <div className="max-w-2xl" data-reveal>
      <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium tracking-[0.3em] text-emerald-300 uppercase">
        <Sparkles size={14} />
        {eyebrow}
      </span>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
        {title} <span className="text-emerald-300">{highlight}</span>
      </h2>
      <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">{description}</p>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('revealed')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.18 },
    )

    const elements = document.querySelectorAll('[data-reveal]')
    elements.forEach((element) => observer.observe(element))

    return () => observer.disconnect()
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="min-h-screen bg-[#050816] text-slate-100 selection:bg-emerald-400/20 selection:text-emerald-100">
      <div className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(circle_at_top,_rgba(74,222,128,0.18),_transparent_32%),radial-gradient(circle_at_80%_20%,_rgba(34,197,94,0.14),_transparent_24%),linear-gradient(180deg,_#050816_0%,_#07110d_42%,_#020617_100%)]" />
      <div className="grid-overlay pointer-events-none fixed inset-0 -z-10 opacity-40" />

      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="#inicio" className="text-lg font-semibold tracking-[0.2em] text-emerald-300 uppercase">
            Eduardo.dev
          </a>

          <nav className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-slate-300 transition hover:text-emerald-300"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <a
            href="#contato"
            className="hidden rounded-full border border-emerald-400/30 bg-emerald-400/10 px-5 py-2 text-sm font-medium text-emerald-200 transition hover:-translate-y-0.5 hover:border-emerald-300/60 hover:bg-emerald-300/15 md:inline-flex"
          >
            Fale comigo
          </a>

          <button
            type="button"
            className="inline-flex rounded-full border border-white/10 bg-white/5 p-2 text-slate-100 transition hover:border-emerald-300/40 hover:text-emerald-300 md:hidden"
            onClick={() => setMenuOpen((current) => !current)}
            aria-label="Abrir menu"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-slate-950/95 px-6 py-4 md:hidden">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-slate-300 transition hover:text-emerald-300"
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </header>

      <main>
        <section id="inicio" className="w-full pb-24 pt-18 md:pb-32 md:pt-24">
          <div className="relative overflow-hidden border-y border-white/10 bg-slate-950/55 shadow-2xl shadow-emerald-950/20">
            <div className="absolute inset-0 bg-[url('/hero-bg.png')] bg-cover bg-no-repeat bg-[position:68%_8%] md:bg-[position:74%_6%] lg:bg-[length:auto_88%] lg:bg-[position:96%_10%] xl:bg-[length:auto_84%] xl:bg-[position:100%_12%]" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(2,6,23,0.97)_0%,rgba(2,6,23,0.92)_34%,rgba(2,6,23,0.78)_54%,rgba(2,6,23,0.42)_74%,rgba(2,6,23,0.18)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(34,197,94,0.12),transparent_34%)]" />

            <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 py-10 md:px-10 md:py-14 lg:grid-cols-[1.2fr_0.8fr]">
              <div className="space-y-8" data-reveal>
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-xs font-medium tracking-[0.28em] text-emerald-300 uppercase">
                <BriefcaseBusiness size={14} />
                Disponivel
              </span>

              <div className="space-y-5">
                <p className="text-sm font-medium tracking-[0.35em] text-slate-400 uppercase">
                  Desenvolvedor Front-end
                </p>
                <h1 className="max-w-2xl text-5xl font-semibold leading-tight tracking-tight text-white md:text-7xl">
                  Eduardo Dourado
                </h1>
                <p className="max-w-2xl text-xl leading-8 text-slate-300 md:text-2xl">
                  Transformando ideias em solucoes digitais
                </p>
                <p className="max-w-2xl text-base leading-8 text-slate-400 md:text-lg">
                  Crio interfaces modernas, responsivas e bem estruturadas com foco em
                  performance, clareza visual e experiencia do usuario. Busco uma
                  oportunidade para contribuir com projetos reais, crescer em equipe e
                  iniciar minha carreira no mercado de tecnologia.
                </p>
              </div>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#projetos"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:-translate-y-1 hover:bg-emerald-200 hover:shadow-[0_0_30px_rgba(74,222,128,0.35)]"
                >
                  Ver projetos
                  <ArrowRight size={16} />
                </a>
                <a
                  href="#contato"
                  className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-1 hover:border-emerald-300/50 hover:bg-emerald-300/10 hover:text-emerald-200"
                >
                  Contato
                </a>
              </div>
            </div>

              <div
                className="relative flex h-full items-end justify-end lg:pl-20 xl:pl-28"
                data-reveal
              >
                <div className="w-full max-w-sm rounded-[2rem] border border-white/10 bg-slate-950/55 p-6 shadow-2xl shadow-black/30 backdrop-blur-md lg:translate-x-8">
                  <div className="space-y-2">
                    <span className="text-sm tracking-[0.3em] text-slate-400 uppercase">
                      Perfil
                    </span>
                    <h2 className="text-2xl font-semibold text-white">
                      Front-end focado em UI moderna
                    </h2>
                    <p className="leading-7 text-slate-300">
                      Em transicao de carreira, construindo uma base solida em interfaces
                      responsivas, componentizacao e boas praticas de desenvolvimento.
                    </p>
                  </div>

                  <div className="mt-8 grid gap-4 sm:grid-cols-2">
                    {[
                      { value: 'React', label: 'Interfaces escalaveis' },
                      { value: 'TypeScript', label: 'Codigo mais seguro' },
                      { value: 'Tailwind', label: 'Agilidade visual' },
                      { value: 'UI/UX', label: 'Experiencia cuidadosa' },
                    ].map((item) => (
                      <div
                        key={item.value}
                        className="rounded-2xl border border-white/10 bg-slate-900/70 p-4"
                      >
                        <p className="break-words text-base font-semibold text-emerald-300 sm:text-lg">
                          {item.value}
                        </p>
                        <p className="mt-1 text-sm leading-6 text-slate-400">{item.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="sobre" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeader
            eyebrow="Sobre mim"
            title="Minha"
            highlight="trajetoria"
            description="Uma apresentacao rapida sobre meu momento profissional, visao de produto e evolucao constante como desenvolvedor."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <article
              className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8 backdrop-blur"
              data-reveal
            >
              <p className="text-lg leading-8 text-slate-300">
                Sou desenvolvedor apaixonado por tecnologia, atualmente em transicao de
                carreira para a area de programacao. Tenho experiencia com desenvolvimento
                web moderno e estou sempre evoluindo minhas habilidades.
              </p>
              <p className="mt-6 text-base leading-8 text-slate-400">
                Busco criar interfaces elegantes, funcionais e intuitivas, com atencao aos
                detalhes visuais e a experiencia do usuario. Meu foco esta em conquistar
                oportunidades como freelancer ou em uma vaga junior para crescer com
                consistencia na area.
              </p>
            </article>

            <div className="grid gap-4 sm:grid-cols-2" data-reveal>
              {[
                { title: 'UI moderna', text: 'Layouts limpos, visuais consistentes e foco em clareza.' },
                { title: 'Responsividade', text: 'Experiencias adaptadas para mobile, tablet e desktop.' },
                { title: 'Codigo limpo', text: 'Estrutura organizada, manutencao simples e componentes reutilizaveis.' },
                { title: 'Evolucao continua', text: 'Estudo constante para ampliar repertorio tecnico e pratico.' },
              ].map((card) => (
                <div
                  key={card.title}
                  className="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5 transition hover:-translate-y-1 hover:border-emerald-300/40 hover:bg-slate-900"
                >
                  <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">{card.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="tecnologias" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeader
            eyebrow="Tecnologias"
            title="Stack e"
            highlight="ferramentas"
            description="Tecnologias que fazem parte da minha rotina de estudos e desenvolvimento de interfaces web modernas."
          />

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
            {technologies.map((technology, index) => (
              <div
                key={technology.name}
                data-reveal
                style={{ transitionDelay: `${index * 40}ms` }}
                className="group rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:-translate-y-1.5 hover:border-emerald-300/40 hover:bg-emerald-300/8"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-950/80 ring-1 ring-white/10 ${technology.iconWrapperClass ?? ''}`}
                  >
                    <img
                      src={technology.icon}
                      alt={technology.name}
                      className={`h-8 w-8 ${technology.iconClass ?? ''}`}
                    />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{technology.name}</h3>
                    <p className="text-sm text-slate-400">Tecnologia de base</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="formacao" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeader
            eyebrow="Formacao"
            title="Educacao e"
            highlight="cursos"
            description="Minha base atual combina graduacao em andamento com formacoes praticas voltadas ao desenvolvimento front-end."
          />

          <div className="mt-12 space-y-6">
            {education.map((item, index) => (
              <article
                key={item.title}
                data-reveal
                style={{ transitionDelay: `${index * 60}ms` }}
                className="group relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/5 p-7 backdrop-blur transition hover:border-emerald-300/40 hover:bg-white/7"
              >
                <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-emerald-300 via-lime-300 to-transparent" />
                <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="mt-1 rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-emerald-300">
                      <GraduationCap size={22} />
                    </div>
                    <div>
                      <p className="text-sm tracking-[0.28em] text-slate-400 uppercase">
                        {item.subtitle}
                      </p>
                      <h3 className="mt-2 text-xl font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 max-w-2xl leading-7 text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="projetos" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeader
            eyebrow="Projetos"
            title="Trabalhos em"
            highlight="destaque"
            description="Projetos que mostram minha evolucao na criacao de interfaces, estrutura visual e organizacao de codigo."
          />

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {projects.map((project, index) => (
              <article
                key={project.name}
                data-reveal
                style={{ transitionDelay: `${index * 70}ms` }}
                className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-950/70 p-7 transition hover:-translate-y-1.5 hover:border-emerald-300/40 hover:shadow-[0_18px_50px_rgba(8,47,73,0.38)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3 text-emerald-300">
                    <FolderGit2 size={22} />
                  </div>
                  <span className="text-xs tracking-[0.3em] text-slate-500 uppercase">
                    Projeto {String(index + 1).padStart(2, '0')}
                  </span>
                </div>

                <h3 className="mt-6 text-2xl font-semibold text-white">{project.name}</h3>
                <p className="mt-4 leading-7 text-slate-400">{project.description}</p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-200"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-5 py-3 text-sm font-medium text-white transition hover:border-emerald-300/50 hover:bg-emerald-300/10 hover:text-emerald-200"
                  >
                    <GitBranch size={16} />
                    GitHub
                  </a>

                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-emerald-300 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-200"
                    >
                      <ExternalLink size={16} />
                      Demo
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-5 py-3 text-sm font-medium text-emerald-200">
                      <ExternalLink size={16} />
                      Demo em breve
                    </span>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contato" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <SectionHeader
            eyebrow="Contato"
            title="Vamos"
            highlight="conversar?"
            description="Estou aberto a projetos freelance, parcerias e oportunidades para iniciar minha trajetoria profissional no mercado."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div
              className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-emerald-400/12 to-lime-400/10 p-8"
              data-reveal
            >
              <p className="text-sm tracking-[0.28em] text-emerald-200 uppercase">Pronto para colaborar</p>
              <h3 className="mt-4 text-3xl font-semibold text-white">
                Seu proximo projeto pode comecar aqui.
              </h3>
              <p className="mt-5 leading-8 text-slate-300">
                Se voce procura alguem comprometido, em evolucao constante e com atencao a
                experiencia do usuario, vamos conversar sobre sua ideia.
              </p>
              <a
                href="mailto:douradosoldado@gmail.com"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-300 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_0_24px_rgba(74,222,128,0.18)] transition hover:-translate-y-1 hover:bg-emerald-200"
              >
                Enviar mensagem
                <ArrowRight size={16} />
              </a>
            </div>

            <div className="grid gap-4">
              {contacts.map((contact, index) => {
                const Icon = contact.icon

                return (
                  <a
                    key={contact.label}
                    href={contact.href}
                    target={contact.href.startsWith('mailto:') ? undefined : '_blank'}
                    rel={contact.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                    data-reveal
                    style={{ transitionDelay: `${index * 50}ms` }}
                    className="flex items-center gap-4 rounded-[1.5rem] border border-white/10 bg-white/5 p-5 backdrop-blur transition hover:-translate-y-1 hover:border-emerald-300/40 hover:bg-emerald-300/8"
                  >
                    <div className="rounded-2xl border border-white/10 bg-slate-950/80 p-3 text-emerald-300">
                      <Icon size={22} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm tracking-[0.28em] text-slate-500 uppercase">
                        {contact.label}
                      </p>
                      <p className="mt-1 truncate text-base font-medium text-white">
                        {contact.value}
                      </p>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>Eduardo Dourado | Desenvolvedor Front-end</p>
          <p>Construido com React, Tailwind CSS e foco em UI/UX.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
