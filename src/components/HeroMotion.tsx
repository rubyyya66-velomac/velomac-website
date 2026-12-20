"use client";

import { useEffect } from "react";

export function HeroMotion({ heroId }: { heroId: string }) {
  useEffect(() => {
    const hero = document.getElementById(heroId);
    const stage = hero?.querySelector<HTMLElement>("[data-hero-stage]");
    if (!hero || !stage || !("IntersectionObserver" in window)) return;

    const enabled = window.matchMedia("(min-width: 768px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let visible = false;
    let pointer: { x: number; y: number } | null = null;

    function render() {
      frame = 0;
      if (!hero || !stage || !enabled.matches || !visible || document.hidden) return;

      const bounds = hero.getBoundingClientRect();
      const exit = Math.min(1, Math.max(0, -bounds.top / (bounds.height * 0.68)));
      let x = 0;
      let y = 0;
      if (pointer) {
        const target = stage.getBoundingClientRect();
        if (target.width && target.height) {
          x = Math.max(-0.5, Math.min(0.5, (pointer.x - target.left) / target.width - 0.5));
          y = Math.max(-0.5, Math.min(0.5, (pointer.y - target.top) / target.height - 0.5));
        }
      }
      const pointerWeight = 1 - exit;

      hero.style.setProperty("--hero-x", `${x * 18 * pointerWeight}px`);
      hero.style.setProperty("--hero-y", `${y * 14 * pointerWeight}px`);
      hero.style.setProperty("--hero-tilt", `${x * 3 * pointerWeight}deg`);
      hero.style.setProperty("--hero-drift", `${exit * 24}px`);
      hero.style.setProperty("--hero-roll", `${exit * 2.5}deg`);
      hero.style.setProperty("--hero-scale", `${1 - exit * 0.055}`);
    }

    function update() {
      if (!frame && enabled.matches && visible && !document.hidden) {
        frame = window.requestAnimationFrame(render);
      }
    }

    function onPointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !enabled.matches) return;
      pointer = { x: event.clientX, y: event.clientY };
      update();
    }

    function onPointerLeave() {
      pointer = null;
      update();
    }

    function onScroll() {
      // Let reading and scroll exit settle without retaining the old hover angle.
      pointer = null;
      update();
    }

    function stop() {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      pointer = null;
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) update();
      else stop();
    });
    observer.observe(hero);

    const onPreference = () => {
      stop();
      update();
    };
    stage.addEventListener("pointermove", onPointerMove, { passive: true });
    stage.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    document.addEventListener("visibilitychange", onPreference);
    enabled.addEventListener("change", onPreference);

    return () => {
      stop();
      observer.disconnect();
      stage.removeEventListener("pointermove", onPointerMove);
      stage.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      document.removeEventListener("visibilitychange", onPreference);
      enabled.removeEventListener("change", onPreference);
    };
  }, [heroId]);

  return null;
}
