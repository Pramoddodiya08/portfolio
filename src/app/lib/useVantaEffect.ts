"use client";
import { useEffect, useRef } from "react";
import type * as THREE from "three";

interface VantaInstance {
  destroy: () => void;
}

type VantaFactory = (
  options: Record<string, unknown> & { el: HTMLElement; THREE: typeof THREE }
) => VantaInstance;

/**
 * Lazily loads Three.js and a Vanta effect on the client to avoid SSR window errors.
 */
export function useVantaEffect(
  loadEffect: () => Promise<{ default: VantaFactory }>,
  options: Record<string, unknown>
) {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadEffectRef = useRef(loadEffect);
  const optionsRef = useRef(options);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    let isMounted = true;
    let instance: VantaInstance | null = null;

    const init = async () => {
      try {
        const [THREE, effectModule] = await Promise.all([
          import("three"),
          loadEffectRef.current(),
        ]);
        if (!isMounted || !containerRef.current) return;

        instance = effectModule.default({
          ...optionsRef.current,
          el: containerRef.current,
          THREE,
        });
      } catch (error) {
        console.error("Failed to initialize Vanta effect:", error);
      }
    };

    init();

    return () => {
      isMounted = false;
      instance?.destroy();
    };
  }, []);

  return containerRef;
}
