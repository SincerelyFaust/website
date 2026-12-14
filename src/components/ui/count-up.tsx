"use client";

import { useEffect, useRef, useState } from "react";

import { useContentReveal } from "@/components/ui/loading-content";

type CountUpProps = {
  to: number | null | undefined;
};

const durationMs = 900;
const numberFormat = new Intl.NumberFormat("en-US");

export function CountUp({ to }: CountUpProps) {
  const reveal = useContentReveal(to === undefined);
  const ref = useRef<HTMLSpanElement>(null);
  const current = useRef(0);
  const started = useRef(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    const target = to;
    if (!node || target == null) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    let frame = 0;
    let active = true;

    const start = () => {
      if (!active) return;
      observer?.disconnect();
      started.current = true;
      cancelAnimationFrame(frame);

      const from = current.current;
      const startTime = performance.now();

      const step = (now: number) => {
        const progress =
          motion.matches || from === target ? 1 : Math.min(1, (now - startTime) / durationMs);
        const eased = 1 - Math.pow(1 - progress, 3);
        const next = progress === 1 ? target : from + (target - from) * eased;

        current.current = next;
        setValue(next);
        if (progress < 1) frame = requestAnimationFrame(step);
      };

      frame = requestAnimationFrame(step);
    };

    const handleMotionChange = () => {
      if (motion.matches) start();
    };

    if (started.current || motion.matches || typeof IntersectionObserver === "undefined") {
      start();
    } else {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry?.isIntersecting) start();
        },
        { threshold: 0.3 },
      );
      observer.observe(node);
    }

    motion.addEventListener("change", handleMotionChange);

    return () => {
      active = false;
      observer?.disconnect();
      cancelAnimationFrame(frame);
      motion.removeEventListener("change", handleMotionChange);
    };
  }, [to]);

  const display = to === null ? "—" : numberFormat.format(Math.round(value));
  const accessible =
    to === undefined ? "Loading" : to === null ? "Unavailable" : numberFormat.format(to);

  return (
    <span ref={ref}>
      {to === undefined ? (
        <span
          aria-hidden="true"
          className="inline-block h-[0.8em] w-[2.5ch] rounded-sm bg-skeleton motion-safe:animate-loading-pulse"
        />
      ) : (
        <span aria-hidden="true" className={reveal}>
          {display}
        </span>
      )}
      <span className="sr-only">{accessible}</span>
    </span>
  );
}
