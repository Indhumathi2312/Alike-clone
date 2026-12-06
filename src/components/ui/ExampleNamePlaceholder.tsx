"use client";

import { useEffect, useRef, useState } from "react";
import { PLACEHOLDER_NAMES } from "@/data/landing";

interface ExampleNamePlaceholderProps {
  hidden?: boolean;
  paused?: boolean;
  className?: string;
}

const HOLD_DURATION_MS = 1800;
const TRANSITION_DURATION_MS = 560;

export function ExampleNamePlaceholder({
  hidden = false,
  paused = false,
  className = "",
}: ExampleNamePlaceholderProps) {
  const [index, setIndex] = useState(0);
  const [leavingName, setLeavingName] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const prevIndexRef = useRef(0);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  const isRunning = !hidden && !paused && !reducedMotion;

  useEffect(() => {
    if (!isRunning) return;

    const interval = window.setInterval(() => {
      setIndex((current) => (current + 1) % PLACEHOLDER_NAMES.length);
    }, HOLD_DURATION_MS + TRANSITION_DURATION_MS);

    return () => window.clearInterval(interval);
  }, [isRunning]);

  useEffect(() => {
    if (prevIndexRef.current === index) return;
    const previous = PLACEHOLDER_NAMES[prevIndexRef.current];
    prevIndexRef.current = index;
    setLeavingName(previous);

    const timer = window.setTimeout(() => {
      setLeavingName(null);
    }, TRANSITION_DURATION_MS);

    return () => window.clearTimeout(timer);
  }, [index]);

  if (hidden) return null;

  const currentName = PLACEHOLDER_NAMES[index] ?? PLACEHOLDER_NAMES[0];

  return (
    <span
      className={`pointer-events-none absolute inset-0 z-0 flex items-center overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <span className="shrink-0 pr-1">e.g.</span>
      <span className="name-window">
        {leavingName ? (
          <span key={`leave-${leavingName}`} className="name-leave">
            {leavingName}
          </span>
        ) : null}
        <span key={`enter-${currentName}-${index}`} className="name-enter">
          {currentName}
        </span>
      </span>
    </span>
  );
}
