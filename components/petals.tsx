"use client";
import { useCallback, useEffect, useState, type CSSProperties } from "react";

type Petal = { id: number; style: CSSProperties };
let uid = 0;

/** Pétalas caindo. `burst` solta um punhado novo a cada mudança; `active` mantém um fio contínuo. */
export function Petals({ active, burst }: { active: boolean; burst: number }) {
  const [petals, setPetals] = useState<Petal[]>([]);

  const spawn = useCallback((n: number) => {
    const fresh = Array.from({ length: n }, () => {
      const id = ++uid;
      const style = {
        left: `${Math.random() * 100}vw`,
        "--dx": `${Math.random() * 160 - 80}px`,
        "--r": `${Math.random() * 720}deg`,
        animationDuration: `${5 + Math.random() * 5}s`,
        animationDelay: `${Math.random() * 2}s`,
        scale: `${0.6 + Math.random() * 0.8}`,
      } as CSSProperties;
      setTimeout(() => setPetals((p) => p.filter((x) => x.id !== id)), 12000);
      return { id, style };
    });
    setPetals((p) => [...p, ...fresh]);
  }, []);

  useEffect(() => { if (burst > 0) spawn(burst === 1 ? 26 : 18); }, [burst, spawn]);
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => spawn(2), 3500);
    return () => clearInterval(t);
  }, [active, spawn]);

  return <>{petals.map((p) => <div key={p.id} className="petal" style={p.style} aria-hidden />)}</>;
}
