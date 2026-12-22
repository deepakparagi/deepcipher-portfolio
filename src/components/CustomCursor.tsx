"use client";

import { useEffect, useState } from "react";

export default function CustomCursor({ reducedMotion }: { reducedMotion: boolean }) {
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -100,
    y: -100,
    visible: false,
  });

  useEffect(() => {
    if (reducedMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };
    const onLeave = () => setPos((p) => ({ ...p, visible: false }));

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [reducedMotion]);

  if (!pos.visible || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[100] hidden md:block transition-transform duration-150 ease-out"
      style={{
        transform: `translate3d(${pos.x - 16}px, ${pos.y - 16}px, 0)`,
      }}
    >
      <div className="w-8 h-8 rounded-full border border-cyan-400/40 bg-cyan-400/5" />
    </div>
  );
}
