"use client";
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence, useInView, useMotionValue, useTransform, useSpring } from "@/lib/motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Shield, Zap, Moon, Swords, Brain, Heart, Gauge, Crown, Cpu, Flame, AlertTriangle, Trophy, Users, Wrench, Target, ChevronDown, ChevronUp, Eye, EyeOff } from "lucide-react";

type HeroKey = "batman" | "superman" | "flash";
type BattleMatchup = "batmanVsSuperman" | "supermanVsFlash" | "batmanVsFlash";

interface HeroData {
  name: string;
  title: string;
  color: string;
  colorRgb: string;
  gradient: string;
  icon: React.ElementType;
  stats: Record<string, number>;
  weakness: string;
  greatestFeat: string;
  villains: string[];
  teams: string[];
  weapons: string[];
  timeline: { year: string; event: string; detail: string }[];
  equipment: { name: string; desc: string }[];
}

const HEROES: Record<HeroKey, HeroData> = {
  batman: {
    name: "Batman",
    title: "The Dark Knight",
    color: "#0ea5e9",
    colorRgb: "14,165,233",
    gradient: "linear-gradient(135deg, #0c4a6e, #0ea5e9)",
    icon: Moon,
    stats: {
      Strength: 45,
      Intelligence: 98,
      Combat: 96,
      Durability: 55,
      Speed: 38,
      Leadership: 92,
      "Tactical Thinking": 99,
      Technology: 99,
      Power: 42,
      Stealth: 97
    },
    weakness: "Mortality — No superhuman powers, vulnerable to physical harm",
    greatestFeat: "Defeated Darkseid with the Hellbat armor, outsmarted the entire Justice League",
    villains: ["Joker", "Bane", "Ra's al Ghul", "Scarecrow", "Riddler", "Deathstroke"],
    teams: ["Justice League", "Batman Family", "Outsiders", "Justice League Dark"],
    weapons: ["Batarangs", "Grapnel Gun", "Batmobile", "Batcomputer", "Utility Belt"],
    timeline: [
      { year: "1939", event: "First Appearance", detail: "Detective Comics #27" },
      { year: "1940", event: "Robin Arrives", detail: "Dick Grayson becomes the first Robin" },
      { year: "1986", event: "The Dark Knight Returns", detail: "Frank Miller's iconic future Batman" },
      { year: "1988", event: "Death in the Family", detail: "Jason Todd murdered by the Joker" },
      { year: "1993", event: "Knightfall", detail: "Bane breaks the Bat" },
      { year: "2011", event: "Court of Owls", detail: "Ancient conspiracy beneath Gotham" },
      { year: "2016", event: "Rebirth", detail: "A new chapter begins" }
    ],
    equipment: [
      { name: "Batsuit", desc: "Kevlar-titanium weave, night vision, EMP shielding" },
      { name: "Batmobile", desc: "Armored pursuit vehicle with AI and weapon systems" },
      { name: "Grapnel Gun", desc: "Pneumatic launcher with auto-reel and glider cape" },
      { name: "Batarangs", desc: "Precision throwing weapons in 12 variants" }
    ]
  },
  superman: {
    name: "Superman",
    title: "Man of Steel",
    color: "#f59e0b",
    colorRgb: "245,158,11",
    gradient: "linear-gradient(135deg, #92400e, #f59e0b)",
    icon: Shield,
    stats: {
      Strength: 100,
      Intelligence: 82,
      Combat: 85,
      Durability: 100,
      Speed: 95,
      Leadership: 90,
      "Tactical Thinking": 72,
      Technology: 58,
      Power: 100,
      Stealth: 25
    },
    weakness: "Kryptonite — Radiation from his home planet drains his powers",
    greatestFeat: "Moved the Earth, defeated Doomsday, held a black hole in his hands",
    villains: ["Lex Luthor", "Darkseid", "Doomsday", "General Zod", "Brainiac", "Bizarro"],
    teams: ["Justice League", "Legion of Super-Heroes", "Superman Family"],
    weapons: ["Heat Vision", "Freeze Breath", "Fortress of Solitude", "Kryptonian Suit", "Solar Energy"],
    timeline: [
      { year: "1938", event: "First Appearance", detail: "Action Comics #1" },
      { year: "1958", event: "Fortress Built", detail: "The Arctic sanctuary completed" },
      { year: "1986", event: "Man of Steel", detail: "John Byrne reimagines Krypton" },
      { year: "1992", event: "Death of Superman", detail: "Falls fighting Doomsday" },
      { year: "1993", event: "Reign of Supermen", detail: "Four pretenders rise" },
      { year: "2003", event: "Birthright", detail: "Modern origin story" },
      { year: "2011", event: "New 52", detail: "Armored Superman reborn" }
    ],
    equipment: [
      { name: "Fortress of Solitude", desc: "Kryptonian archive and laboratory in the Arctic" },
      { name: "Kryptonian Suit", desc: "Indestructible Kryptonian fabric that absorbs solar energy" },
      { name: "Solar Energy", desc: "Yellow sun radiation amplifies all Kryptonian abilities" },
      { name: "Phantom Zone Projector", desc: "Device that banishes threats to an interdimensional prison" }
    ]
  },
  flash: {
    name: "Flash",
    title: "Fastest Man Alive",
    color: "#ef4444",
    colorRgb: "239,68,68",
    gradient: "linear-gradient(135deg, #7f1d1d, #ef4444)",
    icon: Zap,
    stats: {
      Strength: 32,
      Intelligence: 78,
      Combat: 62,
      Durability: 48,
      Speed: 100,
      Leadership: 55,
      "Tactical Thinking": 68,
      Technology: 72,
      Power: 88,
      Stealth: 45
    },
    weakness: "Speed Force instability — Risk of being absorbed or losing connection",
    greatestFeat: "Outran Death itself, ran faster than the Speed Force, traveled through time",
    villains: ["Reverse-Flash", "Captain Cold", "Gorilla Grodd", "Zoom", "Mirror Master", "Godspeed"],
    teams: ["Justice League", "Flash Family", "Teen Titans"],
    weapons: ["Speed Force", "Lightning Throw", "Ring Suit", "Cosmic Treadmill", "Phasing"],
    timeline: [
      { year: "1940", event: "First Appearance", detail: "Flash Comics #1 — Jay Garrick" },
      { year: "1956", event: "Silver Age Flash", detail: "Showcase #4 — Barry Allen" },
      { year: "1985", event: "Crisis on Infinite Earths", detail: "Barry Allen sacrifices himself" },
      { year: "1986", event: "Wally West Era", detail: "Kid Flash becomes The Flash" },
      { year: "2009", event: "Flash: Rebirth", detail: "Barry Allen returns" },
      { year: "2011", event: "Flashpoint", detail: "Barry alters the timeline" },
      { year: "2016", event: "DC Rebirth", detail: "Wally West returns from Speed Force" }
    ],
    equipment: [
      { name: "Ring Suit", desc: "Compressed costume stored in a ring, expands on contact with air" },
      { name: "Cosmic Treadmill", desc: "Device that enables precise time travel through the Speed Force" },
      { name: "Speed Force", desc: "Extra-dimensional energy field that grants superhuman speed" },
      { name: "Lightning Rod", desc: "Emotional anchor that prevents absorption into the Speed Force" }
    ]
  }
};

const BATTLES = {
  batmanVsSuperman: {
    matchup: ["batman", "superman"] as [HeroKey, HeroKey],
    winner: "Superman",
    probability: 65,
    hero1Prob: 35,
    hero2Prob: 65,
    tactics: "Batman can win with extensive prep time using Kryptonite and specialized armor. In a spontaneous encounter, Superman's raw power is overwhelming.",
    hero1Advantages: ["Prep time genius", "Kryptonite access", "Tactical superiority", "Hellbat armor"],
    hero2Advantages: ["Invulnerability", "Speed advantage", "Heat vision", "Raw power"],
    environment: "Batman's odds increase in Gotham (45%) due to prep and traps. Superman dominates in open terrain (75%)."
  },
  supermanVsFlash: {
    matchup: ["superman", "flash"] as [HeroKey, HeroKey],
    winner: "Flash",
    probability: 55,
    hero1Prob: 45,
    hero2Prob: 55,
    tactics: "Flash's connection to the Speed Force gives him an edge in pure speed. Superman's durability and versatile powers make it close.",
    hero1Advantages: ["Durability", "Heat vision", "Versatile powers", "Flight"],
    hero2Advantages: ["Speed Force mastery", "Phasing ability", "Infinite mass punch", "Time manipulation"],
    environment: "Flash excels in urban environments (60%) where he can use buildings. Superman controls airborne battles (65%)."
  },
  batmanVsFlash: {
    matchup: ["batman", "flash"] as [HeroKey, HeroKey],
    winner: "Flash",
    probability: 72,
    hero1Prob: 28,
    hero2Prob: 72,
    tactics: "Flash's speed is nearly impossible to counter without extreme preparation. Batman needs absolute zero weapons or Speed Force dampening technology.",
    hero1Advantages: ["Prep time", "Tactical genius", "Cold weapons", "Speed Force knowledge"],
    hero2Advantages: ["Incomprehensible speed", "Phasing", "Speed Force", "Lightning throw"],
    environment: "Batman's best chance is in the Batcave (40%) with traps. Flash dominates open areas (82%)."
  }
};

const ICONS_MAP: Record<string, React.ElementType> = {
  Strength: Swords,
  Intelligence: Brain,
  Combat: Target,
  Durability: Heart,
  Speed: Gauge,
  Leadership: Crown,
  "Tactical Thinking": Brain,
  Technology: Cpu,
  Power: Flame,
  Stealth: EyeOff,
  Weakness: AlertTriangle,
  "Greatest Feat": Trophy,
  Villains: Users,
  Teams: Users,
  Weapons: Wrench
};

// ----------------------------------------------------------------------
// Hooks
// ----------------------------------------------------------------------

function useCountUp(target: number, duration: number = 1500) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;
    let startTime: number | null = null;
    let animationFrame: number;

    const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = timestamp - startTime;
      const percentage = Math.min(progress / duration, 1);
      
      const currentCount = Math.floor(easeOutQuart(percentage) * target);
      setCount(currentCount);

      if (progress < duration) {
        animationFrame = requestAnimationFrame(step);
      } else {
        setCount(target);
      }
    };

    animationFrame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration, inView]);

  return { count, ref };
}

// ----------------------------------------------------------------------
// Sub-components
// ----------------------------------------------------------------------

function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="ch-section-header flex flex-col items-center mb-16 text-center">
      <p className="ch-section-eyebrow font-tech text-xs uppercase tracking-[.38em] text-white/55">{eyebrow}</p>
      <h2 className="ch-section-title mt-4 font-display text-4xl font-bold uppercase md:text-6xl text-white tracking-wider">{title}</h2>
      <div className="ch-section-divider mt-6 w-24 h-1 bg-gradient-to-r from-transparent via-white/40 to-transparent" />
    </div>
  );
}

function ParticleBackground({ activeHero }: { activeHero: HeroKey | null }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener("resize", handleResize);

    const particles: { x: number; y: number; vx: number; vy: number; radius: number; opacity: number }[] = [];
    const numParticles = 120;

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.4 + 0.1
      });
    }

    let animationFrameId: number;

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw subtle grid
      ctx.strokeStyle = "rgba(255, 255, 255, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 50;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Hero color
      let glowColor = "rgba(255, 255, 255, 0.8)";
      if (activeHero) {
        glowColor = `rgba(${HEROES[activeHero].colorRgb}, 0.8)`;
      }

      // Draw particles
      particles.forEach(p => {
        // Soft parallax towards mouse
        const dx = mouseRef.current.x - p.x;
        const dy = mouseRef.current.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 200) {
          p.x += dx * 0.005;
          p.y += dy * 0.005;
        }

        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = glowColor;
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [activeHero]);

  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-0 opacity-50"
      style={{ mixBlendMode: 'screen' }}
    />
  );
}

function RadarChart({ heroesToShow }: { heroesToShow: Record<HeroKey, boolean> }) {
  const statsList = ["Strength", "Speed", "Intelligence", "Combat", "Durability", "Technology", "Leadership"];
  const centerX = 200;
  const centerY = 200;
  const radius = 150;

  const pointsForHero = (heroKey: HeroKey) => {
    return statsList.map((stat, i) => {
      const angle = (Math.PI * 2 * i) / statsList.length - Math.PI / 2;
      const value = HEROES[heroKey].stats[stat] / 100;
      const x = centerX + radius * value * Math.cos(angle);
      const y = centerY + radius * value * Math.sin(angle);
      return `${x},${y}`;
    }).join(" ");
  };

  const vertexCoords = statsList.map((_, i) => {
    const angle = (Math.PI * 2 * i) / statsList.length - Math.PI / 2;
    return {
      x: centerX + radius * Math.cos(angle),
      y: centerY + radius * Math.sin(angle),
      angle
    };
  });

  return (
    <div className="relative w-full max-w-[500px] mx-auto aspect-square flex items-center justify-center">
      <svg viewBox="0 0 400 400" className="w-full h-full drop-shadow-2xl overflow-visible">
        {/* Grids */}
        {[0.25, 0.5, 0.75, 1].map((scale, i) => (
          <polygon
            key={`grid-${i}`}
            points={statsList.map((_, j) => {
              const angle = (Math.PI * 2 * j) / statsList.length - Math.PI / 2;
              return `${centerX + radius * scale * Math.cos(angle)},${centerY + radius * scale * Math.sin(angle)}`;
            }).join(" ")}
            fill="none"
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1"
          />
        ))}

        {/* Axes */}
        {vertexCoords.map((coord, i) => (
          <line
            key={`axis-${i}`}
            x1={centerX}
            y1={centerY}
            x2={coord.x}
            y2={coord.y}
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="1"
          />
        ))}

        {/* Labels */}
        {vertexCoords.map((coord, i) => {
          const labelX = centerX + (radius + 25) * Math.cos(coord.angle);
          const labelY = centerY + (radius + 25) * Math.sin(coord.angle);
          return (
            <text
              key={`label-${i}`}
              x={labelX}
              y={labelY}
              fill="rgba(255,255,255,0.7)"
              fontSize="12"
              textAnchor="middle"
              dominantBaseline="middle"
              className="font-tech uppercase tracking-wider"
            >
              {statsList[i]}
            </text>
          );
        })}

        {/* Hero Polygons */}
        <AnimatePresence>
          {(Object.keys(HEROES) as HeroKey[]).map(hero => (
            heroesToShow[hero] && (
              <motion.polygon
                key={`poly-${hero}`}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 0.6 }}
                exit={{ scale: 0, opacity: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, type: "spring" }}
                points={pointsForHero(hero)}
                fill={`rgba(${HEROES[hero].colorRgb}, 0.2)`}
                stroke={HEROES[hero].color}
                strokeWidth="2"
                style={{ transformOrigin: "200px 200px" }}
                className={`ch-radar-polygon--${hero}`}
              />
            )
          ))}
        </AnimatePresence>

        {/* Center Dot */}
        <circle cx={centerX} cy={centerY} r="3" fill="#fff" opacity="0.5" />
      </svg>
    </div>
  );
}

function StatModule({ title, isExpanded, onToggle }: { title: string, isExpanded: boolean, onToggle: () => void }) {
  const Icon = ICONS_MAP[title] || Target;
  
  return (
    <motion.div 
      className={`ch-module relative bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col gap-6 overflow-hidden ${isExpanded ? 'ch-module--expanded' : ''}`}
      whileHover={{ y: -8, rotateX: 4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="flex items-center justify-between cursor-pointer" onClick={onToggle}>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-white">
            <Icon size={20} />
          </div>
          <h3 className="text-xl font-display uppercase tracking-widest text-white">{title}</h3>
        </div>
        <button className="text-white/50 hover:text-white transition-colors">
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      <div className="flex flex-col gap-4 mt-2">
        {(Object.keys(HEROES) as HeroKey[]).map(hero => {
          const value = HEROES[hero].stats[title];
          const { count, ref } = useCountUp(value);

          return (
            <div key={hero} className="flex items-center gap-4" ref={ref}>
              <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center shrink-0" style={{ borderColor: HEROES[hero].color }}>
                {React.createElement(HEROES[hero].icon, { size: 14, color: HEROES[hero].color })}
              </div>
              <div className="flex-1 ch-energy-bar-container h-2 bg-white/10 rounded-full overflow-hidden relative">
                <motion.div 
                  className={`ch-energy-bar ch-energy-bar--${hero} absolute top-0 left-0 h-full rounded-full`}
                  style={{ backgroundColor: HEROES[hero].color, boxShadow: `0 0 10px ${HEROES[hero].color}` }}
                  initial={{ width: 0 }}
                  whileInView={{ width: `${value}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.2, ease: [0.23, 1, 0.32, 1], delay: 0.2 }}
                />
              </div>
              <div className="w-12 text-right font-tech text-lg text-white" style={{ textShadow: `0 0 8px ${HEROES[hero].color}` }}>
                {count}
              </div>
            </div>
          );
        })}
      </div>

      <AnimatePresence>
        {isExpanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="pt-4 border-t border-white/10 mt-2 text-sm text-white/60 leading-relaxed font-sans"
          >
            Analyzing {title.toLowerCase()} metrics across all subjects reveals vast differences in power sources, training methodology, and genetic baseline.
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function TextModule({ title, isExpanded, onToggle }: { title: string, isExpanded: boolean, onToggle: () => void }) {
  const Icon = ICONS_MAP[title] || Eye;

  return (
    <motion.div 
      className={`ch-module relative bg-black/40 backdrop-blur-md border border-white/10 rounded-2xl p-6 flex flex-col gap-6 overflow-hidden md:col-span-2 lg:col-span-3 ${isExpanded ? 'ch-module--expanded' : ''}`}
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <div className="flex items-center justify-between cursor-pointer" onClick={onToggle}>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/5 rounded-lg border border-white/10 text-white">
            <Icon size={20} />
          </div>
          <h3 className="text-xl font-display uppercase tracking-widest text-white">{title}</h3>
        </div>
        <button className="text-white/50 hover:text-white transition-colors">
          {isExpanded ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {(Object.keys(HEROES) as HeroKey[]).map(hero => {
          const heroData = HEROES[hero];
          
          let content = null;
          if (title === "Weakness") content = <p className="text-white/80 text-sm leading-relaxed">{heroData.weakness}</p>;
          if (title === "Greatest Feat") content = <p className="text-white/80 text-sm leading-relaxed">{heroData.greatestFeat}</p>;
          if (title === "Villains") content = <ul className="list-disc list-inside text-sm text-white/80 space-y-1">{heroData.villains.map(v => <li key={v}>{v}</li>)}</ul>;
          if (title === "Teams") content = <ul className="list-disc list-inside text-sm text-white/80 space-y-1">{heroData.teams.map(v => <li key={v}>{v}</li>)}</ul>;
          if (title === "Weapons") content = <ul className="list-disc list-inside text-sm text-white/80 space-y-1">{heroData.weapons.map(v => <li key={v}>{v}</li>)}</ul>;

          return (
            <div key={hero} className="flex flex-col gap-3 p-4 rounded-xl bg-white/5 border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 left-0 w-1 h-full" style={{ backgroundColor: heroData.color }} />
              <div className="flex items-center gap-2 mb-2">
                {React.createElement(heroData.icon, { size: 16, color: heroData.color })}
                <span className="font-tech text-xs uppercase tracking-wider text-white/50">{heroData.name}</span>
              </div>
              {content}
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

// ----------------------------------------------------------------------
// Main Component
// ----------------------------------------------------------------------

export default function CompareHeroes() {
  const [activeHero, setActiveHero] = useState<HeroKey | null>(null);
  const [radarToggles, setRadarToggles] = useState<Record<HeroKey, boolean>>({ batman: true, superman: true, flash: true });
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({});
  const [selectedBattle, setSelectedBattle] = useState<BattleMatchup>("batmanVsSuperman");
  const [activeEquipTab, setActiveEquipTab] = useState<HeroKey>("batman");

  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [2, -2]);
  const rotateY = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-3, 3]);

  const springRotateX = useSpring(rotateX, { stiffness: 100, damping: 30 });
  const springRotateY = useSpring(rotateY, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const reveals = document.querySelectorAll(".ch-reveal");
    reveals.forEach((el, i) => {
      ScrollTrigger.create({
        trigger: el,
        start: "top 85%",
        toggleClass: "ch-reveal--visible",
        once: true
      });
    });
  }, []);

  const toggleModule = (title: string) => {
    setExpandedModules(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const statCategories = ["Strength", "Intelligence", "Combat", "Durability", "Speed", "Leadership", "Tactical Thinking", "Technology", "Power", "Stealth"];
  const textCategories = ["Weakness", "Greatest Feat", "Villains", "Teams", "Weapons"];

  const currentBattle = BATTLES[selectedBattle];
  const h1 = HEROES[currentBattle.matchup[0]];
  const h2 = HEROES[currentBattle.matchup[1]];

  return (
    <div className="relative min-h-screen bg-[#050505] text-white overflow-hidden font-sans selection:bg-white/30" ref={containerRef}>
      
      {/* Dynamic Backgrounds */}
      <AnimatePresence>
        {activeHero && (
          <motion.div 
            key={`bg-${activeHero}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className={`absolute inset-0 z-0 ch-dynamic-bg ch-bg-${activeHero}`}
            style={{
              background: `radial-gradient(circle at 50% 0%, rgba(${HEROES[activeHero].colorRgb}, 0.15), transparent 70%)`
            }}
          />
        )}
      </AnimatePresence>

      <ParticleBackground activeHero={activeHero} />

      <motion.div 
        className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 flex flex-col gap-32"
        style={{ rotateX: springRotateX, rotateY: springRotateY, perspective: 1200 }}
      >
        
        {/* Header */}
        <div className="ch-reveal text-center pt-10">
          <motion.h1 
            className="text-6xl md:text-8xl font-display font-bold uppercase tracking-tighter"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
          >
            Compare <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/50 to-white">Heroes</span>
          </motion.h1>
          <motion.p 
            className="mt-6 font-tech text-sm md:text-base text-white/50 tracking-widest max-w-2xl mx-auto uppercase"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            Analyze metadata, combat statistics, and tactical advantages in the ultimate databank.
          </motion.p>
        </div>

        {/* Hero Selection Panel */}
        <section className="flex flex-col md:flex-row gap-6 justify-center items-stretch w-full ch-reveal">
          {(Object.keys(HEROES) as HeroKey[]).map((heroKey) => {
            const hero = HEROES[heroKey];
            const isActive = activeHero === heroKey;
            
            return (
              <motion.div
                key={heroKey}
                onClick={() => setActiveHero(isActive ? null : heroKey)}
                className={`flex-1 ch-hero-card ch-hero-card--${heroKey} ch-card-breathe relative cursor-pointer rounded-2xl overflow-hidden border transition-all duration-500
                  ${isActive ? 'ch-hero-card--active border-white/40 shadow-2xl scale-105' : 'border-white/10 hover:border-white/20 bg-black/40'}
                `}
                whileHover={{ y: -12, scale: isActive ? 1.05 : 1.03 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/80 z-10" />
                
                {/* Energy Effects */}
                <AnimatePresence>
                  {isActive && (
                    <motion.div 
                      initial={{ opacity: 0 }} 
                      animate={{ opacity: 1 }} 
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-0 overflow-hidden mix-blend-screen"
                    >
                      {heroKey === 'batman' && <div className="absolute inset-0 ch-energy-batman bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPjxyZWN0IHdpZHRoPSI0IiBoZWlnaHQ9IjQiIGZpbGw9IiMwMDAiLz48cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSIxIiBmaWxsPSJyZ2JhKDE0LDE2NSwyMzMsMC4xKSIvPjwvc3ZnPg==')] opacity-50" />}
                      {heroKey === 'superman' && <div className="absolute inset-0 ch-energy-superman bg-gradient-to-tr from-transparent via-amber-500/20 to-transparent blur-xl animate-pulse" />}
                      {heroKey === 'flash' && <div className="absolute inset-0 ch-energy-flash bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-red-500/20 via-transparent to-transparent animate-ping" />}
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="relative z-20 p-8 h-full flex flex-col items-center justify-end min-h-[300px]">
                  <div className="mb-auto p-4 rounded-full bg-white/5 backdrop-blur-sm border border-white/10" style={{ color: hero.color, borderColor: isActive ? hero.color : undefined }}>
                    {React.createElement(hero.icon, { size: 32 })}
                  </div>
                  <h3 className="text-3xl font-display uppercase font-bold text-white tracking-wider mt-6">{hero.name}</h3>
                  <p className="font-tech text-xs uppercase tracking-[0.2em] text-white/60 mt-2">{hero.title}</p>
                </div>
              </motion.div>
            );
          })}
        </section>

        {/* Global Radar Comparison */}
        <section className="ch-reveal flex flex-col lg:flex-row gap-12 items-center justify-center bg-white/5 border border-white/10 rounded-3xl p-8 lg:p-16 backdrop-blur-sm">
          <div className="flex-1 w-full flex flex-col items-center lg:items-start text-center lg:text-left">
            <SectionHeader eyebrow="Overview" title="Tactical Radar" />
            <p className="text-white/60 text-sm md:text-base max-w-md leading-relaxed mb-8">
              Multidimensional analysis of core attributes. Toggle combatants below to isolate parameter overlays.
            </p>
            
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              {(Object.keys(HEROES) as HeroKey[]).map(heroKey => (
                <button
                  key={`toggle-${heroKey}`}
                  onClick={() => setRadarToggles(p => ({ ...p, [heroKey]: !p[heroKey] }))}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all ${
                    radarToggles[heroKey] 
                      ? 'bg-white/10 text-white' 
                      : 'bg-transparent text-white/40 border-white/10 hover:border-white/20'
                  }`}
                  style={{ borderColor: radarToggles[heroKey] ? HEROES[heroKey].color : undefined }}
                >
                  {React.createElement(HEROES[heroKey].icon, { size: 14, color: radarToggles[heroKey] ? HEROES[heroKey].color : "currentColor" })}
                  <span className="font-tech text-xs uppercase tracking-wider">{HEROES[heroKey].name}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex-1 w-full">
            <RadarChart heroesToShow={radarToggles} />
          </div>
        </section>

        {/* Stats Grid */}
        <section className="ch-reveal flex flex-col gap-12">
          <SectionHeader eyebrow="Metrics" title="Combat Statistics" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {statCategories.map((stat) => (
              <StatModule 
                key={stat} 
                title={stat} 
                isExpanded={!!expandedModules[stat]} 
                onToggle={() => toggleModule(stat)} 
              />
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {textCategories.map((stat) => (
              <TextModule 
                key={stat} 
                title={stat} 
                isExpanded={!!expandedModules[stat]} 
                onToggle={() => toggleModule(stat)} 
              />
            ))}
          </div>
        </section>

        {/* Battle Simulator */}
        <section className="ch-reveal flex flex-col items-center">
          <SectionHeader eyebrow="Simulation" title="Battle Simulator" />
          
          {/* Matchup Selector */}
          <div className="flex flex-wrap justify-center gap-4 mb-12 bg-white/5 p-2 rounded-2xl border border-white/10 backdrop-blur-md">
            {(Object.keys(BATTLES) as BattleMatchup[]).map(matchup => {
              const isActive = selectedBattle === matchup;
              const b = BATTLES[matchup];
              return (
                <button
                  key={matchup}
                  onClick={() => setSelectedBattle(matchup)}
                  className={`px-6 py-3 rounded-xl font-tech text-xs uppercase tracking-wider transition-all flex items-center gap-3 ${
                    isActive ? 'bg-white/10 text-white shadow-lg' : 'text-white/50 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span style={{ color: isActive ? HEROES[b.matchup[0]].color : undefined }}>{HEROES[b.matchup[0]].name}</span>
                  <span className="text-white/30 text-[10px]">VS</span>
                  <span style={{ color: isActive ? HEROES[b.matchup[1]].color : undefined }}>{HEROES[b.matchup[1]].name}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedBattle}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="w-full max-w-5xl bg-black/50 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-xl"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 relative min-h-[400px]">
                
                {/* Hero 1 */}
                <div className="p-8 flex flex-col items-center text-center border-b md:border-b-0 md:border-r border-white/10 bg-gradient-to-br from-white/5 to-transparent relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-1" style={{ backgroundColor: h1.color }} />
                  <div className="mb-6 p-4 rounded-full bg-black border border-white/10 shadow-2xl" style={{ boxShadow: `0 0 30px rgba(${h1.colorRgb}, 0.3)` }}>
                    {React.createElement(h1.icon, { size: 48, color: h1.color })}
                  </div>
                  <h3 className="text-3xl font-display uppercase font-bold text-white mb-2">{h1.name}</h3>
                  <div className="text-5xl font-tech font-light my-4 text-white" style={{ textShadow: `0 0 15px ${h1.color}` }}>
                    {currentBattle.hero1Prob}%
                  </div>
                  <div className="mt-auto w-full text-left">
                    <h4 className="font-tech text-xs uppercase text-white/50 mb-3 border-b border-white/10 pb-2">Key Advantages</h4>
                    <ul className="space-y-2">
                      {currentBattle.hero1Advantages.map(adv => (
                        <li key={adv} className="text-sm text-white/80 flex items-start gap-2">
                          <span className="mt-1" style={{ color: h1.color }}>▹</span> {adv}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center VS */}
                <div className="p-8 flex flex-col items-center justify-center relative">
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
                    <div className="w-[1px] h-full bg-gradient-to-b from-transparent via-white to-transparent" />
                  </div>
                  <div className="w-32 h-32 rounded-full border border-white/20 flex items-center justify-center relative z-10 bg-black shadow-[0_0_50px_rgba(255,255,255,0.1)]">
                    <div className="absolute inset-2 rounded-full border border-dashed border-white/20 animate-[spin_20s_linear_infinite]" />
                    <span className="font-display text-4xl italic text-white/80">VS</span>
                  </div>
                  
                  <div className="mt-12 text-center">
                    <h4 className="font-tech text-xs uppercase text-white/50 mb-2 tracking-[0.2em]">Predicted Victor</h4>
                    <span className="text-2xl font-display uppercase tracking-widest text-white shadow-sm" style={{ 
                      color: HEROES[currentBattle.winner as HeroKey].color,
                      textShadow: `0 0 20px ${HEROES[currentBattle.winner as HeroKey].color}`
                    }}>
                      {HEROES[currentBattle.winner as HeroKey].name}
                    </span>
                  </div>
                </div>

                {/* Hero 2 */}
                <div className="p-8 flex flex-col items-center text-center border-t md:border-t-0 md:border-l border-white/10 bg-gradient-to-bl from-white/5 to-transparent relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-full h-1" style={{ backgroundColor: h2.color }} />
                  <div className="mb-6 p-4 rounded-full bg-black border border-white/10 shadow-2xl" style={{ boxShadow: `0 0 30px rgba(${h2.colorRgb}, 0.3)` }}>
                    {React.createElement(h2.icon, { size: 48, color: h2.color })}
                  </div>
                  <h3 className="text-3xl font-display uppercase font-bold text-white mb-2">{h2.name}</h3>
                  <div className="text-5xl font-tech font-light my-4 text-white" style={{ textShadow: `0 0 15px ${h2.color}` }}>
                    {currentBattle.hero2Prob}%
                  </div>
                  <div className="mt-auto w-full text-left">
                    <h4 className="font-tech text-xs uppercase text-white/50 mb-3 border-b border-white/10 pb-2">Key Advantages</h4>
                    <ul className="space-y-2">
                      {currentBattle.hero2Advantages.map(adv => (
                        <li key={adv} className="text-sm text-white/80 flex items-start gap-2">
                          <span className="mt-1" style={{ color: h2.color }}>▹</span> {adv}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

              </div>

              {/* Analysis Footer */}
              <div className="border-t border-white/10 p-6 md:p-8 bg-white/[0.02]">
                <div className="flex items-start gap-4">
                  <Brain className="text-white/40 shrink-0 mt-1" size={24} />
                  <div>
                    <h4 className="font-tech text-xs uppercase tracking-widest text-white/60 mb-2">Tactical Analysis</h4>
                    <p className="text-white/80 text-sm md:text-base leading-relaxed mb-4">{currentBattle.tactics}</p>
                    <p className="text-white/60 text-sm italic border-l-2 pl-3" style={{ borderColor: 'rgba(255,255,255,0.2)' }}>
                      Environment Override: {currentBattle.environment}
                    </p>
                  </div>
                </div>
              </div>

            </motion.div>
          </AnimatePresence>
        </section>

        {/* Timeline Comparison */}
        <section className="ch-reveal">
          <SectionHeader eyebrow="History" title="Chronology" />
          
          <div className="flex flex-col md:flex-row gap-8 justify-between relative mt-16">
            {(Object.keys(HEROES) as HeroKey[]).map((heroKey) => {
              const hero = HEROES[heroKey];
              return (
                <div key={heroKey} className="flex-1 relative">
                  <div className="flex items-center gap-4 mb-8">
                    <div className="w-8 h-8 rounded-full border flex items-center justify-center bg-black/50" style={{ borderColor: hero.color }}>
                      {React.createElement(hero.icon, { size: 14, color: hero.color })}
                    </div>
                    <h3 className="font-display uppercase text-xl tracking-wider text-white">{hero.name}</h3>
                  </div>

                  <div className="relative pl-6 space-y-8 border-l-2" style={{ borderColor: `rgba(${hero.colorRgb}, 0.2)` }}>
                    {hero.timeline.map((event, idx) => (
                      <div key={idx} className="relative ch-timeline-item">
                        <div className="absolute -left-[31px] top-1 w-3 h-3 rounded-full bg-black border-2" style={{ borderColor: hero.color }} />
                        <span className="font-tech text-xs font-bold tracking-widest mb-1 block" style={{ color: hero.color }}>{event.year}</span>
                        <h4 className="text-white font-medium text-sm md:text-base mb-1">{event.event}</h4>
                        <p className="text-white/50 text-xs md:text-sm leading-relaxed">{event.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Equipment Showcase */}
        <section className="ch-reveal flex flex-col items-center pb-24">
          <SectionHeader eyebrow="Armory" title="Equipment" />
          
          <div className="flex gap-4 mb-10 bg-black/50 p-2 rounded-full border border-white/10 backdrop-blur-md">
            {(Object.keys(HEROES) as HeroKey[]).map(heroKey => (
              <button
                key={`equip-tab-${heroKey}`}
                onClick={() => setActiveEquipTab(heroKey)}
                className={`px-6 py-2 rounded-full font-tech text-xs uppercase tracking-wider transition-all ${
                  activeEquipTab === heroKey ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white'
                }`}
                style={{
                  boxShadow: activeEquipTab === heroKey ? `0 0 20px rgba(${HEROES[heroKey].colorRgb}, 0.2)` : 'none',
                  border: activeEquipTab === heroKey ? `1px solid rgba(${HEROES[heroKey].colorRgb}, 0.5)` : '1px solid transparent'
                }}
              >
                {HEROES[heroKey].name}
              </button>
            ))}
          </div>

          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={`equip-${activeEquipTab}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
              >
                {HEROES[activeEquipTab].equipment.map((item, idx) => (
                  <motion.div 
                    key={idx}
                    className="ch-equipment-card bg-black/40 border border-white/10 rounded-2xl p-6 relative overflow-hidden group cursor-default"
                    whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
                    style={{ perspective: 1000 }}
                  >
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none" 
                         style={{ background: `radial-gradient(circle at 50% 50%, ${HEROES[activeEquipTab].color}, transparent)` }} />
                    
                    <div className="w-12 h-12 rounded-xl mb-6 bg-white/5 border border-white/10 flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-12 transition-all duration-500">
                      <Wrench className="text-white/70" size={20} />
                    </div>
                    
                    <h4 className="text-white font-display uppercase tracking-widest text-lg mb-3">{item.name}</h4>
                    <p className="text-white/60 text-sm leading-relaxed">{item.desc}</p>
                    
                    <div className="absolute bottom-0 right-0 w-16 h-16 opacity-5 rotate-45 translate-x-4 translate-y-4 pointer-events-none text-white font-tech text-6xl">
                      {idx + 1}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>
        </section>

      </motion.div>
    </div>
  );
}
