"use client";
import Image from "next/image";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Countdown } from "@/components/countdown";
import { Petals } from "@/components/petals";
import { RsvpForm } from "@/components/rsvp-form";
import { calendarUrl, event, mapsUrl } from "@/lib/event";

const rose = { src: "/rose.jpg", width: 380, height: 545, alt: "Rosa encantada em redoma de vidro" };

export default function Page() {
  const [open, setOpen] = useState(false);
  const [burst, setBurst] = useState(0);
  const release = () => setBurst((b) => b + 1);
  const enter = () => { setOpen(true); release(); };

  return (
    <>
      <div aria-hidden className="fixed inset-0 -z-10 scale-110 bg-cover bg-center blur-[6px] brightness-[.45]" style={{ backgroundImage: "url(/bg.jpg)" }} />
      <div aria-hidden className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_30%,hsl(var(--background))_100%)]" />
      <Petals active={open} burst={burst} />

      <div className={`fixed inset-0 z-30 flex flex-col items-center justify-center gap-4 bg-[radial-gradient(circle_at_50%_45%,#2a0a10,hsl(var(--background))_70%)] p-5 transition-all duration-1000 ${open ? "invisible opacity-0" : ""}`}>
        <p className="font-display text-sm uppercase tracking-[.3em] text-primary">Você foi convidado(a)</p>
        <button onClick={enter} aria-label="Abrir convite" className="float rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
          <Image {...rose} priority className="h-auto w-[min(60vw,250px)] drop-shadow-[0_0_30px_rgba(232,163,61,.55)]" />
        </button>
        <p className="font-script text-6xl text-primary">{event.name}</p>
        <Button onClick={enter}>Abrir convite</Button>
      </div>

      <main className={`transition-opacity duration-[1500ms] ${open ? "opacity-100" : "opacity-0"}`}>
        <section className="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-5 pt-10">
          <p className="font-display text-sm uppercase tracking-[.3em] text-primary">{event.theme}</p>
          <button onClick={release} aria-label="Soltar pétalas" className="float my-4 rounded-full">
            <Image {...rose} className="h-auto w-[min(48vw,210px)] drop-shadow-[0_0_30px_rgba(232,163,61,.55)]" />
          </button>
          <p className="font-display text-lg uppercase tracking-[.3em] text-primary">XV Anos</p>
          <h1 className="font-script text-gold text-[clamp(4.2rem,22vw,7rem)] leading-none">{event.name}</h1>
          <div className="divider" />
          <p className="italic">Uma noite de encanto está prestes a começar</p>
          <p className="mt-2 font-display text-base uppercase tracking-[.3em] text-primary">19 de março de 2027</p>
          <p className="mt-8 text-sm opacity-70">Toque na rosa para soltar pétalas ✦</p>
        </section>

        <section className="mx-auto max-w-xl px-5 py-14">
          <p className="font-display text-sm uppercase tracking-[.3em] text-primary">Faltam apenas</p>
          <Countdown />
        </section>

        <section className="mx-auto max-w-xl space-y-4 px-5 py-14">
          <Card><CardHeader><CardTitle>Data</CardTitle></CardHeader><CardContent>{event.dateLabel}</CardContent></Card>
          <Card><CardHeader><CardTitle>Horário</CardTitle></CardHeader><CardContent>{event.time}</CardContent></Card>
          <Card><CardHeader><CardTitle>Local</CardTitle></CardHeader><CardContent>{event.venue}<br />{event.address}<br />{event.city}</CardContent></Card>
          <div className="flex flex-wrap justify-center gap-3 pt-3">
            <Button asChild><a href={mapsUrl} target="_blank" rel="noopener noreferrer">Como chegar</a></Button>
            <Button asChild variant="outline"><a href={calendarUrl} target="_blank" rel="noopener noreferrer">Salvar na agenda</a></Button>
          </div>
        </section>

        <section className="mx-auto max-w-xl px-5 py-14">
          <h2 className="font-script text-5xl text-primary">Confirme sua presença</h2>
          <div className="divider" />
          <Card className="p-6"><RsvpForm /></Card>
        </section>

        <footer className="px-5 pb-12 pt-8 italic text-primary/80">
          “É uma história tão antiga quanto o tempo…”<br />Será uma honra ter você conosco.
        </footer>
      </main>
    </>
  );
}
