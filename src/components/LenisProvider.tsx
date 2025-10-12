"use client";

import React, { useEffect, useRef } from "react";
import Lenis from "lenis";

interface LenisProviderProps {
  children: React.ReactNode;
}

export const LenisProvider: React.FC<LenisProviderProps> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    lenisRef.current = new Lenis({
      duration: 1, // lower = faster response
      easing: (t: number) => t, // linear easing = more direct
      lerp: 0.1,
      gestureOrientation: "vertical",
      touchMultiplier: 2,
      wheelMultiplier: 1.8, // higher = faster scroll with wheel
      autoRaf: false,
    });

    function raf(time: number) {
      lenisRef.current?.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenisRef.current?.destroy?.();
      lenisRef.current = null;
    };
  }, []);

  return <>{children}</>;
};
