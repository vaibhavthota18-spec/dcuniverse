import type { ReactNode } from "react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      mesh: {
        ref?: unknown;
        position?: [number, number, number];
        children?: ReactNode;
      };
      color: {
        attach?: string;
        args?: [string];
      };
      ambientLight: {
        intensity?: number;
      };
      pointLight: {
        position?: [number, number, number];
        intensity?: number;
        color?: string;
      };
      icosahedronGeometry: {
        args?: [number, number];
      };
      octahedronGeometry: {
        args?: [number, number];
      };
      meshStandardMaterial: {
        color?: string;
        emissive?: string;
        emissiveIntensity?: number;
        roughness?: number;
        metalness?: number;
        wireframe?: boolean;
      };
    }
  }
}

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      mesh: {
        ref?: unknown;
        position?: [number, number, number];
        children?: ReactNode;
      };
      color: {
        attach?: string;
        args?: [string];
      };
      ambientLight: {
        intensity?: number;
      };
      pointLight: {
        position?: [number, number, number];
        intensity?: number;
        color?: string;
      };
      icosahedronGeometry: {
        args?: [number, number];
      };
      octahedronGeometry: {
        args?: [number, number];
      };
      meshStandardMaterial: {
        color?: string;
        emissive?: string;
        emissiveIntensity?: number;
        roughness?: number;
        metalness?: number;
        wireframe?: boolean;
      };
    }
  }
}

export {};
