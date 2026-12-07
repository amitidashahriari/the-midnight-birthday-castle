import { useMemo } from "react";

const rand = (i: number, s: number) => {
  const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

export function Particles({ count = 40, seed = 1 }: { count?: number; seed?: number }) {
  const ps = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: rand(i, seed) * 100,
        size: 1 + rand(i, seed + 1) * 3,
        dur: 14 + rand(i, seed + 2) * 22,
        delay: -rand(i, seed + 3) * 30,
        dx: (rand(i, seed + 4) - 0.5) * 120,
        o: 0.3 + rand(i, seed + 5) * 0.7,
      })),
    [count, seed],
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {ps.map((p, i) => (
        <span
          key={i}
          className="absolute rounded-full bg-silver-bright"
          style={{
            left: `${p.left}%`, bottom: "-10px", width: p.size, height: p.size,
            boxShadow: "0 0 6px var(--silver-bright)",
            animation: `float-up ${p.dur}s linear ${p.delay}s infinite`,
            ["--dx" as string]: `${p.dx}px`, ["--o" as string]: p.o,
          }}
        />
      ))}
    </div>
  );
}

export function Glitter({ count = 30, seed = 7 }: { count?: number; seed?: number }) {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          className="absolute text-silver-bright"
          style={{
            left: `${rand(i, seed) * 100}%`, top: `${rand(i, seed + 1) * 100}%`,
            fontSize: 6 + rand(i, seed + 2) * 10,
            animation: `twinkle ${2 + rand(i, seed + 3) * 4}s ease-in-out ${rand(i, seed + 4) * 4}s infinite`,
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}

export function Fog({ opacity = 0.5 }: { opacity?: number }) {
  const layer = (dur: number, bottom: string, op: number, rev = false) => (
    <div
      className="absolute left-0 h-[45%] w-[200%]"
      style={{
        bottom, opacity: op,
        background:
          "radial-gradient(ellipse 30% 60% at 20% 60%, oklch(0.8 0.005 260 / 0.35), transparent 70%), radial-gradient(ellipse 25% 50% at 55% 50%, oklch(0.75 0.005 260 / 0.3), transparent 70%), radial-gradient(ellipse 30% 55% at 85% 65%, oklch(0.8 0.005 260 / 0.3), transparent 70%)",
        filter: "blur(30px)",
        animation: `fog-drift ${dur}s linear infinite ${rev ? "reverse" : ""}`,
      }}
    />
  );
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" style={{ opacity }} aria-hidden>
      {layer(60, "-10%", 0.9)}
      {layer(90, "5%", 0.6, true)}
    </div>
  );
}

export function Moon() {
  return (
    <div
      className="pointer-events-none absolute -top-24 right-[-10%] h-[60vmin] w-[60vmin] rounded-full"
      style={{
        background: "radial-gradient(circle, oklch(0.97 0.004 260 / 0.35) 0%, oklch(0.9 0.005 260 / 0.1) 35%, transparent 70%)",
        animation: "moon-pulse 8s ease-in-out infinite",
      }}
      aria-hidden
    />
  );
}

export function Vignette() {
  return (
    <div
      className="pointer-events-none absolute inset-0"
      style={{ background: "radial-gradient(ellipse at center, transparent 35%, oklch(0.03 0 0 / 0.85) 100%)" }}
      aria-hidden
    />
  );
}

/** Ornate empty frame shown until a personal image is set in src/config/birthday.ts */
export function Placeholder({ label, className = "" }: { label: string; className?: string }) {
  return (
    <div className={`flex items-center justify-center border border-silver-dim/40 bg-card/60 p-6 text-center ${className}`}>
      <div>
        <div className="text-2xl text-silver-dim">❦</div>
        <p className="mt-2 font-title text-[0.65rem] tracking-[0.3em] text-muted-foreground uppercase">{label}</p>
      </div>
    </div>
  );
}
