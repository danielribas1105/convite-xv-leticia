"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { event } from "@/lib/event";

export function RsvpForm() {
  const [name, setName] = useState("");
  const [going, setGoing] = useState("s");
  const [guests, setGuests] = useState(1);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const msg =
      going === "s"
        ? `Olá! Aqui é ${name.trim()}. Confirmo presença nos XV anos da ${event.name} (19/03/2027).${guests > 1 ? ` Seremos ${guests} pessoas.` : ""} 🌹`
        : `Olá! Aqui é ${name.trim()}. Infelizmente não poderei comparecer aos XV anos da ${event.name}. Obrigado(a) pelo convite!`;
    window.open(`https://wa.me/${event.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  }

  return (
    <form onSubmit={submit} className="space-y-5 text-left">
      <div className="space-y-2">
        <Label htmlFor="name">Seu nome</Label>
        <Input id="name" required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label>Você vai?</Label>
        <RadioGroup value={going} onValueChange={setGoing} className="grid-cols-2">
          {[["s", "Sim, estarei lá"], ["n", "Não poderei"]].map(([v, text]) => (
            <div key={v}>
              <RadioGroupItem id={`r-${v}`} value={v} className="peer" />
              <Label htmlFor={`r-${v}`} className="block cursor-pointer rounded-md border border-primary/40 px-2 py-3 text-center peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-data-[state=checked]:border-primary peer-data-[state=checked]:bg-ruby/40 peer-data-[state=checked]:text-foreground">
                {text}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>
      {going === "s" && (
        <div className="space-y-2">
          <Label htmlFor="guests">Quantas pessoas (contando você)</Label>
          <Input id="guests" type="number" min={1} max={10} value={guests} onChange={(e) => setGuests(Math.max(1, Number(e.target.value) || 1))} />
        </div>
      )}
      <div className="flex justify-center pt-2"><Button type="submit" size="lg">Confirmar pelo WhatsApp</Button></div>
    </form>
  );
}
