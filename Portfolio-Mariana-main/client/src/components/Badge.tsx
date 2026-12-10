import { useEffect, useRef, useState } from "react";

// Crachá pendurado num cordão: arraste para balançar, clique (ou Enter) para virar.
// Física de pêndulo simples; o loop só roda enquanto o crachá se mexe.
const G = 2600; // "gravidade" em px/s², ajustada a olho para o balanço parecer natural
const DAMP = 0.985; // perda de energia por quadro
const MAX = 1.25; // ângulo máximo (rad) ao arrastar

export default function Badge() {
  const rigRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const [flipped, setFlipped] = useState(false);
  const kickRef = useRef(() => {});
  const s = useRef({ th: 0.45, w: 0, drag: false, moved: 0, t0: 0, lastTh: 0, lastT: 0, raf: 0, len: 300 });

  useEffect(() => {
    const st = s.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) st.th = 0;

    const paint = () => {
      if (rigRef.current) rigRef.current.style.transform = `rotate(${st.th}rad)`;
      // o cartão atrasa um pouco em relação ao cordão, como um objeto pendurado de verdade
      if (cardRef.current) cardRef.current.style.transform = `rotate(${Math.max(-0.35, Math.min(0.35, -st.w * 0.06))}rad)`;
    };

    let last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      if (!st.drag) {
        st.w += (-G / st.len) * Math.sin(st.th) * dt;
        st.w *= DAMP;
        st.th += st.w * dt;
      }
      paint();
      if (st.drag || Math.abs(st.w) > 0.002 || Math.abs(st.th) > 0.002) st.raf = requestAnimationFrame(step);
      else {
        st.th = st.w = 0;
        paint();
        st.raf = 0;
      }
    };
    const kick = () => {
      if (!st.raf) {
        last = performance.now();
        st.raf = requestAnimationFrame(step);
      }
    };
    kickRef.current = kick;

    const measure = () => {
      const rig = rigRef.current;
      if (rig) st.len = rig.offsetHeight * 0.8;
    };
    measure();
    window.addEventListener("resize", measure);
    reduce ? paint() : kick();
    return () => {
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(st.raf);
    };
  }, []);

  const onDown = (e: React.PointerEvent) => {
    const st = s.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    st.drag = true;
    st.moved = 0;
    st.t0 = performance.now();
    st.lastTh = st.th;
    st.lastT = st.t0;
    kickRef.current();
  };

  const onMove = (e: React.PointerEvent) => {
    const st = s.current;
    const rig = rigRef.current;
    if (!st.drag || !rig) return;
    const pivot = rig.parentElement!.getBoundingClientRect();
    const ax = pivot.left + pivot.width / 2;
    const th = Math.max(-MAX, Math.min(MAX, Math.atan2(ax - e.clientX, e.clientY - pivot.top)));
    st.moved += Math.abs(e.movementX) + Math.abs(e.movementY);
    const now = performance.now();
    const dt = Math.max((now - st.lastT) / 1000, 1 / 120);
    st.w = (th - st.lastTh) / dt;
    st.lastTh = st.th = th;
    st.lastT = now;
  };

  const onUp = () => {
    const st = s.current;
    if (!st.drag) return;
    st.drag = false;
    st.w = Math.max(-8, Math.min(8, st.w));
    // toque curto sem arrastar = virar o crachá
    if (st.moved < 6 && performance.now() - st.t0 < 350) setFlipped((f) => !f);
    kickRef.current();
  };

  return (
    <div className="relative flex h-full w-full justify-center select-none" aria-label="Crachá interativo da Mariana">
      {/* ponto de fixação do cordão */}
      <div ref={rigRef} className="relative flex h-full origin-top flex-col items-center will-change-transform">
        {/* cordão */}
        <div className="relative w-7 flex-1 overflow-hidden bg-foreground shadow-[inset_-3px_0_0_rgba(255,255,255,0.08)]">
          <div className="absolute inset-x-0 top-0 flex flex-col items-center gap-6 pt-6 font-mono text-[9px] font-bold uppercase tracking-[0.3em] text-background/80 [writing-mode:vertical-rl]">
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i}>iomaris ✦ dev</span>
            ))}
          </div>
        </div>
        {/* presilha */}
        <div className="h-3 w-9 rounded-b-sm bg-[#9a9aa0]" />
        <div className="-mt-0.5 h-5 w-5 rounded-full border-[3px] border-[#9a9aa0]" />

        <div ref={cardRef} className="-mt-2.5 origin-top will-change-transform [perspective:1200px]">
          <button
            type="button"
            onPointerDown={onDown}
            onPointerMove={onMove}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                s.current.w += e.key === "ArrowLeft" ? -2.5 : 2.5;
                kickRef.current();
              }
            }}
            onClick={(e) => {
              // Enter/Espaço chegam como clique sem ponteiro (detail 0)
              if (e.detail === 0) setFlipped((f) => !f);
            }}
            aria-pressed={flipped}
            aria-label={`Crachá da Mariana Cardoso, ${flipped ? "verso" : "frente"}. Clique para virar; setas para balançar.`}
            data-cursor={flipped ? "Virar" : "Arraste"}
            className="relative block h-[300px] w-[210px] cursor-grab touch-none rounded-[18px] outline-none active:cursor-grabbing focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-4 sm:h-[370px] sm:w-[260px]"
          >
            <div
              className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] [transform-style:preserve-3d]"
              style={{ transform: flipped ? "rotateY(180deg)" : "none" }}
            >
              {/* FRENTE */}
              <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[18px] bg-background p-4 text-left shadow-[0_40px_70px_-25px_rgba(23,23,25,0.45),0_0_0_1px_rgba(23,23,25,0.08)] [backface-visibility:hidden] sm:p-5">
                <div className="mx-auto h-2 w-12 rounded-full bg-card shadow-[inset_0_1px_2px_rgba(0,0,0,0.25)]" />
                <div className="mt-3 flex items-center justify-between font-mono text-[8px] uppercase tracking-[0.18em] text-muted-foreground sm:text-[9px]">
                  <span>Portfólio / 2026</span>
                  <span>Nº 092</span>
                </div>
                <img
                  src="images/cracha-foto.webp"
                  alt="Foto da Mariana Cardoso"
                  draggable={false}
                  className="mt-3 aspect-[4/3] w-full rounded-xl object-cover object-[50%_30%] grayscale"
                />
                <p className="mt-3 text-[20px] font-extrabold leading-none tracking-[-0.03em] sm:text-[24px]">Mariana Cardoso</p>
                <p className="mt-1.5 text-[11px] font-semibold leading-snug text-foreground/70 sm:text-[12px]">
                  Desenvolvedora
                  <br />Full Stack Júnior
                </p>
                <div className="mt-auto flex items-end justify-between pt-2 font-mono text-[8px] uppercase tracking-[0.16em] text-muted-foreground sm:text-[9px]">
                  <span>Manaus · AM</span>
                  <span className="flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ff3355]" /> Disponível
                  </span>
                </div>
              </div>

              {/* VERSO */}
              <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[18px] bg-foreground p-5 text-left text-background shadow-[0_40px_70px_-25px_rgba(23,23,25,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="mx-auto h-2 w-12 rounded-full bg-background/15" />
                <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.18em] text-background/50">Acesso liberado para</p>
                <p className="mt-2 text-[17px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[20px]">
                  Sites e sistemas web, do layout ao banco de dados.
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em]">
                  {["React", "TypeScript", "JavaScript", "Firebase", "SQL", "Java", "Git"].map((t) => (
                    <li key={t} className="rounded-full border border-background/25 px-2 py-0.5">
                      {t}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto space-y-1 font-mono text-[9px] uppercase tracking-[0.14em] text-background/70 sm:text-[10px]">
                  <p>github.com/iomaris</p>
                  <p>linkedin · mariana-cardoso</p>
                  <p className="pt-2 text-[#ff3355]">● Início imediato</p>
                </div>
                {/* "código de barras" decorativo */}
                <div aria-hidden className="mt-3 flex h-6 gap-[2px] opacity-60">
                  {"2112311213121131211231".split("").map((n, i) => (
                    <span key={i} className="bg-background" style={{ width: Number(n) }} />
                  ))}
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
