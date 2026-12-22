"use client";

import { useEffect, useState } from "react";

export interface ExperiencePrefs {
  webglSupported: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
  mounted: boolean;
}

export function useExperiencePrefs(): ExperiencePrefs {
  const [prefs, setPrefs] = useState<ExperiencePrefs>({
    webglSupported: true,
    reducedMotion: false,
    isMobile: false,
    mounted: false,
  });

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 768px)");

    let webgl = false;
    try {
      const canvas = document.createElement("canvas");
      webgl = Boolean(
        window.WebGLRenderingContext &&
          (canvas.getContext("webgl2") || canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
      );
    } catch {
      webgl = false;
    }

    const update = () => {
      setPrefs({
        webglSupported: webgl,
        reducedMotion: motionQuery.matches,
        isMobile: mobileQuery.matches,
        mounted: true,
      });
    };

    update();
    motionQuery.addEventListener("change", update);
    mobileQuery.addEventListener("change", update);
    return () => {
      motionQuery.removeEventListener("change", update);
      mobileQuery.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}
