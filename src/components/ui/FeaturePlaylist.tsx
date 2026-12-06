"use client";

import { useEffect, useRef, useState } from "react";
import type { FeaturePlaylistItem } from "@/data/landing";

interface FeaturePlaylistProps {
  items: FeaturePlaylistItem[];
  active: number;
  onSelect: (index: number) => void;
  duration?: number;
  trackClass?: string;
  fillClass?: string;
  inactiveColor: string;
  descriptionClass?: string;
  controls: string;
  labelledBy: string;
}

export function FeaturePlaylist({
  items,
  active,
  onSelect,
  duration = 5000,
  trackClass = "bg-primary/15",
  fillClass = "bg-primary",
  inactiveColor,
  descriptionClass = "text-secondary-foreground opacity-70",
  controls,
  labelledBy,
}: FeaturePlaylistProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const [cycle, setCycle] = useState(0);
  const [isHidden, setIsHidden] = useState(false);
  const [isIntersecting, setIsIntersecting] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isPaused = isHidden || !isIntersecting || isHovered || isFocused;

  useEffect(() => {
    const el = listRef.current;
    if (!el) return;

    const handleVisibility = () => setIsHidden(document.hidden);
    const observer = new IntersectionObserver(
      ([entry]) => setIsIntersecting(entry?.isIntersecting ?? false),
      { threshold: 0.35 }
    );

    handleVisibility();
    observer.observe(el);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  const handleSelect = (index: number) => {
    onSelect(index);
    setCycle((c) => c + 1);
  };

  const handleAnimationEnd = (eventCycle: number) => {
    if (items.length === 0 || eventCycle !== cycle) return;
    onSelect((active + 1) % items.length);
    setCycle((c) => c + 1);
  };

  return (
    <ul
      ref={listRef}
      className="flex min-w-0 flex-1 flex-col"
      aria-labelledby={labelledBy}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(e) => {
        const next = e.relatedTarget;
        if (next instanceof Node && e.currentTarget.contains(next)) return;
        setIsFocused(false);
      }}
    >
      {items.map((item, idx) => {
        const isActive = idx === active;
        return (
          <li key={item.title}>
            <button
              type="button"
              className="flex w-full items-stretch gap-8 rounded-md border-0 bg-transparent text-left focus-visible:ring-2 focus-visible:ring-ring"
              aria-pressed={isActive}
              aria-controls={controls}
              onClick={() => handleSelect(idx)}
            >
              <span
                className={`relative w-[1.5px] shrink-0 self-stretch overflow-hidden rounded-full ${trackClass}`}
                aria-hidden="true"
              >
                {isActive ? (
                  <span
                    key={`${idx}-${cycle}`}
                    className={`feature-play absolute inset-0 ${fillClass} ${
                      isPaused ? "is-paused" : ""
                    }`}
                    style={
                      {
                        "--play-duration": `${duration}ms`,
                      } as React.CSSProperties
                    }
                    onAnimationEnd={() => handleAnimationEnd(cycle)}
                  />
                ) : null}
              </span>

              <span
                className={`playlist-copy flex min-w-0 flex-1 flex-col transition-colors duration-300 ease py-4 gap-1 ${
                  isActive ? "" : "is-inactive"
                }`}
                style={
                  {
                    "--playlist-muted": inactiveColor,
                  } as React.CSSProperties
                }
              >
                <h5>{item.title}</h5>
                <p className={descriptionClass}>{item.body}</p>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
