import { useEffect, useRef, useState, type ReactNode } from "react";
import { birthday, spotifyEmbed } from "@/config/birthday";
import { Fog, Glitter, Moon, Particles, Placeholder, Vignette } from "./Atmosphere";
import * as sfx from "./audio";

const CHAPTERS = ["The Gates", "The Hall", "The Reveal", "The Portrait", "The Letter", "The Soundtrack", "The Last Page"];
const name = birthday.friendName;
const { castle, friendPhoto, letter } = birthday.images;
const letterText = birthday.letterText;

function Scene({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <section className={`relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden px-5 py-24 animate-fade-up ${className}`}>
      {children}
    </section>
  );
}

function CastleBackdrop() {
  return (
    <div className="absolute inset-0" style={{ transform: "translate(calc(var(--px,0) * -14px), calc(var(--py,0) * -10px))", transition: "transform 0.6s ease-out" }}>
      <div className="absolute -inset-8 bg-night" />
      {castle ? (
        <img src={castle} alt="The gothic castle at midnight" className="absolute -inset-8 h-[calc(100%+4rem)] w-[calc(100%+4rem)] object-cover opacity-80 animate-slow-zoom" style={{ objectPosition: "32% center" }} />
      ) : (
        <div className="absolute inset-x-0 bottom-[18%] flex justify-center opacity-50">
          <Placeholder label="Castle image" className="h-40 w-64" />
        </div>
      )}
      <div className="absolute inset-0" style={{ background: "linear-gradient(180deg, oklch(0.05 0 0 / 0.55), oklch(0.05 0 0 / 0.2) 40%, oklch(0.05 0 0 / 0.85))" }} />
    </div>
  );
}

function Gates({ phase }: { phase: "closed" | "open" }) {
  const panel = (side: "l" | "r") => (
    <div
      className="absolute top-0 h-full w-1/2 border-silver-dim/40"
      style={{
        [side === "l" ? "left" : "right"]: 0,
        transformOrigin: side === "l" ? "left center" : "right center",
        transform: phase === "open" ? `perspective(1400px) rotateY(${side === "l" ? 100 : -100}deg)` : "perspective(1400px) rotateY(0)",
        transition: "transform 3s cubic-bezier(.55,.05,.3,1)",
        background:
          "repeating-linear-gradient(90deg, oklch(0.14 0.003 260) 0 46px, oklch(0.1 0.002 260) 46px 50px), linear-gradient(180deg, oklch(0.16 0.003 260), oklch(0.07 0 0))",
        backgroundBlendMode: "multiply",
        borderRightWidth: side === "l" ? 2 : 0, borderLeftWidth: side === "r" ? 2 : 0,
        boxShadow: "inset 0 0 120px oklch(0 0 0 / 0.9)",
      }}
    >
      {[18, 50, 82].map((t) => (
        <div key={t} className="absolute inset-x-0 h-3 border-y border-silver-dim/50 bg-secondary" style={{ top: `${t}%` }} />
      ))}
      <div className="absolute top-1/2 h-16 w-16 -translate-y-1/2 rounded-full border-2 border-silver-dim" style={{ [side === "l" ? "right" : "left"]: 24 }} />
    </div>
  );
  return <div className="pointer-events-none fixed inset-0 z-40">{panel("l")}{panel("r")}</div>;
}

function Flash() {
  return <div className="pointer-events-none fixed inset-0 z-50 bg-silver-bright" style={{ animation: "flash 2.2s ease-out forwards" }} />;
}

function Burst() {
  return (
    <div className="pointer-events-none absolute left-1/2 top-1/3" aria-hidden>
      {Array.from({ length: 36 }, (_, i) => {
        const a = (i / 36) * Math.PI * 2;
        const r = 120 + (i % 5) * 40;
        return (
          <span key={i} className="absolute text-silver-bright" style={{
            fontSize: 8 + (i % 4) * 4,
            ["--bx" as string]: `${Math.cos(a) * r}px`, ["--by" as string]: `${Math.sin(a) * r}px`,
            animation: `burst 1.8s ease-out ${(i % 6) * 0.04}s forwards`,
          }}>✦</span>
        );
      })}
    </div>
  );
}

function Candle({ lit, i, h = 64 }: { lit: boolean; i: number; h?: number }) {
  return (
    <div className="relative flex flex-col items-center">
      <div className="relative h-8 w-4">
        <div className="absolute bottom-0 left-1/2 h-8 w-4 -translate-x-1/2 rounded-[50%_50%_40%_40%/60%_60%_40%_40%] transition-all duration-700"
          style={{
            background: "radial-gradient(ellipse at 50% 80%, oklch(1 0 0), oklch(0.92 0.02 90) 40%, oklch(0.8 0.01 260 / 0.4) 75%, transparent)",
            boxShadow: lit ? "0 0 24px 8px oklch(0.95 0.02 90 / 0.4)" : "none",
            opacity: lit ? 1 : 0, transform: lit ? "translateX(-50%) scale(1)" : "translateX(-50%) scale(0.1)",
            animation: lit ? `flicker ${1.2 + i * 0.2}s ease-in-out infinite` : "none", transformOrigin: "bottom",
          }} />
        {!lit && <div className="absolute bottom-2 left-1/2 h-6 w-3 -translate-x-1/2 rounded-full bg-silver/40 blur-sm" style={{ animation: "smoke 2.5s ease-out forwards" }} />}
      </div>
      <div className="h-1 w-px bg-foreground/70" />
      <div className="w-3 rounded-sm border border-silver-dim/40" style={{ height: h, background: "linear-gradient(90deg, oklch(0.75 0.005 260), oklch(0.95 0.003 260), oklch(0.7 0.005 260))" }} />
      <div className="h-2.5 w-7 -translate-y-px rounded-b-[50%] border border-silver-dim/50" style={{ background: "linear-gradient(180deg, oklch(0.92 0.004 260), oklch(0.4 0.01 260))" }} />
    </div>
  );
}

function Candelabra({ lit }: { lit: boolean }) {
  const arm = "linear-gradient(90deg, oklch(0.3 0.01 260), oklch(0.92 0.004 260) 45%, oklch(0.55 0.01 260) 70%, oklch(0.88 0.005 260))";
  return (
    <div className="relative flex flex-col items-center">
      <div className="flex items-end justify-center gap-8 sm:gap-12">
        <Candle i={0} lit={lit} h={56} />
        <Candle i={1} lit={lit} h={76} />
        <Candle i={2} lit={lit} h={56} />
      </div>
      <div className="h-[3px] w-52 sm:w-64" style={{ background: arm, boxShadow: "0 2px 10px oklch(0 0 0 / 0.8)" }} />
      <div className="h-10 w-1.5" style={{ background: "linear-gradient(90deg, oklch(0.35 0.01 260), oklch(0.9 0.004 260) 50%, oklch(0.4 0.01 260))" }} />
      <div className="h-2 w-24 rounded-[50%]" style={{ background: arm, boxShadow: "0 8px 26px oklch(0 0 0 / 0.85)" }} />
      <div className="mt-1 h-10 w-72 blur-2xl" style={{ background: "radial-gradient(ellipse at 50% 0%, oklch(0.9 0.01 90 / 0.16), transparent 70%)", opacity: lit ? 1 : 0.15, transition: "opacity 1.6s ease" }} />
    </div>
  );
}

function Title({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <h2 className={`text-center font-title text-xl tracking-[0.3em] text-silver-gradient uppercase sm:text-3xl ${className}`}>{children}</h2>;
}

function Divider() {
  return <div className="my-6 flex items-center gap-3 text-silver-dim" aria-hidden><span className="h-px w-16 bg-gradient-to-r from-transparent to-silver-dim" />❦<span className="h-px w-16 bg-gradient-to-l from-transparent to-silver-dim" /></div>;
}

/* ---------------- Chapters ---------------- */

function GatesScene({ onEnter, busy }: { onEnter: () => void; busy: boolean }) {
  return (
    <Scene>
      <CastleBackdrop />
      <Moon /><Fog opacity={0.6} /><Particles count={45} /><Glitter count={20} /><Vignette />
      <div className="relative z-10 flex flex-col items-center text-center">
        <p className="font-title text-[0.65rem] tracking-[0.5em] text-muted-foreground uppercase animate-fade-up">An invitation · Midnight</p>
        <h1 className="mt-6 max-w-xl font-serif text-4xl italic text-silver-gradient glow-text sm:text-6xl animate-fade-up" style={{ animationDelay: "0.4s" }}>
          A little surprise awaits you...
        </h1>
        <Divider />
        <button className="btn-silver animate-fade-up" style={{ animationDelay: "1s" }} onClick={onEnter} disabled={busy}>ENTER THE CASTLE</button>
      </div>
    </Scene>
  );
}

function HallScene({ onWish }: { onWish: () => void }) {
  const [lit, setLit] = useState(true);
  const [burst, setBurst] = useState(false);
  const wish = () => {
    setLit(false); sfx.chime();
    setTimeout(() => setBurst(true), 500);
    setTimeout(onWish, 2600);
  };
  return (
    <Scene className="bg-night">
      <Particles count={25} seed={3} /><Fog opacity={0.3} />
      <div className="pointer-events-none absolute left-1/2 top-0 h-full w-[120vmin] -translate-x-1/2 transition-opacity duration-[2000ms]"
        style={{ background: "radial-gradient(ellipse 40% 55% at 50% 50%, oklch(0.95 0.01 90 / 0.14), transparent 70%)", opacity: lit ? 1 : 0.2 }} />
      <Vignette />
      {burst && <Burst />}
      <div className="relative z-10 flex flex-col items-center text-center">
        <Title className="animate-fade-up">Tonight, this castle celebrates YOU.</Title>
        <div className="relative mt-12 animate-fade-up" style={{ animationDelay: "0.6s" }}>
          <Candelabra lit={lit} />
        </div>
        <p className="mt-10 font-serif text-xl italic text-foreground/85 animate-fade-up sm:text-2xl" style={{ animationDelay: "1.4s" }}>Close your eyes and make a wish...</p>
        <button className="btn-silver mt-8 animate-fade-up" style={{ animationDelay: "2s" }} onClick={wish} disabled={!lit}>I'VE MADE MY WISH</button>
      </div>
    </Scene>
  );
}

function RevealScene({ onNext }: { onNext: () => void }) {
  const [show, setShow] = useState(false);
  useEffect(() => { const t = setTimeout(() => setShow(true), 1400); return () => clearTimeout(t); }, []);
  return (
    <Scene className="bg-background">
      {show && (<>
        <Moon /><Particles count={50} seed={9} /><Glitter count={40} seed={11} /><Vignette />
        <div className="relative z-10 flex flex-col items-center text-center">
          <h2 className="font-display text-4xl text-silver-gradient glow-text animate-reveal-name sm:text-7xl md:text-8xl">
            HAPPY BIRTHDAY,<br />{name.toUpperCase()}!
          </h2>
          <Divider />
          <p className="font-serif text-xl italic text-foreground/85 animate-fade-up sm:text-2xl" style={{ animationDelay: "2.6s" }}>
            Today, the stars shine a little brighter for you.
          </p>
          <button className="btn-silver mt-10 animate-fade-up" style={{ animationDelay: "3.4s" }} onClick={onNext}>CONTINUE THE STORY</button>
        </div>
      </>)}
    </Scene>
  );
}

function PortraitScene({ onNext }: { onNext: () => void }) {
  return (
    <Scene className="bg-night">
      <Particles count={20} seed={13} /><Vignette />
      <div className="pointer-events-none absolute inset-0" style={{ background: "radial-gradient(ellipse 35% 50% at 50% 45%, oklch(0.9 0.005 260 / 0.12), transparent 70%)" }} />
      <div className="relative z-10 flex flex-col items-center">
        <div className="relative p-3 sm:p-5" style={{
          background: "linear-gradient(135deg, oklch(0.5 0.01 260), oklch(0.92 0.004 260) 30%, oklch(0.45 0.01 260) 55%, oklch(0.85 0.005 260) 80%, oklch(0.5 0.01 260))",
          boxShadow: "0 30px 80px oklch(0 0 0 / 0.9), var(--glow-silver)",
        }}>
          {["-top-3 -left-3", "-top-3 -right-3", "-bottom-3 -left-3", "-bottom-3 -right-3"].map((p) => (
            <span key={p} className={`absolute ${p} text-2xl text-silver-bright`} aria-hidden>❖</span>
          ))}
          <div className="border border-background bg-background p-1.5">
            <div className="animate-portrait">
              {friendPhoto ? <img src={friendPhoto} alt={`Portrait of ${name}`} className="block max-h-[62svh] w-auto max-w-[80vw]" />
                : <Placeholder label="Your friend's photograph" className="h-80 w-60 sm:h-96 sm:w-72" />}
            </div>
          </div>
        </div>
        <p className="mt-10 font-title text-xs tracking-[0.4em] text-silver animate-fade-up" style={{ animationDelay: "2.5s" }}>A MOMENT WORTH REMEMBERING.</p>
        <button className="btn-silver mt-8 animate-fade-up" style={{ animationDelay: "3s" }} onClick={onNext}>CONTINUE</button>
      </div>
    </Scene>
  );
}

function LetterPaper() {
  return (
    <div className="relative px-6 py-10 sm:px-14 sm:py-14" style={{
      background: "linear-gradient(180deg, oklch(0.14 0.004 260), oklch(0.09 0.003 260) 55%, oklch(0.115 0.004 260))",
      boxShadow: "inset 0 0 90px oklch(0 0 0 / 0.75)",
    }}>
      <div className="pointer-events-none absolute inset-3 border border-silver-dim/25" aria-hidden />
      <div className="pointer-events-none absolute inset-0" aria-hidden
        style={{ background: "radial-gradient(ellipse 65% 40% at 50% 0%, oklch(0.9 0.005 260 / 0.08), transparent 70%)" }} />
      <p className="text-center font-title text-xs tracking-[0.35em] text-silver-dim uppercase sm:text-sm">{letterText.salutation}</p>
      <Divider />
      <div className="text-left font-serif text-lg leading-relaxed text-foreground/85 sm:text-xl sm:leading-8 space-y-5">
        {letterText.paragraphs.map((p, i) => p.emphasis ? (
          <p key={i} className="py-3 text-center font-serif text-2xl italic text-silver-gradient glow-text sm:text-3xl">{p.text}</p>
        ) : (
          <p key={i} className={i === 0 ? "first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-display first-letter:text-6xl first-letter:leading-[0.75] first-letter:text-silver-bright" : ""}>{p.text}</p>
        ))}
      </div>
      <div className="mt-10 text-right">
        <p className="font-serif text-lg italic text-foreground/80">{letterText.closing}</p>
        <p className="mt-2 font-display text-2xl text-silver-gradient">{letterText.signature}</p>
      </div>
    </div>
  );
}

function LetterScene({ opened, setOpened, onNext }: { opened: boolean; setOpened: (b: boolean) => void; onNext: () => void }) {
  const [stage, setStage] = useState(opened ? 3 : 0); // 0 sealed,1 flap,2 slide,3 reading
  const open = () => {
    sfx.paper(); setStage(1);
    setTimeout(() => { setStage(2); sfx.paper(); }, 1100);
    setTimeout(() => { setStage(3); setOpened(true); }, 2600);
  };
  const isPdf = /\.pdf($|\?)/i.test(letter);
  return (
    <Scene className="bg-night">
      <Particles count={20} seed={17} /><Fog opacity={0.25} /><Vignette />
      <div className="relative z-10 flex w-full flex-col items-center text-center">
        <Title>A LETTER FOR YOU</Title>
        <p className="mt-4 font-serif text-lg italic text-foreground/80">Some words deserve their own little moment.</p>

        {stage < 3 && (
          <div className="relative mt-14 h-52 w-80 sm:h-60 sm:w-[26rem]" style={{ perspective: 1000 }}>
            {/* letter inside */}
            <div className="absolute inset-x-6 top-4 h-[85%] border border-silver-dim/40 bg-secondary transition-transform duration-[1400ms] ease-out"
              style={{ transform: stage >= 2 ? "translateY(-75%)" : "translateY(0)", zIndex: stage >= 2 ? 3 : 1 }}>
              <div className="m-3 h-2 w-2/3 bg-silver-dim/30" /><div className="mx-3 h-2 w-1/2 bg-silver-dim/30" />
            </div>
            {/* body */}
            <div className="absolute inset-0 z-[2] border border-silver-dim/50"
              style={{ background: "linear-gradient(160deg, oklch(0.2 0.003 260), oklch(0.12 0.002 260))", clipPath: "polygon(0 0, 50% 55%, 100% 0, 100% 100%, 0 100%)", boxShadow: "inset 0 0 40px oklch(0 0 0 / 0.7)" }}>
              <div className="absolute inset-2 border border-silver-dim/30" />
            </div>
            {/* flap */}
            <div className="absolute inset-x-0 top-0 z-[4] h-[58%] origin-top transition-transform duration-1000"
              style={{ transform: stage >= 1 ? "rotateX(180deg)" : "rotateX(0)", zIndex: stage >= 1 ? 0 : 4 }}>
              <div className="h-full w-full" style={{ background: "linear-gradient(180deg, oklch(0.24 0.003 260), oklch(0.15 0.002 260))", clipPath: "polygon(0 0, 100% 0, 50% 100%)" }} />
            </div>
            {/* seal */}
            <div className="absolute left-1/2 top-[50%] z-[5] flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-display text-lg text-background transition-all duration-700"
              style={{ background: "radial-gradient(circle at 35% 30%, oklch(0.97 0.003 260), oklch(0.65 0.01 260) 60%, oklch(0.45 0.01 260))", boxShadow: "0 4px 14px oklch(0 0 0 / 0.7)", opacity: stage >= 1 ? 0 : 1, transform: `translate(-50%,-50%) scale(${stage >= 1 ? 1.4 : 1})` }}>
              {name[0]}
            </div>
          </div>
        )}
        {stage === 0 && <button className="btn-silver mt-12" onClick={open}>OPEN YOUR LETTER</button>}

        {stage === 3 && (
          <div className="mt-10 w-full max-w-3xl animate-fade-up">
            <div className="border border-silver-dim/50 bg-card p-2 shadow-glow sm:p-3">
              {letter ? (isPdf
                ? <iframe src={letter} title="Your letter" className="h-[75svh] w-full bg-foreground" />
                : <a href={letter} target="_blank" rel="noreferrer" title="Open full size"><img src={letter} alt="Your personal letter" className="block h-auto w-full" style={{ transformOrigin: "top", animation: "fade-up 2s ease both" }} /></a>)
                : letterText.paragraphs.length ? <LetterPaper />
                : <Placeholder label="Your personal letter" className="h-[50svh] w-full" />}
            </div>
            {letter && !isPdf && <p className="mt-3 text-sm text-muted-foreground">Tap the letter to view it full size.</p>}
            <button className="btn-silver mt-10" onClick={onNext}>THE SOUNDTRACK AWAITS</button>
          </div>
        )}
      </div>
    </Scene>
  );
}

function Waves({ active }: { active: boolean }) {
  return (
    <div className="flex h-5 items-end gap-[3px]" aria-hidden>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className="h-full w-[3px] origin-bottom bg-silver" style={{ animation: `wave ${0.8 + i * 0.15}s ease-in-out ${i * 0.1}s infinite`, opacity: active ? 1 : 0.35, animationPlayState: active ? "running" : "paused" }} />
      ))}
    </div>
  );
}

function SoundtrackScene({ onNext }: { onNext: () => void }) {
  const [sel, setSel] = useState<number | null>(null);
  const cur = sel !== null ? birthday.songs[sel] : null;
  const embed = cur ? spotifyEmbed(cur.spotifyUrl) : null;
  return (
    <Scene className="bg-night">
      <Particles count={20} seed={21} /><Vignette />
      <div className="relative z-10 w-full max-w-2xl">
        <Title>THE SOUNDTRACK OF YOUR DAY</Title>
        <p className="mt-4 text-center font-serif text-lg italic text-foreground/80">Six songs, six little pieces of magic.</p>
        <div className="mt-10 border border-silver-dim/50 bg-card/80 p-3 shadow-glow backdrop-blur sm:p-5">
          <div className="mb-4 flex items-center justify-between border-b border-silver-dim/30 pb-3">
            <span className="font-title text-[0.65rem] tracking-[0.4em] text-muted-foreground">SIDE A · VI TRACKS</span>
            <Waves active={sel !== null} />
          </div>
          {embed && (
            <iframe key={embed} src={embed} title={`${cur?.title} on Spotify`} className="mb-4 h-[152px] w-full rounded-xl border-0" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" />
          )}
          <ol className="divide-y divide-silver-dim/20">
            {birthday.songs.map((s, i) => {
              const has = !!s.spotifyUrl;
              const active = sel === i;
              return (
                <li key={i} className={`flex items-center gap-3 py-3 transition-colors sm:gap-4 ${active ? "bg-accent/50" : ""}`}>
                  <span className="w-6 text-center font-title text-sm text-silver-dim">{["I", "II", "III", "IV", "V", "VI"][i]}</span>
                  {s.artwork ? <img src={s.artwork} alt="" className="h-12 w-12 border border-silver-dim/40 object-cover" />
                    : <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-silver-dim/40 bg-secondary text-silver-dim">♪</div>}
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 font-title text-sm tracking-wider text-foreground">{s.title}</p>
                    <p className="truncate text-sm italic text-muted-foreground">{s.artist}</p>
                  </div>
                  {has ? (
                    <div className="flex gap-2">
                      {spotifyEmbed(s.spotifyUrl) && (
                        <button aria-label={`Play ${s.title}`} onClick={() => setSel(active ? null : i)}
                          className="flex h-10 w-10 items-center justify-center rounded-full border border-silver-dim text-silver-bright transition hover:shadow-glow">
                          {active ? "❚❚" : "▶"}
                        </button>
                      )}
                      <a href={s.spotifyUrl} target="_blank" rel="noreferrer" aria-label={`Open ${s.title} in Spotify`}
                        className="flex h-10 items-center border border-silver-dim px-3 font-title text-[0.6rem] tracking-[0.2em] text-silver transition hover:shadow-glow">OPEN</a>
                    </div>
                  ) : (
                    <span className="font-title text-[0.55rem] tracking-[0.2em] text-muted-foreground">LINK SOON</span>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
        <div className="mt-10 text-center"><button className="btn-silver" onClick={onNext}>THE LAST PAGE</button></div>
      </div>
    </Scene>
  );
}

function FinaleScene({ onRestart }: { onRestart: () => void }) {
  return (
    <Scene>
      <CastleBackdrop />
      <Moon /><Fog opacity={0.7} /><Particles count={55} seed={31} /><Glitter count={45} seed={33} /><Vignette />
      <div className="relative z-10 flex flex-col items-center text-center" style={{ animation: "final-fade 22s ease forwards" }}>
        <p className="max-w-2xl font-serif text-3xl italic text-silver-gradient glow-text animate-fade-up sm:text-5xl" style={{ animationDelay: "0.6s" }}>
          May your wishes find their way to the stars.
        </p>
        <Divider />
        <p className="font-display text-2xl text-silver glow-text animate-fade-up sm:text-4xl" style={{ animationDelay: "3s", animationDuration: "3s" }}>
          Happy Birthday, {name}. 🖤
        </p>
        <button className="mt-16 font-title text-[0.65rem] tracking-[0.4em] text-muted-foreground transition hover:text-silver-bright animate-fade-up" style={{ animationDelay: "6s" }} onClick={onRestart}>
          ↺ BEGIN THE STORY AGAIN
        </button>
      </div>
    </Scene>
  );
}

/* ---------------- Controller ---------------- */

export function Story() {
  const [ch, setCh] = useState(0);
  const [reached, setReached] = useState(0);
  const [gates, setGates] = useState<null | "closed" | "open">(null);
  const [flash, setFlash] = useState(false);
  const [dark, setDark] = useState(false);
  const [letterOpened, setLetterOpened] = useState(false);
  const [music, setMusic] = useState(false);
  const [muted, setMuted] = useState(false);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const saved = Number(sessionStorage.getItem("castle-reached") || 0);
    if (saved > 0) setReached(saved);
  }, []);
  useEffect(() => { sessionStorage.setItem("castle-reached", String(reached)); }, [reached]);

  const go = (n: number, fx = true) => {
    if (fx) sfx.whoosh();
    setDark(true);
    setTimeout(() => {
      setCh(n); setReached((r) => Math.max(r, n)); window.scrollTo({ top: 0 });
      setDark(false);
    }, 700);
  };

  const enter = () => {
    sfx.doorSound();
    setGates("closed");
    setTimeout(() => { setCh(1); setReached((r) => Math.max(r, 1)); setGates("open"); setFlash(true); }, 900);
    setTimeout(() => { setGates(null); setFlash(false); }, 4200);
  };

  const onMove = (e: React.PointerEvent) => {
    const el = root.current; if (!el) return;
    el.style.setProperty("--px", String(e.clientX / window.innerWidth - 0.5));
    el.style.setProperty("--py", String(e.clientY / window.innerHeight - 0.5));
  };

  return (
    <div ref={root} onPointerMove={onMove} className="relative min-h-[100svh] bg-background text-foreground">
      {/* progress */}
      <nav aria-label="Chapters" className="fixed left-1/2 top-4 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full border border-silver-dim/30 bg-background/60 px-3 py-2 backdrop-blur">
        <button aria-label="Previous chapter" disabled={ch === 0} onClick={() => go(ch - 1)} className="px-1 text-silver disabled:opacity-20">‹</button>
        {CHAPTERS.map((c, i) => (
          <button key={c} title={c} aria-label={`Chapter ${i + 1}: ${c}`} aria-current={i === ch} disabled={i > reached || i === ch}
            onClick={() => go(i)}
            className={`h-2 rounded-full transition-all duration-500 ${i === ch ? "w-6 bg-silver-bright shadow-glow" : i <= reached ? "w-2 bg-silver-dim hover:bg-silver" : "w-2 bg-secondary"}`} />
        ))}
        <button aria-label="Next chapter" disabled={ch >= reached} onClick={() => go(ch + 1)} className="px-1 text-silver disabled:opacity-20">›</button>
      </nav>
      <p className="fixed left-1/2 top-14 z-30 -translate-x-1/2 font-title text-[0.55rem] tracking-[0.4em] text-muted-foreground uppercase">
        Chapter {["I", "II", "III", "IV", "V", "VI", "VII"][ch]} · {CHAPTERS[ch]}
      </p>

      {/* audio controls */}
      <div className="fixed bottom-4 right-4 z-30 flex gap-2">
        <button onClick={() => { const m = !music; setMusic(m); sfx.toggleMusic(m); }} aria-pressed={music}
          className="flex h-10 items-center gap-2 rounded-full border border-silver-dim/50 bg-background/70 px-4 font-title text-[0.6rem] tracking-[0.25em] text-silver backdrop-blur transition hover:shadow-glow">
          ♫ {music ? "MUSIC ON" : "MUSIC OFF"}
        </button>
        <button onClick={() => { const m = !muted; setMuted(m); sfx.setMuted(m); }} aria-label={muted ? "Unmute" : "Mute"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-silver-dim/50 bg-background/70 text-silver backdrop-blur transition hover:shadow-glow">
          {muted ? "🔇" : "🔊"}
        </button>
      </div>

      <div key={ch}>
        {ch === 0 && <GatesScene onEnter={enter} busy={gates !== null} />}
        {ch === 1 && <HallScene onWish={() => go(2, false)} />}
        {ch === 2 && <RevealScene onNext={() => go(3)} />}
        {ch === 3 && <PortraitScene onNext={() => go(4)} />}
        {ch === 4 && <LetterScene opened={letterOpened} setOpened={setLetterOpened} onNext={() => go(5)} />}
        {ch === 5 && <SoundtrackScene onNext={() => go(6)} />}
        {ch === 6 && <FinaleScene onRestart={() => go(0)} />}
      </div>

      <div className="pointer-events-none fixed inset-0 z-20 bg-background transition-opacity duration-700" style={{ opacity: dark ? 1 : 0 }} />
      {gates && <Gates phase={gates} />}
      {flash && <Flash />}
    </div>
  );
}
