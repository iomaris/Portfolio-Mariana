import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Download, Linkedin } from "lucide-react";
import Badge from "@/components/Badge";
import { SquareCode } from "lucide-react";
import {
  siDocker, siFigma, siFirebase, siGit, siGithub, siHtml5, siCss, siJavascript, siLinux, siMysql,
  siNotion, siOpenjdk, siPostgresql, siPython, siTrello, siTypescript,
} from "simple-icons";

const EMAIL = "maryazevedo2036@gmail.com";
const CV = "curriculo-mariana-cardoso.pdf";


const nav = [
  ["sobre", "Sobre"],
  ["projetos", "Projetos"],
  ["jornada", "Jornada"],
  ["documentos", "Documentos"],
  ["contato", "Contato"],
];


// Palavras que se alternam no título do topo.
const WORDS = ["usam", "entendem", "escolhem"];

const projects = [
  {
    title: "Financeiro Bromélia",
    description: "Sistema financeiro do Condomínio Bromélia: lançamento de despesas e receitas, saldo do mês, gráficos por grupo e relatório mensal.",
    tags: ["Sistema web", "JavaScript", "Gráficos"],
    url: "https://bromelia-site.vercel.app",
    repo: "https://github.com/iomaris/bromelia-site",
    preview: "https://bromelia-site.vercel.app",
  },
  {
    title: "Integral Refrigeração",
    description: "Site empresarial para divulgação dos serviços de refrigeração da Integral, com foco em apresentar os serviços e facilitar o contato.",
    tags: ["Site empresarial", "HTML", "CSS"],
    url: "https://integralerefrigeracao.com.br/",
    repo: "https://github.com/iomaris/integral-site",
    preview: "https://integral-site-seven.vercel.app",
  },
  {
    title: "MAG Peças e Serviços",
    description: "Site empresarial atualizado com foco nos serviços e nos canais de contato, para ampliar a divulgação e atrair clientes.",
    tags: ["Site empresarial", "HTML", "CSS"],
    url: "https://www.magpecaseservicos.com.br",
    repo: "https://github.com/iomaris/Site-MAG",
    preview: "https://www.magpecaseservicos.com.br/",
  },
  {
    title: "Pioneira Andaimes & Equipamentos",
    description: "Site empresarial da Pioneira Andaimes & Equipamentos, feito para apresentar a empresa com clareza e fortalecer a marca.",
    tags: ["Site empresarial", "HTML", "JavaScript"],
    url: "https://mdvdearaujo.com.br/",
    repo: "https://github.com/iomaris/PioneiraSite",
    preview: "https://mdvdearaujo.com.br/",
    // o domínio bloqueia ser exibido em outras páginas; a prévia monta o site direto do GitHub
    gh: "iomaris/PioneiraSite@master",
  },
  {
    title: "AlphaEdu",
    description: "Site de um software educacional para apoiar estudantes nas atividades do dia a dia.",
    tags: ["Educação", "HTML", "CSS"],
    url: "https://alphaedu-demo.vercel.app/",
    repo: "https://github.com/iomaris/AlphaEdu",
    preview: "https://alphaedu-demo.vercel.app/",
  },
];

// Linha do tempo "Minha jornada": do primeiro código até hoje.
const journey: { year: string; title: string; place: string; text: string; metric?: string; href?: string }[] = [
  {
    year: "2023",
    title: "Comecei o Técnico em Informática",
    place: "IFAM · Campus Manaus Centro",
    text: "Meu primeiro jogo foi um Pac-Man no terminal, em C, com ponteiros, funções e matrizes.",
  },
  {
    year: "2024",
    title: "Primeiro sistema em Java",
    place: "IFAM · trabalho interdisciplinar",
    text: "Calendário acadêmico com login, cadastro de professores e estudantes, avisos, atividades e provas, usando Programação Orientada a Objetos.",
  },
  {
    year: "2025",
    title: "Pesquisa e TCC",
    place: "IFAM",
    text: "Iniciação Científica (PIBIC) com coleta e análise de dados. No TCC, criei o AlphaEdu, um sistema para estudantes com Firebase.",
    metric: "Nota 10 no TCC · 9,8 na pesquisa",
    href: "#projetos",
  },
  {
    year: "2025",
    title: "Auxiliar de Escritório",
    place: "Live Academia",
    text: "Suporte à equipe no uso dos sistemas, relatórios em Excel e apoio em projetos de desenvolvimento de software.",
    metric: "Buscas no arquivo ~30 min mais rápidas por dia",
  },
  {
    year: "2026",
    title: "Assistente Fiscal",
    place: "MAG Peças e Serviços",
    text: "Atualizei o site da empresa e o catálogo de peças Cummins, além de emitir notas fiscais. Vi de perto como um sistema ajuda (ou atrapalha) o dia a dia.",
  },
  {
    year: "2026",
    title: "Sites e sistemas para clientes",
    place: "Projetos próprios",
    text: "Entreguei o site da Pioneira Andaimes, o da Integral Refrigeração e o sistema financeiro do Condomínio Bromélia.",
    metric: "3 projetos no ar para clientes reais",
    href: "#projetos",
  },
  {
    year: "Hoje",
    title: "Full Stack e Cibersegurança",
    place: "Eldorado · Santander",
    text: "Estudo Desenvolvimento Web Full Stack com Angular e o Técnico em Cibersegurança. Disponível para início imediato.",
  },
];


const education = [
  { title: "Técnico em Cibersegurança", place: "Santander", period: "2026 – atual" },
  { title: "Desenvolvimento Web (Angular)", place: "Eldorado", period: "2026 – atual" },
  { title: "Técnico em Informática", place: "IFAM", period: "2023 – 2025" },
  { title: "Pacote Office completo", place: "Fundação Bradesco", period: "Concluído" },
  { title: "Atendimento ao público", place: "Fundação Bradesco", period: "Concluído" },
];

// Ícones oficiais em uma cor só (simple-icons); VS Code não está no pacote, então usa ícone de linha.
const tools: { name: string; path?: string; Icon?: typeof SquareCode }[] = [
  { name: "VS Code", Icon: SquareCode },
  { name: "Git", path: siGit.path },
  { name: "GitHub", path: siGithub.path },
  { name: "HTML", path: siHtml5.path },
  { name: "CSS", path: siCss.path },
  { name: "JavaScript", path: siJavascript.path },
  { name: "TypeScript", path: siTypescript.path },
  { name: "Python", path: siPython.path },
  { name: "Java", path: siOpenjdk.path },
  { name: "Figma", path: siFigma.path },
  { name: "Trello", path: siTrello.path },
  { name: "Notion", path: siNotion.path },
  { name: "Firebase", path: siFirebase.path },
  { name: "PostgreSQL", path: siPostgresql.path },
  { name: "MySQL", path: siMysql.path },
  { name: "Linux", path: siLinux.path },
  { name: "Docker", path: siDocker.path },
];

const socials = [
  { label: "LinkedIn", href: "https://linkedin.com/in/mariana-cardoso-b891a734b" },
  { label: "GitHub", href: "https://github.com/iomaris" },
  { label: "WhatsApp", href: "https://wa.me/5592993618244" },
];

const CV_NAME = "Curriculo-Mariana-Cardoso.pdf";

// Para acrescentar um certificado: coloque o PDF e uma imagem em client/public/documentos e adicione um item aqui.
const LETTER_TEXT =
  "Carta de apresentação de Mariana Cardoso de Azevedo. Técnica em Informática pelo IFAM, estudando Desenvolvimento Web Full Stack no Eldorado e Cibersegurança no Santander, com experiência em rotinas administrativas e fiscais. Acredita que tecnologia e administração se complementam e busca crescer junto com a empresa.";
const documents: {
  kind: string; title: string; detail?: string; tab: string; pages: string[]; alt: string;
  file?: string; name?: string;
}[] = [
  {
    kind: "Carta de apresentação",
    title: "Quem eu sou e o que me move",
    detail: "Minha trajetória entre a tecnologia e a administração, e o que me motiva profissionalmente.",
    tab: "carta-de-apresentacao",
    pages: ["documentos/carta-1.webp", "documentos/carta-2.webp"],
    alt: LETTER_TEXT,
  },
  {
    kind: "Certificado",
    title: "Técnico em Informática",
    tab: "diploma-tecnico-informatica",
    pages: ["documentos/diploma.webp"],
    alt: "Diploma de Técnica em Informática do IFAM em nome de Mariana Cardoso de Azevedo, emitido em Manaus em 5 de janeiro de 2026",
    file: "documentos/diploma-tecnico-informatica-ifam.pdf",
    name: "Diploma-Tecnico-Informatica-IFAM-Mariana-Cardoso.pdf",
  },
];

// Dentro do Claude o navegador bloqueia downloads diretos; lá usamos o recurso de download do Claude.
// No site publicado (Vercel) window.claude não existe e o link funciona normalmente.
const download = (url: string, filename: string) => async (e: React.MouseEvent) => {
  const claude = (window as unknown as { claude?: { use: (n: string) => Promise<any> } }).claude;
  if (!claude) return;
  e.preventDefault();
  const downloads = await claude.use("downloads");
  const blob = await fetch(url).then((r) => r.blob());
  if (downloads) {
    await downloads.save({ filename, data: blob }).catch(() => {});
    return;
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
};
const downloadCV = download(CV, CV_NAME);

const delay = (ms: number) => ({ animationDelay: `${ms}ms` });
const pct = (v: number, of: number) => `${(v / of) * 100}%`;
const vars = (o: Record<string, string>) => o as React.CSSProperties;
const inClaude = () => "claude" in window;
const finePointer = () => window.matchMedia("(pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function SectionHead({ n, title, children }: { n: string; title: string; children?: React.ReactNode }) {
  return (
    <div className="reveal lg:sticky lg:top-28 lg:self-start">
      <h2 className="text-[clamp(36px,4vw,56px)] font-black leading-[1.02] tracking-[-0.03em]">{title}</h2>
    </div>
  );
}

// Monta o site do GitHub (via jsDelivr) dentro da prévia, para sites que bloqueiam ser exibidos em outra página.
async function githubSrcDoc(gh: string) {
  const base = `https://cdn.jsdelivr.net/gh/${gh}/`;
  const html = await fetch(base + "index.html").then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.text();
  });
  return html
    .replace(/(src|href)="\/(?!\/)/g, '$1="')
    .replace(/<head([^>]*)>/i, `<head$1><base href="${base}">`);
}

// Prévia ao vivo: o site real numa janela de 1280px, reduzida para caber no quadro.
function LivePreview({ src, gh, title }: { src: string; gh?: string; title: string }) {
  const boxRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const [doc, setDoc] = useState<string>();
  const blocked = inClaude();

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => setScale(e.contentRect.width / 1280));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (gh && !blocked) githubSrcDoc(gh).then(setDoc).catch(() => setDoc(undefined));
  }, [gh, blocked]);

  return (
    <div ref={boxRef} className="relative aspect-[16/10] overflow-hidden bg-card">
      {blocked ? (
        // A prévia do Claude bloqueia sites externos dentro da página; lá mostramos um cartão no lugar.
        <div className="flex h-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_50%_40%,#ffffff,#eeeeef_75%)] text-center">
          <p className="text-2xl font-extrabold tracking-tight md:text-3xl">{title}</p>
          <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.14em]">
            Abrir site <ArrowUpRight className="h-4 w-4" />
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">Prévia ao vivo no site publicado</span>
        </div>
      ) : (
        <iframe
          {...(gh ? { srcDoc: doc ?? "", sandbox: "allow-scripts" } : { src })}
          title={`Prévia ao vivo do site ${title}`}
          loading="lazy"
          tabIndex={-1}
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0"
          // tamanho de uma tela comum de computador; sites com seção "tela cheia" aparecem como no navegador
          style={{ width: 1300, height: 800, transform: `scale(${scale})` }}
        />
      )}
    </div>
  );
}

// Prévia que inclina em 3D na direção do mouse, com um brilho.
function TiltCard({ children, href, label }: { children: React.ReactNode; href: string; label: string }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || !finePointer()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateY(-6px)`;
    el.style.setProperty("--gx", `${(x + 0.5) * 100}%`);
    el.style.setProperty("--gy", `${(y + 0.5) * 100}%`);
  };
  const onLeave = () => {
    if (ref.current) ref.current.style.transform = "";
  };
  return (
    <a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      data-cursor="Abrir"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className="group relative block overflow-hidden rounded-[18px] bg-background shadow-[0_30px_60px_-20px_rgba(23,23,25,0.25)] transition-[transform,box-shadow] duration-500 ease-out will-change-transform hover:shadow-[0_45px_80px_-25px_rgba(23,23,25,0.35)]"
    >
      {children}
      <span className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(600px_circle_at_var(--gx,50%)_var(--gy,50%),rgba(255,255,255,0.35),transparent_40%)]" />
    </a>
  );
}

// Anel que segue o cursor e cresce sobre links (só em mouse/trackpad).
function CursorRing() {
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const [on, setOn] = useState(false);
  useEffect(() => {
    if (!finePointer()) return;
    setOn(true);
    let x = innerWidth / 2, y = innerHeight / 2, rx = x, ry = y, frame = 0;
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor]");
      setLabel(t?.dataset.cursor ?? (t ? " " : ""));
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      if (ring.current) ring.current.style.transform = `translate(${rx}px, ${ry}px) translate(-50%, -50%)`;
      frame = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", move, { passive: true });
    loop();
    return () => {
      window.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);
  if (!on) return null;
  const big = label.trim().length > 0;
  return (
    <div ref={ring} aria-hidden className="pointer-events-none fixed left-0 top-0 z-[100] mix-blend-difference">
      <div
        className={`flex items-center justify-center rounded-full border border-white font-mono text-[10px] uppercase tracking-[0.14em] text-black transition-all duration-300 ease-out ${
 big ? "h-20 w-20 bg-white" : label ? "h-12 w-12 bg-white/0" : "h-7 w-7"
 }`}
      >
        {big && label}
      </div>
    </div>
  );
}

function Magnetic({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className="inline-block transition-transform duration-300 ease-out"
      onMouseMove={(e) => {
        const el = ref.current;
        if (!el || !finePointer()) return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      }}
      onMouseLeave={() => ref.current && (ref.current.style.transform = "")}
    >
      {children}
    </div>
  );
}

function Marquee({ items, reverse, outline }: { items: string[]; reverse?: boolean; outline?: boolean }) {
  const row = (
    <span className="flex shrink-0 items-center">
      {items.map((t) => (
        <span key={t} className="flex items-center">
          <span className={`px-8 text-5xl font-extrabold tracking-[-0.03em] md:text-7xl ${outline ? "text-outline" : ""}`}>{t}</span>
          <span className="text-2xl text-soft">✦</span>
        </span>
      ))}
    </span>
  );
  return (
    <div className="overflow-hidden py-3" aria-hidden>
      <div className={`flex w-max ${reverse ? "marquee-reverse" : "marquee"}`}>
        {row}
        {row}
      </div>
    </div>
  );
}

// Palavra do título que se apaga e se digita de novo, com cursor piscando.
function RotatingWord() {
  const [text, setText] = useState(WORDS[0]);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0, n = WORDS[0].length, deleting = false, t = 0;
    const tick = () => {
      const word = WORDS[i];
      if (reduce) {
        i = (i + 1) % WORDS.length;
        setText(WORDS[i]);
        t = window.setTimeout(tick, 2600);
        return;
      }
      if (!deleting && n === word.length) {
        deleting = true;
        t = window.setTimeout(tick, 1900);
        return;
      }
      if (deleting && n === 0) {
        deleting = false;
        i = (i + 1) % WORDS.length;
      }
      n += deleting ? -1 : 1;
      setText(WORDS[i].slice(0, n));
      t = window.setTimeout(tick, deleting ? 45 : 85);
    };
    t = window.setTimeout(tick, 1900);
    return () => clearTimeout(t);
  }, []);
  return (
    <span aria-hidden className="whitespace-nowrap text-[#2563eb]">
      {text}
      <span className="caret ml-0.5 inline-block w-[3px] translate-y-[0.08em] bg-current align-baseline" style={{ height: "0.85em" }} />
    </span>
  );
}

export default function Home() {
  const [active, setActive] = useState("");
  const navRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, show: false });
  const progressRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLElement>(null);
  const railRef = useRef<HTMLOListElement>(null);

  // Rolagem: seção ativa no menu, barra de progresso e linha da experiência.
  useEffect(() => {
    const onScroll = () => {
      const atBottom = innerHeight + scrollY >= document.body.scrollHeight - 4;
      let current = "";
      for (const [id] of nav) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= innerHeight * 0.35) current = id;
      }
      setActive(atBottom ? "contato" : current);
      const max = document.body.scrollHeight - innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  // Pílula do menu desliza até o item ativo.
  useEffect(() => {
    const a = navRef.current?.querySelector<HTMLElement>(`a[href="#${active}"]`);
    if (a && a.offsetParent) setPill({ left: a.offsetLeft, width: a.offsetWidth, show: true });
    else setPill((p) => ({ ...p, show: false }));
  }, [active]);

  // Elementos aparecem ao entrar na tela.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal, .reveal-row").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  // Luz suave que acompanha o cursor no topo.
  const onHeroMove = (e: React.MouseEvent) => {
    const r = heroRef.current?.getBoundingClientRect();
    if (!r) return;
    heroRef.current!.style.setProperty("--hx", `${e.clientX - r.left}px`);
    heroRef.current!.style.setProperty("--hy", `${e.clientY - r.top}px`);
  };

  return (
    <div className="min-h-screen overflow-x-clip">
      <CursorRing />
      <div ref={progressRef} className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left scale-x-0 bg-foreground" />

      {/* TOPO: marca à esquerda, LinkedIn e currículo à direita */}
      <div className="fixed inset-x-0 top-0 z-50 anim-fade-up" style={delay(400)}>
        <div className="container flex items-center justify-between py-4">
          <a href="#inicio" aria-label="Mariana Cardoso, voltar ao início" className="text-2xl font-black tracking-[-0.06em]">
            M<span className="text-[#2563eb]">.</span>
          </a>
          <div className="flex items-center gap-2">
            <a
              href="https://linkedin.com/in/mariana-cardoso-b891a734b"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn da Mariana"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/15 bg-background/80 backdrop-blur transition hover:border-foreground"
            >
              <Linkedin aria-hidden className="h-4 w-4" />
            </a>
            <a
              href={CV}
              download={CV_NAME}
              onClick={downloadCV}
              className="inline-flex h-10 items-center gap-2 rounded-full bg-foreground px-4 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-background transition hover:bg-foreground/85"
            >
              <Download className="h-3.5 w-3.5" /> Currículo
            </a>
          </div>
        </div>
      </div>

      {/* MENU flutuante embaixo */}
      <header className="fixed inset-x-0 bottom-5 z-50 flex justify-center px-4 anim-fade-up" style={delay(600)}>
        <nav
          ref={navRef}
          aria-label="Seções"
          className="relative flex items-center gap-1 rounded-full bg-foreground/85 p-1.5 shadow-[0_18px_50px_-12px_rgba(23,23,25,0.45)] backdrop-blur-xl"
        >
          <span
            aria-hidden
            className="absolute top-1.5 bottom-1.5 rounded-full bg-background transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{ left: pill.left, width: pill.width, opacity: pill.show ? 1 : 0 }}
          />
          {nav.map(([id, label]) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active === id ? "true" : undefined}
              className={`relative z-10 rounded-full px-3 py-2 text-[12px] font-bold uppercase tracking-[0.06em] transition-colors duration-300 sm:px-4 ${
                active === id ? "text-foreground" : "text-background/65 hover:text-background"
              } ${id === "documentos" ? "hidden sm:block" : ""}`}
            >
              {label}
            </a>
          ))}
        </nav>
      </header>

      {/* HERO */}
      <section
        id="inicio"
        ref={heroRef}
        onMouseMove={onHeroMove}
        className="relative overflow-hidden lg:min-h-[100dvh]"
        style={vars({ "--hx": "50%", "--hy": "40%" })}
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(520px_circle_at_var(--hx)_var(--hy),rgba(23,23,25,0.06),transparent_70%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#f0f0f1_1px,transparent_1px),linear-gradient(to_bottom,#f0f0f1_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_70%)]" />

        <div className="container relative z-20 flex flex-col-reverse pb-28 lg:grid lg:min-h-[100dvh] lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-0">
          <div className="max-w-xl">
            <p className="eyebrow anim-fade-up" style={delay(700)}>
              Mariana Cardoso · Manaus, AM
            </p>
            <h1 className="mt-5 text-[40px] font-extrabold leading-[1.02] tracking-[-0.045em] sm:text-[52px] md:text-[64px]">
              <span className="sr-only">Eu transformo ideias em sites e sistemas que as pessoas usam, entendem e escolhem.</span>
              <span aria-hidden className="anim-fade-up block" style={delay(850)}>
                Eu transformo ideias em sites e sistemas que as pessoas <RotatingWord />
              </span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-snug text-muted-foreground anim-fade-up md:text-xl" style={delay(1050)}>
              Desenvolvedora full stack júnior. Crio com React, TypeScript e Firebase,{" "}
              <strong className="font-extrabold text-foreground">do layout ao banco de dados</strong>, e coloco tudo no ar.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4 anim-fade-up" style={delay(1200)}>
              <Magnetic>
                <a href="#projetos" className="btn-dark">
                  <span>Ver trabalhos</span>
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/15">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </a>
              </Magnetic>
              <a href="#sobre" className="rounded-full border border-foreground/20 px-6 py-3.5 text-sm font-bold transition hover:border-foreground">
                Sobre mim
              </a>
            </div>
            <p className="mt-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground anim-fade-up" style={delay(1400)}>
              <span className="h-1.5 w-1.5 rounded-full bg-foreground/50" />
              <span className="hidden sm:inline">Arraste o crachá · Clique para virar</span>
              <span className="sm:hidden">Toque no crachá para virar</span>
            </p>
          </div>

          {/* crachá pendurado a partir do topo da tela */}
          <div className="relative -mx-4 mb-6 h-[56vh] min-h-[460px] pt-16 anim-fade-up sm:h-[62vh] lg:mx-0 lg:mb-0 lg:h-[100dvh] lg:self-start lg:pt-0" style={delay(300)}>
            <div className="relative h-full lg:absolute lg:inset-x-0 lg:top-0 lg:h-[82%]">
              <Badge />
            </div>
          </div>
        </div>

        <a
          href="#sobre"
          className="absolute bottom-8 left-5 z-20 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground transition hover:text-foreground sm:left-10 lg:flex anim-fade-up"
          style={delay(1800)}
        >
          <span className="relative h-10 w-px overflow-hidden bg-border">
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scroll-cue_1.8s_ease-in-out_infinite] bg-foreground" />
          </span>
          Role para ver
        </a>
      </section>

      {/* FAIXA */}
      <section className="py-6" aria-label="O que eu faço">
        <Marquee items={["Sites empresariais", "Sistemas web", "Front-end", "Back-end", "Banco de dados"]} />
        <Marquee items={["React", "TypeScript", "JavaScript", "Firebase", "SQL", "Java", "Git"]} reverse outline />
      </section>

      {/* SOBRE */}
      <section id="sobre" className="bg-card py-24 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-24">
          <SectionHead n="01 / Sobre" title="Sobre mim" />
          <div>
            <p className="reveal text-3xl font-light leading-[1.2] tracking-[-0.02em] md:text-5xl">
              Cresci vendo minha família empreender. Por isso <strong className="font-extrabold">eu programo pensando em quem vai usar.</strong>
            </p>
            <div className="mt-10 grid gap-6 text-[15px] leading-relaxed text-muted-foreground md:grid-cols-2">
              <p className="reveal" style={vars({ "--d": "100ms" })}>
                Aprendi cedo como um negócio funciona por dentro: o cliente que liga, a papelada, o caixa. Trabalhei com notas fiscais e rotinas de escritório, então antes de escrever código eu entendo o problema que o sistema precisa resolver.
              </p>
              <p className="reveal" style={vars({ "--d": "200ms" })}>
                Sou técnica em Informática pelo IFAM e já entreguei sites para empresas reais, um sistema financeiro e um TCC nota 10. Hoje estudo Full Stack com Angular no Eldorado e Cibersegurança no Santander.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* PROJETOS */}
      <section id="projetos" className="bg-card py-24 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-24">
          <SectionHead n="" title="Projetos" />
          <ol>
            {projects.map((p, i) => (
              <li key={p.title} className="reveal-row grid gap-8 py-12 first:pt-0 md:grid-cols-[0.9fr_1.3fr] md:items-center md:gap-12">
                <div className="reveal">
                  
                  <h3 className="text-[28px] font-extrabold leading-tight tracking-[-0.03em]">{p.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{p.description}</p>
                  <p className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-sm text-foreground/70">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-6 text-sm font-semibold">
                    <a href={p.url} target="_blank" rel="noopener noreferrer" className="link-line group inline-flex items-center gap-1 pb-1">
                      Ver site <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </a>
                    <a href={p.repo} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 pb-1 text-muted-foreground transition hover:text-foreground">
                      Ver código <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>
                <div className="reveal-wipe">
                  <TiltCard href={p.url} label={`Abrir o site ${p.title}`}>
                    <div className="flex items-center gap-1.5 bg-background px-4 py-2.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#d5d5d7]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#d5d5d7]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#d5d5d7]" />
                      <span className="ml-3 truncate font-mono text-[10px] text-muted-foreground">{p.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span>
                    </div>
                    <LivePreview src={p.preview} gh={p.gh} title={p.title} />
                  </TiltCard>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FERRAMENTAS */}
      <section id="ferramentas" className="bg-card py-24 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-24">
          <SectionHead n="" title="Ferramentas" />
          <ul className="grid grid-cols-3 gap-2.5 sm:gap-3 md:grid-cols-4 xl:grid-cols-6">
            {tools.map((t, i) => (
              <li
                key={t.name}
                className="reveal group flex aspect-square flex-col items-center justify-center gap-2.5 rounded-2xl sm:gap-4 sm:rounded-3xl bg-background text-foreground transition-[transform,background-color,color] duration-500 hover:-translate-y-1.5 hover:bg-foreground hover:text-background"
                style={vars({ "--d": `${(i % 6) * 60}ms` })}
              >
                {t.path ? (
                  <svg viewBox="0 0 24 24" aria-hidden className="h-7 w-7 fill-current sm:h-9 sm:w-9 transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6">
                    <path d={t.path} />
                  </svg>
                ) : (
                  t.Icon && <t.Icon aria-hidden strokeWidth={1.6} className="h-7 w-7 transition-transform sm:h-9 sm:w-9 duration-500 group-hover:scale-110 group-hover:-rotate-6" />
                )}
                <span className="text-[11px] font-semibold sm:text-[13px]">{t.name}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* MINHA JORNADA: título em cima e linha do tempo na horizontal */}
      <section id="jornada" className="py-24 md:py-32">
        <div className="container">
          <div className="reveal flex flex-wrap items-end justify-between gap-6">
            <div>
              <h2 className="text-[clamp(36px,4vw,56px)] font-black leading-[1.02] tracking-[-0.03em]">Minha jornada</h2>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">2023 → hoje</p>
            </div>
            <div className="flex gap-2">
              {[["Anterior", -1, "←"], ["Próximo", 1, "→"]].map(([label, dir, arrow]) => (
                <button
                  key={label as string}
                  type="button"
                  aria-label={`${label} da jornada`}
                  onClick={() => railRef.current?.scrollBy({ left: (dir as number) * 340, behavior: "smooth" })}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 text-lg transition hover:border-foreground hover:bg-foreground hover:text-background"
                >
                  {arrow}
                </button>
              ))}
            </div>
          </div>

          <ol
            ref={railRef}
            tabIndex={0}
            aria-label="Linha do tempo"
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                e.preventDefault();
                railRef.current?.scrollBy({ left: (e.key === "ArrowRight" ? 1 : -1) * 340, behavior: "smooth" });
              }
            }}
            className="reveal relative mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-6 outline-none [scrollbar-width:thin] focus-visible:ring-2 focus-visible:ring-foreground"
          >
            {journey.map((j) => (
              <li key={j.title} className="relative w-[min(300px,80vw)] shrink-0 snap-start">
                {/* trilho: linha que liga um ponto ao próximo */}
                <div className="relative flex h-6 items-center">
                  <span className="absolute left-0 right-[-20px] top-1/2 h-px bg-border" />
                  <span className="relative h-3 w-3 rounded-full bg-[#2563eb] ring-4 ring-background" />
                  <span className="relative ml-3 bg-background pr-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#2563eb]">{j.year}</span>
                </div>
                <article className="mt-4 flex h-[calc(100%-2.5rem)] flex-col rounded-2xl bg-card p-6 transition-transform duration-500 hover:-translate-y-1">
                  <h3 className="text-xl font-extrabold leading-tight tracking-[-0.02em]">{j.title}</h3>
                  <p className="mt-1 text-sm font-semibold text-foreground/60">{j.place}</p>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{j.text}</p>
                  {(j.metric || j.href) && (
                    <div className="mt-auto flex flex-wrap items-center gap-3 pt-4">
                      {j.metric && (
                        <span className="rounded-lg bg-foreground px-3 py-1.5 text-[12px] font-bold leading-snug text-background">{j.metric}</span>
                      )}
                      {j.href && (
                        <a href={j.href} className="link-line pb-0.5 text-sm font-semibold">
                          Ver projeto →
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FORMAÇÃO */}
      <section className="bg-card py-24 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-24">
          <SectionHead n="08 / Formação" title="Formação" />
          <ul>
            {education.map((ed, i) => (
              <li
                key={ed.title}
                className="reveal group grid gap-2 py-7 first:pt-0 transition-[padding] duration-500 md:grid-cols-[1fr_auto] md:items-baseline md:hover:pl-4"
                style={vars({ "--d": `${i * 80}ms` })}
              >
                <div>
                  <p className="text-xl font-extrabold tracking-[-0.02em] md:text-2xl">{ed.title}</p>
                  <p className="mt-1 text-[15px] text-muted-foreground">{ed.place}</p>
                </div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{ed.period}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* DOCUMENTOS */}
      <section id="documentos" className="py-24 md:py-32">
        <div className="container grid gap-12 lg:grid-cols-[300px_1fr] lg:gap-24">
          <SectionHead n="" title="Documentos" />
          <ol>
            {documents.map((d) => (
              <li key={d.tab} className="reveal-row grid gap-8 py-12 first:pt-0 md:grid-cols-[0.75fr_1.4fr] md:items-center md:gap-12">
                <div className="reveal">
                  <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{d.kind}</p>
                  <h3 className="mt-3 text-[28px] font-extrabold leading-tight tracking-[-0.03em]">{d.title}</h3>
                  {d.detail && <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{d.detail}</p>}
                  {d.file && (
                    <a
                      href={d.file}
                      download={d.name}
                      onClick={download(d.file, d.name!)}
                      className="link-line group mt-6 inline-flex items-center gap-1 pb-1 text-sm font-semibold"
                    >
                      Baixar certificado <Download className="h-4 w-4" />
                    </a>
                  )}
                </div>
                <div className="reveal-wipe">
                  <div className="overflow-hidden rounded-[18px] border border-foreground/10 bg-background shadow-[0_30px_60px_-20px_rgba(23,23,25,0.25)]">
                    <div
                      tabIndex={0}
                      role="region"
                      aria-label={`${d.kind}: ${d.title}`}
                      className={`overscroll-contain bg-[#ececee] p-3 md:p-5 ${d.pages.length > 1 ? "h-[480px] space-y-4 overflow-y-auto md:h-[640px]" : ""}`}
                    >
                      {d.pages.map((src, i) => (
                        <img key={src} src={src} alt={i === 0 ? d.alt : ""} loading="lazy" className="block w-full rounded-md shadow-[0_8px_24px_-12px_rgba(23,23,25,0.35)]" />
                      ))}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="relative overflow-hidden bg-foreground py-28 text-background md:py-40">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_70%_30%,black,transparent_70%)]" />
        <div className="container relative">
          
          <h2 className="reveal wave mt-6 text-[15vw] font-extrabold leading-[0.9] tracking-[-0.05em] md:text-[9rem]">
            {"Vamos conversar?".split("").map((c, i) => (
              <span key={i} className="wave-letter" style={{ transitionDelay: `${i * 25}ms` }}>
                {c === " " ? " " : c}
              </span>
            ))}
          </h2>
          <a
            href={`mailto:${EMAIL}`}
            className="reveal link-line mt-10 inline-block break-all pb-1 text-2xl font-light md:text-4xl"
            style={vars({ "--d": "120ms" })}
          >
            {EMAIL}
          </a>
          <div className="reveal mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 text-sm font-semibold" style={vars({ "--d": "200ms" })}>
            {socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1 text-background/80 transition hover:text-background">
                {s.label} <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ))}
            <Magnetic>
              <a
                href={CV}
                download={CV_NAME}
                onClick={downloadCV}
                className="inline-flex items-center gap-2 rounded-full bg-background px-5 py-3 text-xs font-bold uppercase tracking-[0.12em] text-foreground transition hover:bg-white/85"
              >
                Baixar currículo <Download className="h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </div>
      </section>

      <footer className="bg-foreground pb-8 text-background/50">
        <div className="container flex flex-col justify-end gap-3 pt-6 font-mono text-[10px] uppercase tracking-[0.14em] sm:flex-row">
          <a href="#inicio" className="transition hover:text-background">
            Voltar ao topo ↑
          </a>
        </div>
      </footer>
    </div>
  );
}
