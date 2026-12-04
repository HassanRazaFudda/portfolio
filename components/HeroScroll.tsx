"use client";

import Link from "next/link";
import { getImageProps } from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import manifest from "@/public/hero/manifest.json";
import { hero } from "@/content/home";

gsap.registerPlugin(ScrollTrigger);

const srcSet = (src: string, width: number, height: number) =>
  getImageProps({ alt: "", sizes: "100vw", src, width, height }).props.srcSet;

// Each video take lives in its own folder (public/hero/<version>), so caches never mix takes.
const base = `/hero/${manifest.version}`;
const desktopStart = srcSet(`${base}/poster.jpg`, 1920, 1068);
const desktopEnd = srcSet(`${base}/poster-end.jpg`, 1920, 1068);
const mobileEnd = srcSet(`${base}/poster-end-mobile.jpg`, 640, 684);
const {
  props: { srcSet: mobileStart, ...posterProps },
} = getImageProps({ alt: "", sizes: "100vw", src: `${base}/poster-mobile.jpg`, width: 640, height: 684 });

// Horizontal focus point for "cover" cropping: the laptop sits left of centre in the desktop frames.
const FOCUS_DESKTOP = 0.3;
const FOCUS_MOBILE = 0.5;

/** Loading order: a coarse pass first, then fill in, so any scroll position has a nearby frame. */
function loadOrder(count: number) {
  const order: number[] = [];
  const seen = new Set<number>();
  for (let step = 16; step >= 1; step = Math.floor(step / 2)) {
    for (let i = 0; i < count; i += step) {
      if (!seen.has(i)) {
        seen.add(i);
        order.push(i);
      }
    }
    if (step === 1) break;
  }
  if (!seen.has(count - 1)) order.push(count - 1);
  return order;
}

export default function HeroScroll() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!track || !stage || !canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const conn = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const loadFrames = !conn?.saveData;
    const mobile = window.matchMedia("(max-width: 767px)").matches;
    const count = mobile ? manifest.mobile.count : manifest.desktop.count;
    const dir = mobile ? "m" : "d";
    const focus = mobile ? FOCUS_MOBILE : FOCUS_DESKTOP;
    const frames: (HTMLImageElement | null)[] = new Array(count).fill(null);
    const ctx = canvas.getContext("2d");

    let target = 0;
    let drawn = -1;
    let raf = 0;
    let disposed = false;

    const nearestLoaded = (i: number) => {
      for (let d = 0; d < count; d++) {
        if (i - d >= 0 && frames[i - d]) return i - d;
        if (i + d < count && frames[i + d]) return i + d;
      }
      return -1;
    };

    const draw = () => {
      raf = 0;
      if (!ctx) return;
      const i = nearestLoaded(target);
      if (i < 0 || i === drawn) return;
      const img = frames[i]!;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.drawImage(img, (cw - w) * focus, (ch - h) / 2, w, h);
      drawn = i;
      canvas.style.opacity = "1";
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      drawn = -1;
      schedule();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Frames load only after the visitor starts interacting, so the first page load stays light.
    let started = false;
    const queue = loadOrder(count);
    const loadNext = async () => {
      while (!disposed && queue.length) {
        const i = queue.shift()!;
        const img = new Image();
        img.decoding = "async";
        img.src = `${base}/${dir}/${String(i + 1).padStart(4, "0")}.webp`;
        try {
          await img.decode();
        } catch {
          continue;
        }
        if (disposed) return;
        frames[i] = img;
        if (drawn < 0 || Math.abs(i - target) < Math.abs(drawn - target)) {
          drawn = drawn === i ? -1 : drawn;
          schedule();
        }
      }
    };
    const events = ["scroll", "wheel", "touchstart", "pointerdown", "keydown"] as const;
    const start = () => {
      if (started || !loadFrames) return;
      started = true;
      events.forEach((ev) => window.removeEventListener(ev, start));
      for (let k = 0; k < 4; k++) loadNext();
    };
    if (loadFrames) {
      events.forEach((ev) => window.addEventListener(ev, start, { passive: true, once: true }));
      if (window.scrollY > 0) start();
    }

    // The copy (question, then answer) is driven from CSS through --p, the scroll progress.
    const st = ScrollTrigger.create({
      trigger: track,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => {
        const p = self.progress;
        stage.style.setProperty("--p", p.toFixed(4));
        stage.classList.toggle("is-answer", p > 0.4);
        target = Math.round(p * (count - 1));
        schedule();
      },
    });

    return () => {
      disposed = true;
      st.kill();
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
      events.forEach((ev) => window.removeEventListener(ev, start));
    };
  }, []);

  return (
    <section aria-labelledby="hero-title" ref={trackRef} className="hero-track relative">
      <div ref={stageRef} className="hero-stage sticky top-16 h-[calc(100svh-4rem)] min-h-[34rem] overflow-hidden bg-paper">
        {/* Phones, tablets and narrow or tall windows: video in the lower part. Wide screens: video fills the stage. */}
        <div className="hero-media absolute inset-x-0 bottom-0 h-[52%] wide:inset-0 wide:h-full">
          <picture>
            <source media="(prefers-reduced-motion: reduce) and (min-width: 768px)" srcSet={desktopEnd} sizes="100vw" />
            <source media="(prefers-reduced-motion: reduce)" srcSet={mobileEnd} sizes="100vw" />
            <source media="(min-width: 768px)" srcSet={desktopStart} sizes="100vw" />
            {/* Decorative: paperwork on a desk flies into a laptop that shows a clean dashboard. */}
            <img {...posterProps} srcSet={mobileStart} alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover md:object-[30%_50%]" />
          </picture>
          <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full opacity-0" />
        </div>

        <div className="wrap relative z-10 pt-10 sm:pt-14 wide:flex wide:max-w-none wide:justify-end wide:px-[6vw] wide:pt-[12svh]">
          <div className="hero-copy grid max-w-[36rem] wide:max-w-[29rem]">
            <p className="hero-q font-serif text-[2.4rem] leading-[1.04] tracking-[-0.015em] text-ink sm:text-6xl lg:text-[3.6rem] wide:text-[3.9rem]">
              {hero.question}
            </p>
            <div className="hero-main">
              <h1 id="hero-title" className="text-[2.4rem] leading-[1.04] sm:text-6xl lg:text-[3.6rem] wide:text-[3.9rem]">
                {hero.h1}
              </h1>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={hero.primary.href} className="btn btn-primary">
                  {hero.primary.label}
                </Link>
                <Link href={hero.secondary.href} className="btn btn-secondary bg-paper/80">
                  {hero.secondary.label}
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="hero-scroll-hint absolute bottom-5 left-1/2 z-10 -translate-x-1/2 rounded-full bg-paper/85 px-4 py-1.5 font-mono text-xs uppercase tracking-[0.12em] text-ink-2"
        >
          Scroll
        </div>
      </div>
    </section>
  );
}
