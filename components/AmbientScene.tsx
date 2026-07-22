"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Stars } from "@react-three/drei";
import { useRef } from "react";

type Mode = "landing" | "batman" | "superman" | "batcave" | "fortress";

export function AmbientScene({ mode }: { mode: Mode }) {
  const batman = mode === "batman" || mode === "batcave" || mode === "landing";
  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 5], fov: 55 }} dpr={[1, 1.6]}>
        <color attach="background" args={[batman ? "#030303" : "#07152e"]} />
        <ambientLight intensity={batman ? 0.42 : 0.72} />
        <pointLight position={[3, 2, 4]} intensity={batman ? 5 : 8} color={batman ? "#f5c542" : "#ffffff"} />
        <pointLight position={[-4, -2, 2]} intensity={batman ? 2 : 4} color={batman ? "#334155" : "#c8162e"} />
        <Stars radius={80} depth={40} count={batman ? 900 : 500} factor={batman ? 2 : 4} fade speed={0.55} />
        <Float speed={1.5} rotationIntensity={0.7} floatIntensity={1.8}>
          <HeroGeometry mode={mode} />
        </Float>
      </Canvas>
      {batman ? <div className="rain" /> : <div className="clouds" />}
      <div className="fog" />
      {mode === "batman" || mode === "landing" ? <div className="bat-signal" /> : null}
      {mode === "superman" || mode === "fortress" ? <div className="super-crest" /> : null}
      <div className="film-grain" />
    </div>
  );
}

function HeroGeometry({ mode }: { mode: Mode }) {
  const mesh = useRef<any>(null);
  const batman = mode === "batman" || mode === "batcave" || mode === "landing";

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * (batman ? 0.18 : 0.32);
    mesh.current.rotation.x = Math.sin(Date.now() * 0.0007) * 0.08;
  });

  return (
    <mesh ref={mesh} position={[0, 0, 0]}>
      {batman ? <icosahedronGeometry args={[1.35, 1]} /> : <octahedronGeometry args={[1.55, 0]} />}
      <meshStandardMaterial
        color={batman ? "#111113" : "#f8fbff"}
        emissive={batman ? "#4b3a08" : "#9fb7ff"}
        emissiveIntensity={batman ? 0.35 : 0.45}
        roughness={0.28}
        metalness={0.82}
        wireframe={mode === "batcave" || mode === "fortress"}
      />
    </mesh>
  );
}
