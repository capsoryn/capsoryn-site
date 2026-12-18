"use client";
import { useEffect, useRef, useState } from "react";
import type { Lang } from "@/lib/lang";

/** A silent looping clip that plays only while on screen, and waits for a click under reduced motion. */
export default function Clip({ src, poster, label, lang }: { src: string; poster: string; label: string; lang: Lang }) {
  const zh = lang === "zh";
  const video = useRef<HTMLVideoElement>(null);
  const wanted = useRef(true); // false once the visitor pauses it
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = video.current!;
    wanted.current = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = new IntersectionObserver(
      ([e]) => (e.isIntersecting && wanted.current ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.35 },
    );
    seen.observe(v);
    return () => seen.disconnect();
  }, []);

  function toggle() {
    const v = video.current!;
    wanted.current = v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }

  return (
    <div className="clip">
      <div className="bar">
        <span className="name"><i className={playing ? "sq on" : "sq"} />{zh ? "控制台" : "Dashboard"}</span>
        <span className="state">{zh ? "录屏" : "Recording"}</span>
        <button type="button" onClick={toggle}>{zh ? (playing ? "暂停" : "播放") : playing ? "Pause" : "Play"}</button>
      </div>
      <video ref={video} poster={poster} width={1280} height={800} muted loop playsInline preload="none"
        aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)}>
        <source src={`${src}.webm`} type="video/webm" />
        <source src={`${src}.mp4`} type="video/mp4" />
      </video>
    </div>
  );
}
