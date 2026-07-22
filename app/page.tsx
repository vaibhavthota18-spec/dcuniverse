"use client";

import { motion } from "@/lib/motion";
import { ArrowRight, AudioLines, Moon, Shield, Sparkles, Volume2, VolumeX, Zap } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { AmbientScene } from "@/components/AmbientScene";
import { CounterGrid } from "@/components/CounterGrid";
import { EasterEggLayer } from "@/components/EasterEggLayer";
import { Footer } from "@/components/Footer";
import { HeroWorld } from "@/components/HeroWorld";
import { InteractiveCards } from "@/components/InteractiveCards";
import { JusticeLeague } from "@/components/JusticeLeague";
import { LoadingScreen } from "@/components/LoadingScreen";
import { MagneticButton } from "@/components/MagneticButton";
import { Timeline } from "@/components/Timeline";
import { useLenis } from "@/hooks/useLenis";
import { useScrollAnimations } from "@/hooks/useScrollAnimations";
import CompareHeroes from "@/components/CompareHeroes";

type HeroId = "batman" | "superman" | "compare";

const heroCopy = {
  batman: {
    label: "Batman",
    title: "I Am Batman",
    enter: "Enter The Batcave",
    intro: "Gotham breathes in rain, steel, and fear. From the rooftop edge, a symbol answers.",
    palette: "from-black via-zinc-950 to-yellow-950",
    accent: "#f5c542",
    icon: Moon
  },
  superman: {
    label: "Superman",
    title: "Hope Never Dies",
    enter: "Enter The Fortress",
    intro: "Clouds divide over Metropolis. Sunlight hits the crest before the sonic boom arrives.",
    palette: "from-blue-950 via-slate-950 to-red-950",
    accent: "#f4f7ff",
    icon: Shield
  },
  compare: {
    label: "Compare",
    title: "Tactical Databank",
    enter: "Access Databank",
    intro: "Analyze and compare the strengths, weaknesses, and histories of the greatest heroes.",
    palette: "from-zinc-950 via-gray-950 to-slate-950",
    accent: "#ffffff",
    icon: Zap
  }
};

const batmanTimeline = [
  "Childhood in Wayne Manor",
  "Parents' death in Crime Alley",
  "Years of brutal global training",
  "League of Shadows initiation",
  "Return to Gotham",
  "Wayne Enterprises reborn",
  "Justice League strategist"
];

const supermanTimeline = [
  "Krypton's final son",
  "Smallville values",
  "Clark Kent finds his voice",
  "Daily Planet truth",
  "Metropolis guardian",
  "Justice League beacon"
];

const batGadgets = ["Batarang", "Batmobile", "Batwing", "Grappling Gun", "Batcomputer"];
const batEnemies = ["Joker", "Bane", "Scarecrow", "Penguin", "Riddler", "Two-Face"];
const batAllies = ["Alfred", "Robin", "Nightwing", "Batgirl", "Commissioner Gordon", "Lucius Fox"];

const superPowers = ["Flight", "Heat Vision", "Freeze Breath", "Super Strength", "X-Ray Vision", "Super Speed"];
const superVillains = ["Lex Luthor", "Darkseid", "Doomsday", "General Zod", "Brainiac"];
const superAllies = ["Lois Lane", "Supergirl", "Krypto", "Jimmy Olsen", "Justice League"];

export default function Home() {
  const [selected, setSelected] = useState<HeroId | null>(null);
  const [muted, setMuted] = useState(true);
  const [loading, setLoading] = useState(true);

  useLenis();
  useScrollAnimations();

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 1650);
    return () => window.clearTimeout(timer);
  }, []);

  const active = selected ? heroCopy[selected] : null;
  const pageClass = selected === "superman" ? "theme-superman" : selected === "batman" ? "theme-batman" : "theme-compare";

  const heroSections = useMemo(
    () => ({
      batman: (
        <HeroWorld
          hero="batman"
          title="Gotham After Midnight"
          eyebrow="Rain. Voltage. Vigilance."
          body="A full-screen rooftop patrol with animated rain, lightning blooms, flying silhouettes, moving fog, and a city that never quite sleeps."
        />
      ),
      superman: (
        <HeroWorld
          hero="superman"
          title="Above Metropolis"
          eyebrow="Sun. Speed. Hope."
          body="A bright cinematic flight over glass towers, luminous clouds, drifting particles, and a cape-colored shockwave through the sky."
        />
      ),
      compare: <CompareHeroes />
    }),
    []
  );

  return (
    <main className={`min-h-screen overflow-hidden bg-black text-white ${pageClass}`}>
      <LoadingScreen show={loading} />
      <EasterEggLayer />

      <button
        aria-label={muted ? "Enable sound" : "Disable sound"}
        onClick={() => setMuted((value) => !value)}
        className="fixed right-5 top-5 z-50 grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/10 text-white shadow-cinematic backdrop-blur-xl transition hover:bg-white/20"
      >
        {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
      </button>

      {!selected ? (
        <section className="relative grid min-h-screen place-items-center px-5 py-24">
          <AmbientScene mode="landing" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_12%,rgba(255,255,255,.16),transparent_34%),linear-gradient(180deg,transparent,rgba(0,0,0,.9))]" />
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="relative z-10 mx-auto max-w-6xl text-center"
          >
            <p className="font-tech text-xs uppercase tracking-[.42em] text-white/60">Choose the symbol</p>
            <h1 className="mt-5 font-display text-5xl uppercase leading-none md:text-8xl">
              DC Universe
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
              A cinematic dual-origin experience built for rain-soaked fear and sunlit hope.
            </p>

            <div className="mt-14 grid gap-5 md:grid-cols-3">
              {(Object.keys(heroCopy) as HeroId[]).map((hero) => {
                const HeroIcon = heroCopy[hero].icon;
                return (
                  <button
                    key={hero}
                    onClick={() => setSelected(hero)}
                    className={`group selection-card relative min-h-[390px] overflow-hidden rounded-lg border border-white/15 bg-gradient-to-br ${heroCopy[hero].palette} p-7 text-left shadow-cinematic transition duration-500 hover:-translate-y-2`}
                  >
                    <div className="absolute inset-0 opacity-60 transition group-hover:opacity-100">
                      <div className="absolute -left-24 top-10 h-52 w-52 rounded-full bg-white/10 blur-3xl" />
                      <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-white/10 blur-3xl" />
                      <div className="reflection absolute inset-y-0 -left-1/2 w-1/3 rotate-12 bg-white/20 blur-lg" />
                    </div>
                    <div className="relative z-10 flex h-full flex-col justify-between">
                      <HeroIcon size={44} color={heroCopy[hero].accent} />
                      <div>
                        <p className="font-tech text-xs uppercase tracking-[.35em] text-white/55">
                          {hero === "batman" ? "The Dark Knight" : "The Man of Steel"}
                        </p>
                        <h2 className="mt-3 font-display text-5xl uppercase">{heroCopy[hero].label}</h2>
                        <p className="mt-4 max-w-sm text-sm leading-7 text-white/68">{heroCopy[hero].intro}</p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </section>
      ) : (
        <>
          <section className="relative min-h-screen overflow-hidden px-5">
            {selected !== "compare" && <AmbientScene mode={selected} />}
            <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-black/20 to-black" />
            <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl flex-col justify-center pb-24 pt-28">
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.2 }}
                className="max-w-3xl"
              >
                <p className="font-tech text-xs uppercase tracking-[.45em] text-white/60">
                  {selected === "batman" ? "The signal rises" : "The sky opens"}
                </p>
                <h1 className="mt-5 font-display text-6xl uppercase leading-none md:text-9xl">
                  {active?.title}
                </h1>
                <p className="mt-7 max-w-xl text-lg leading-8 text-white/72">{active?.intro}</p>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <MagneticButton label={active?.enter ?? "Enter"} icon={<ArrowRight size={18} />} />
                  <button
                    onClick={() => setSelected(null)}
                    className="rounded-full border border-white/15 px-5 py-3 font-tech text-xs uppercase tracking-[.22em] text-white/70 transition hover:bg-white/10"
                  >
                    Choose Again
                  </button>
                </div>
              </motion.div>
            </div>
          </section>

          {heroSections[selected]}

          {selected !== "compare" && (
            <Timeline
              title={selected === "batman" ? "The Wayne Files" : "The Kent Legacy"}
              items={selected === "batman" ? batmanTimeline : supermanTimeline}
            />
          )}

          {selected === "batman" ? (
            <>
              <InteractiveCards title="Gotham Gallery" subtitle="Masonry lightbox wall" items={["Rooftop", "Alley", "Signal", "Arkham", "Monorail", "Wayne Tower"]} variant="gallery" />
              <InteractiveCards title="Bat Gadgets" subtitle="Tactical prototypes" items={batGadgets} variant="tech" />
              <QuoteStrip quotes={["I am vengeance.", "It's not who I am underneath, but what I do that defines me.", "A hero can be anyone."]} />
              <CounterGrid values={[["Criminals stopped", 12784], ["Years protecting Gotham", 20], ["Justice League missions", 118], ["Villains defeated", 284]]} />
              <InteractiveCards title="Enemies" subtitle="Flip dossiers" items={batEnemies} variant="villain" />
              <InteractiveCards title="Allies" subtitle="The network beneath the mask" items={batAllies} variant="ally" />
              <Facility title="The Batcave" hero="batman" />
            </>
          ) : selected === "superman" ? (
            <>
              <InteractiveCards title="Powers" subtitle="Solar-charged abilities" items={superPowers} variant="power" />
              <QuoteStrip quotes={["Dreams save us.", "There is always a way.", "Hope is stronger than fear."]} />
              <InteractiveCards title="Villains" subtitle="Cosmic threat board" items={superVillains} variant="villain" />
              <InteractiveCards title="Allies" subtitle="People worth crossing galaxies for" items={superAllies} variant="ally" />
              <Facility title="Fortress of Solitude" hero="superman" />
            </>
          ) : null}

          {selected !== "compare" && <JusticeLeague />}
          <Footer onTop={() => window.scrollTo({ top: 0, behavior: "smooth" })} />
        </>
      )}
    </main>
  );
}

function QuoteStrip({ quotes }: { quotes: string[] }) {
  return (
    <section className="scroll-section relative px-5 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex items-center gap-3">
          <AudioLines className="text-[var(--accent)]" />
          <h2 className="font-display text-4xl uppercase md:text-6xl">Famous Quotes</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {quotes.map((quote, index) => (
            <motion.blockquote
              key={quote}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
              className="glass rounded-lg p-7 text-xl leading-9 text-white/82"
            >
              <Sparkles className="mb-5 text-[var(--accent)]" size={22} />
              "{quote}"
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}

function Facility({ title, hero }: { title: string; hero: HeroId }) {
  return (
    <section className="scroll-section relative min-h-[760px] overflow-hidden px-5 py-24">
      <AmbientScene mode={hero === "batman" ? "batcave" : "fortress"} />
      <div className="relative z-10 mx-auto max-w-7xl">
        <p className="font-tech text-xs uppercase tracking-[.38em] text-white/55">Interactive environment</p>
        <h2 className="mt-4 font-display text-5xl uppercase md:text-7xl">{title}</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {["Hologram", hero === "batman" ? "Rotating Batmobile" : "Crystal Archive", "Command Node"].map((item, index) => (
            <motion.div
              key={item}
              whileHover={{ y: -10, rotateX: 6 }}
              className="glass min-h-48 rounded-lg p-6"
            >
              <Zap className="text-[var(--accent)]" />
              <h3 className="mt-8 font-tech text-lg uppercase tracking-[.18em]">{item}</h3>
              <p className="mt-3 text-sm leading-7 text-white/62">
                Hotspot {index + 1} reacts with light sweeps, floating panels, and depth cues as the pointer crosses it.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
