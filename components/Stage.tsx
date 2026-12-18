"use client";
import { useEffect, useRef, useState } from "react";
import type { CapsuleStage, Scene, Slot } from "@/lib/stage";

/**
 * A pinned 3D capsule behind its children. Children marked `data-scene` choose what it does as they
 * scroll to the middle of the screen; the hero's command buttons send a `capsule` event.
 */
export default function Stage({ children }: { children: React.ReactNode }) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<"wait" | "live" | "none">("wait");

  useEffect(() => {
    const root = wrap.current!;
    let stage: CapsuleStage | null = null;
    let gone = false;
    const off: (() => void)[] = [];
    let scene: Scene = "run";
    let slot: Slot = "hero";

    import("@/lib/stage")
      .then(({ CapsuleStage }) => {
        if (gone) return;
        const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
        stage = new CapsuleStage(canvas.current!, { still });
        stage.set(scene, slot);
        setState("live");

        const fit = () => {
          stage?.resize();
          const h1 = root.querySelector("h1"), tall = canvas.current?.clientHeight;
          if (!h1 || !tall) return;
          const box = h1.getBoundingClientRect();
          stage?.beside((box.top - root.getBoundingClientRect().top + box.height * 0.62) / tall);
        };
        document.fonts?.ready.then(() => !gone && fit());
        const size = new ResizeObserver(fit);
        size.observe(canvas.current!);
        let onScreen = true;
        const pace = () => (onScreen && !document.hidden ? stage?.start() : stage?.stop());
        const seen = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; pace(); });
        seen.observe(root);
        document.addEventListener("visibilitychange", pace);
        const move = (e: PointerEvent) =>
          e.pointerType === "mouse" && stage?.point((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1);
        window.addEventListener("pointermove", move, { passive: true });
        off.push(() => size.disconnect(), () => seen.disconnect(),
          () => document.removeEventListener("visibilitychange", pace), () => window.removeEventListener("pointermove", move));
        pace();
      })
      .catch(() => !gone && setState("none")); // no WebGL: the still picture stays

    const command = (e: Event) => {
      scene = (e as CustomEvent<Scene>).detail;
      stage?.set(scene, slot);
    };
    window.addEventListener("capsule", command);
    const middle = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          scene = el.dataset.scene as Scene;
          slot = el.dataset.slot === "hero" ? "hero" : "story";
          root.dataset.slot = slot;
          stage?.set(scene, slot);
        }
      },
      { rootMargin: "-48% 0px -48% 0px" },
    );
    root.querySelectorAll("[data-scene]").forEach((el) => middle.observe(el));

    return () => {
      gone = true;
      off.forEach((f) => f());
      window.removeEventListener("capsule", command);
      middle.disconnect();
      stage?.dispose();
    };
  }, []);

  return (
    <div className="stage" ref={wrap} data-state={state} data-slot="hero">
      <div className="stage-pin" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="stage-still" src="/capsule.webp" alt="" />
        <canvas ref={canvas} />
      </div>
      <div className="stage-content">{children}</div>
    </div>
  );
}
