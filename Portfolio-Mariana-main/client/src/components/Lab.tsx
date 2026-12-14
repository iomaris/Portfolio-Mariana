import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

// Telas em public/lab/<slug>/; cada uma tem um back-end numa linguagem diferente (no ZIP do laboratório).
const LAB = [
  ["usuarios", "Cadastro de usuários", "Python"],
  ["tarefas", "Lista de tarefas", "TypeScript"],
  ["calculadora", "Calculadora financeira", "Ruby"],
  ["biblioteca", "Biblioteca", "PHP"],
  ["moedas", "Conversor de moedas", "Rust"],
  ["estoque", "Estoque", "Go"],
  ["api-rest", "API REST de usuários", "Java · Spring"],
  ["autenticacao", "Autenticação", "Node.js"],
  ["dashboard", "Dashboard", "SQL"],
  ["agendamento", "Agendamento", "Java"],
  ["ecommerce", "E-commerce", "TypeScript"],
  ["financeiro", "Controle financeiro", "C++"],
  ["vagas", "Vagas de emprego", "Rust"],
  ["helpdesk", "Help Desk", "PHP"],
  ["erp", "ERP", "Go"],
] as const;

export default function Lab() {
  const [aberto, setAberto] = useState<(typeof LAB)[number] | null>(null);

  return (
    <section id="laboratorio" className="py-24 md:py-32">
      <div className="container">
        <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-[clamp(36px,4vw,56px)] font-black leading-[1.02] tracking-[-0.03em]">Laboratório</h2>
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">15 sistemas · 10 linguagens</p>
        </div>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {LAB.map((p, i) => (
            <li key={p[0]} className="reveal" style={{ "--d": `${(i % 3) * 80}ms` } as React.CSSProperties}>
              <button type="button" onClick={() => setAberto(p)} className="group block w-full text-left" aria-label={`Abrir ${p[1]}`}>
                <div className="relative overflow-hidden rounded-[18px] border border-foreground/10 bg-card shadow-[0_24px_50px_-30px_rgba(23,23,25,0.45)]">
                  <img src={`lab/_thumbs/${p[0]}.webp`} alt="" loading="lazy" width={800} height={500} className="block aspect-[16/10] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.04]" />
                  <span className="absolute bottom-3 left-3 rounded-full bg-background/90 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] backdrop-blur">{String(i + 1).padStart(2, "0")}</span>
                  <span className="absolute inset-0 flex items-center justify-center bg-foreground/0 opacity-0 transition duration-500 group-hover:bg-foreground/35 group-hover:opacity-100">
                    <span className="translate-y-2 rounded-full bg-background px-4 py-2 text-sm font-bold transition duration-500 group-hover:translate-y-0">Abrir</span>
                  </span>
                </div>
                <div className="mt-4 flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-extrabold tracking-[-0.02em]">{p[1]}</h3>
                  <span className="shrink-0 font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{p[2]}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      </div>

      <Dialog open={!!aberto} onOpenChange={(v) => !v && setAberto(null)}>
        <DialogContent className="flex h-[88svh] max-w-[calc(100%-1.5rem)] flex-col gap-0 overflow-hidden p-0 sm:max-w-6xl">
          {aberto && (
            <>
              <div className="flex items-center gap-3 border-b border-foreground/10 py-3 pl-5 pr-12">
                <DialogTitle className="text-base font-extrabold">{aberto[1]}</DialogTitle>
                <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted-foreground">{aberto[2]}</span>
                <a href={`lab/${aberto[0]}/`} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-1 text-sm font-semibold text-muted-foreground transition hover:text-foreground">
                  Nova aba <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <iframe src={`lab/${aberto[0]}/`} title={aberto[1]} className="w-full flex-1 bg-[#f4f3f1]" />
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
