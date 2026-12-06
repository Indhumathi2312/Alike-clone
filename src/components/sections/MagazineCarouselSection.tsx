"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MAGAZINE_CARDS } from "@/data/landing";
import { CarouselArrowIcon } from "@/components/ui/Icons";

const CARD_GAP = 0;
const COPIES = [0, 1, 2];
const WHEEL_MULTIPLIER = 1.5;
const DRAG_MULTIPLIER = 1;
const AUTO_ADVANCE_MS = 2000;
const SPRING = { mass: 1, damping: 34 };
const BASE_TOP_PADDING = 40;
const MIN_CLEARANCE = 12;

function getCarouselLayout(width: number) {
  if (width >= 1200) return { perView: 3.5, rotate: 25, depth: 250 };
  if (width >= 1024) return { perView: 3.5, rotate: 30, depth: 200 };
  if (width >= 640) return { perView: 3, rotate: 30, depth: 150 };
  if (width >= 480) return { perView: 2, rotate: 35, depth: 150 };
  return { perView: 2, rotate: 45, depth: 150 };
}

function getArcTransform(
  offset: number,
  cardWidth: number,
  rotateDeg: number,
  depth: number
) {
  if (rotateDeg === 0 || cardWidth === 0) {
    return { x: 0, z: 0, rotate: 0 };
  }
  const rad = (rotateDeg * Math.PI) / 180;
  const arcFactor = 1 - Math.cos(offset * rad);
  const radius = (cardWidth * 0.5) / Math.sin(rad / 2);
  return {
    x: offset * (cardWidth / 3) * arcFactor,
    z: radius * arcFactor - depth,
    rotate: offset * rotateDeg,
  };
}

function computeTopPadding(
  viewportWidth: number,
  cardWidth: number,
  cardHeight: number,
  rotateDeg: number,
  depth: number,
  perspective: number,
  originYRatio: number
) {
  if (
    rotateDeg === 0 ||
    cardWidth === 0 ||
    cardHeight === 0 ||
    viewportWidth === 0 ||
    !Number.isFinite(perspective) ||
    perspective <= 0
  ) {
    return BASE_TOP_PADDING;
  }

  const minTopY = (padTop: number) => {
    const totalHeight = padTop + cardHeight;
    const originY = originYRatio * totalHeight;
    const centerX = viewportWidth / 2;
    let lowestY = Infinity;

    for (let offset = -4; offset <= 4; offset += 0.05) {
      const arc = getArcTransform(offset, cardWidth, rotateDeg, depth);
      const rad = (arc.rotate * Math.PI) / 180;
      const baseLeft = centerX - offset * cardWidth;
      const projectedCorners: { x: number; y: number }[] = [];

      for (const halfX of [-cardWidth / 2, cardWidth / 2]) {
        const z = -halfX * Math.sin(rad) + arc.z;
        const denom = perspective - z;
        if (denom <= 8) continue;
        const scale = perspective / denom;
        const projX = centerX + (baseLeft + halfX * Math.cos(rad) + arc.x - centerX) * scale;
        const projY = originY + (padTop - originY) * scale;
        projectedCorners.push({ x: projX, y: projY });
      }

      if (projectedCorners.length < 2) continue;
      const [left, right] =
        projectedCorners[0].x <= projectedCorners[1].x
          ? [projectedCorners[0], projectedCorners[1]]
          : [projectedCorners[1], projectedCorners[0]];
      const span = right.x - left.x;
      if (span < 1) continue;

      const clampLeft = Math.max(left.x, 0);
      const clampRight = Math.min(right.x, viewportWidth);
      if (clampRight < clampLeft) continue;

      for (const sampleX of [clampLeft, clampRight]) {
        const sampleY = left.y + ((sampleX - left.x) / span) * (right.y - left.y);
        if (sampleY < lowestY) lowestY = sampleY;
      }
    }

    return lowestY;
  };

  if (minTopY(BASE_TOP_PADDING) >= MIN_CLEARANCE) return BASE_TOP_PADDING;

  let low = BASE_TOP_PADDING;
  let high = Math.max(cardHeight, BASE_TOP_PADDING + 1);
  while (minTopY(high) < MIN_CLEARANCE && high < viewportWidth) {
    high *= 1.5;
  }
  for (let i = 0; i < 16; i += 1) {
    const mid = (low + high) / 2;
    if (minTopY(mid) < MIN_CLEARANCE) {
      low = mid;
    } else {
      high = mid;
    }
  }
  return Math.ceil(high);
}

function clamp(value: number, min: number, max: number) {
  return Math.min(Math.max(value, min), max);
}

function wrap(min: number, max: number, value: number) {
  const range = max - min;
  if (range === 0) return min;
  return ((((value - min) % range) + range) % range) + min;
}

function stepSpring(
  state: { value: number; velocity: number },
  target: number,
  config: { mass: number; damping: number },
  dt: number
) {
  const fixedStep = 1 / 120;
  let remaining = dt;
  while (remaining > 0) {
    const step = Math.min(fixedStep, remaining);
    const accel =
      (-280 * (state.value - target) - config.damping * state.velocity) /
      config.mass;
    state.velocity += accel * step;
    state.value += state.velocity * step;
    remaining -= step;
  }
}

export function MagazineCarouselSection() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [isDragging, setIsDragging] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const controlsRef = useRef<{
    previous: () => void;
    next: () => void;
    setHovered: (hovered: boolean) => void;
    setFocused: (focused: boolean) => void;
  }>({
    previous: () => {},
    next: () => {},
    setHovered: () => {},
    setFocused: () => {},
  });

  useEffect(() => {
    const scroller = scrollerRef.current;
    const track = trackRef.current;
    if (!scroller || !track) return;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = media.matches;
    let rafId = 0;
    let destroyed = false;
    let lastTime = performance.now();
    let prevViewportWidth = 0;
    let prevCardWidth = 0;
    let layout = { perView: 4, rotate: 25, depth: 250 };
    let isHovered = false;
    let isFocused = false;
    let revealed = false;

    let targetX = 0;
    let cardWidth = 320;
    let viewportWidth = 0;
    let spring = { value: 0, velocity: 0 };

    const drag = {
      active: false,
      startX: 0,
      startValue: 0,
      lastX: 0,
      lastTime: 0,
      velocity: 0,
    };

    const getStep = () => cardWidth + CARD_GAP;
    const centerOffsetForIndex = (idx: number) =>
      viewportWidth / 2 - (idx * getStep() + cardWidth / 2);
    const nearestIndex = (x: number) => {
      const step = getStep();
      return step === 0 ? 0 : Math.round((viewportWidth / 2 - cardWidth / 2 - x) / step);
    };
    const snapToNearest = (x = targetX) => {
      if (getStep() === 0 || viewportWidth === 0) return;
      targetX = centerOffsetForIndex(nearestIndex(x));
    };

    const updateTopPadding = () => {
      const firstCard = track.querySelector("[data-abs]") as HTMLElement | null;
      const cardHeight = firstCard?.offsetHeight ?? 0;
      const computed = getComputedStyle(scroller);
      const perspective = Number.parseFloat(computed.perspective);
      const originY = Number.parseFloat(computed.perspectiveOrigin.split(" ")[1] ?? "");
      const originYRatio =
        scroller.offsetHeight > 0 && Number.isFinite(originY)
          ? originY / scroller.offsetHeight
          : 0.38;
      const { rotate, depth } = reducedMotion
        ? { rotate: 0, depth: 0 }
        : layout;
      const nextPad = `${computeTopPadding(
        viewportWidth,
        cardWidth,
        cardHeight,
        rotate,
        depth,
        perspective,
        originYRatio
      )}px`;
      if (scroller.style.paddingTop !== nextPad) {
        scroller.style.paddingTop = nextPad;
      }
    };

    const updateSizes = () => {
      const width = scroller.clientWidth;
      if (width === 0) return;
      viewportWidth = width;
      layout = getCarouselLayout(width);
      const nextCardWidth = width / layout.perView;
      cardWidth = nextCardWidth;
      const step = nextCardWidth + CARD_GAP;

      for (const el of track.querySelectorAll<HTMLElement>("[data-abs]")) {
        el.style.width = `${nextCardWidth}px`;
      }

      if (prevViewportWidth === 0) {
        const startIdx = Math.floor((MAGAZINE_CARDS.length - 1) / 2);
        const startX = width / 2 - (startIdx * step + nextCardWidth / 2);
        targetX = startX;
        spring = { value: startX, velocity: 0 };
      } else if (width !== prevViewportWidth || nextCardWidth !== prevCardWidth) {
        const ratio = step / (prevCardWidth + CARD_GAP);
        const shift = (width - prevViewportWidth) / 2;
        targetX = targetX * ratio + shift;
        spring.value = spring.value * ratio + shift;
      }

      prevViewportWidth = width;
      prevCardWidth = nextCardWidth;
      if (!drag.active) snapToNearest();
      updateTopPadding();
    };

    const renderFrame = () => {
      const width = scroller.clientWidth;
      const step = getStep();
      const wrappedX = wrap(-(MAGAZINE_CARDS.length * step), 0, spring.value);
      track.style.transform = `translate3d(${wrappedX}px, 0, 0)`;

      if (width === 0 || step === 0) return;
      const { rotate, depth } = reducedMotion
        ? { rotate: 0, depth: 0 }
        : layout;
      const center = width / 2;
      const cardEls = track.querySelectorAll<HTMLElement>("[data-abs]");

      for (const card of cardEls) {
        const absIndex = Number(card.dataset.abs);
        const cardCenter = wrappedX + absIndex * step + cardWidth / 2;
        const offset = (center - cardCenter) / step;
        const arc = getArcTransform(offset, cardWidth, rotate, depth);
        card.style.transform = `translate3d(${arc.x}px, 0, ${arc.z}px) rotateY(${arc.rotate}deg)`;
        card.style.zIndex = String(100 - Math.round(Math.abs(offset) * 10));

        const absOffset = Math.abs(offset);
        const fadeDistance = layout.perView <= 2 ? 0.72 : 1.55;
        card.style.setProperty(
          "--caption",
          clamp(1 - (absOffset / fadeDistance) ** 2, 0, 1).toFixed(3)
        );
      }

      if (!revealed) {
        revealed = true;
        setIsReady(true);
      }
    };

    const tick = (now: number) => {
      if (destroyed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (reducedMotion || drag.active) {
        spring = { value: targetX, velocity: 0 };
      } else {
        stepSpring(spring, targetX, SPRING, dt);
      }

      renderFrame();

      if (
        !drag.active &&
        Math.abs(spring.value - targetX) < 0.2 &&
        Math.abs(spring.velocity) < 0.8
      ) {
        spring = { value: targetX, velocity: 0 };
        renderFrame();
        rafId = 0;
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startAnimation = () => {
      if (destroyed || rafId !== 0) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    let autoTimer = 0;
    let wheelStartX: number | null = null;
    let wheelDelta = 0;
    let wheelEndTimer = 0;

    const scheduleAutoAdvance = () => {
      window.clearTimeout(autoTimer);
      if (
        destroyed ||
        reducedMotion ||
        isHovered ||
        isFocused ||
        MAGAZINE_CARDS.length < 2
      ) {
        return;
      }
      autoTimer = window.setTimeout(() => {
        if (drag.active || wheelStartX !== null) {
          scheduleAutoAdvance();
          return;
        }
        snapToNearest();
        targetX -= getStep();
        startAnimation();
        scheduleAutoAdvance();
      }, AUTO_ADVANCE_MS);
    };

    controlsRef.current = {
      previous: () => {
        snapToNearest();
        targetX += getStep();
        startAnimation();
        scheduleAutoAdvance();
      },
      next: () => {
        snapToNearest();
        targetX -= getStep();
        startAnimation();
        scheduleAutoAdvance();
      },
      setHovered: (hovered) => {
        isHovered = hovered;
        scheduleAutoAdvance();
      },
      setFocused: (focused) => {
        isFocused = focused;
        scheduleAutoAdvance();
      },
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (
        e.button !== 0 ||
        (e.target instanceof Element && e.target.closest("button"))
      ) {
        return;
      }
      drag.active = true;
      setIsDragging(true);
      drag.startX = e.clientX;
      drag.startValue = targetX;
      drag.lastX = e.clientX;
      drag.lastTime = performance.now();
      drag.velocity = 0;
      try {
        scroller.setPointerCapture(e.pointerId);
      } catch {
        // Ignore capture failure
      }
      startAnimation();
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!drag.active) return;
      const now = performance.now();
      const dt = now - drag.lastTime;
      if (dt > 0) {
        drag.velocity = ((e.clientX - drag.lastX) / dt) * 1000 * DRAG_MULTIPLIER;
      }
      drag.lastX = e.clientX;
      drag.lastTime = now;
      targetX = drag.startValue + (e.clientX - drag.startX) * DRAG_MULTIPLIER;
    };

    const handlePointerUp = (e: PointerEvent) => {
      if (!drag.active) return;
      drag.active = false;
      setIsDragging(false);
      if (performance.now() - drag.lastTime < 48) {
        targetX += drag.velocity * 0.08;
      }
      drag.velocity = 0;
      snapToNearest();
      scheduleAutoAdvance();
      if (scroller.hasPointerCapture(e.pointerId)) {
        scroller.releasePointerCapture(e.pointerId);
      }
      startAnimation();
    };

    const handleWheel = (e: WheelEvent) => {
      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const isShiftWheel = e.shiftKey && e.deltaY !== 0;
      if (!isHorizontal && !isShiftWheel) return;

      const delta = isHorizontal ? e.deltaX : e.deltaY;
      if (!delta) return;

      e.preventDefault();
      if (wheelStartX === null) wheelStartX = targetX;
      wheelDelta += delta;
      targetX = wheelStartX - wheelDelta * WHEEL_MULTIPLIER;

      window.clearTimeout(wheelEndTimer);
      wheelEndTimer = window.setTimeout(() => {
        const step = getStep();
        const originX = wheelStartX ?? targetX;
        const traveled = wheelDelta * WHEEL_MULTIPLIER;
        wheelStartX = null;
        wheelDelta = 0;
        if (step === 0) return;

        let indexDelta = Math.round(traveled / step);
        if (indexDelta === 0 && Math.abs(traveled) > 6) {
          indexDelta = Math.sign(traveled);
        }
        targetX = centerOffsetForIndex(nearestIndex(originX) + indexDelta);
        startAnimation();
        scheduleAutoAdvance();
      }, 80);

      startAnimation();
    };

    const handleReducedMotionChange = () => {
      reducedMotion = media.matches;
      updateTopPadding();
      startAnimation();
      scheduleAutoAdvance();
    };

    const resizeObserver = new ResizeObserver(() => {
      updateSizes();
      renderFrame();
      startAnimation();
    });

    updateSizes();
    renderFrame();
    scheduleAutoAdvance();
    resizeObserver.observe(scroller);

    scroller.addEventListener("wheel", handleWheel, { passive: false });
    scroller.addEventListener("pointerdown", handlePointerDown);
    scroller.addEventListener("pointermove", handlePointerMove);
    scroller.addEventListener("pointerup", handlePointerUp);
    scroller.addEventListener("pointercancel", handlePointerUp);
    media.addEventListener("change", handleReducedMotionChange);

    return () => {
      destroyed = true;
      window.clearTimeout(autoTimer);
      window.clearTimeout(wheelEndTimer);
      if (rafId !== 0) cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      scroller.removeEventListener("wheel", handleWheel);
      scroller.removeEventListener("pointerdown", handlePointerDown);
      scroller.removeEventListener("pointermove", handlePointerMove);
      scroller.removeEventListener("pointerup", handlePointerUp);
      scroller.removeEventListener("pointercancel", handlePointerUp);
      media.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return (
    <section
      className="pt-[8vh] min-[1100px]:pt-[15vh] pb-[8vh] min-[1100px]:pb-[10vh]"
      aria-roledescription="carousel"
      aria-label="Ways to use alike"
      onMouseEnter={() => controlsRef.current.setHovered(true)}
      onMouseLeave={() => controlsRef.current.setHovered(false)}
      onFocusCapture={() => controlsRef.current.setFocused(true)}
      onBlurCapture={(e) => {
        const next = e.relatedTarget;
        if (next instanceof Node && e.currentTarget.contains(next)) return;
        controlsRef.current.setFocused(false);
      }}
    >
      <div className="flex flex-col items-center gap-1 pb-2">
        <p className="text-center text-muted-foreground">Tools you need</p>
        <h3 className="text-center text-foreground max-w-[650px] px-8 min-[1100px]:px-10">
          One place instead of five tools. Built for creators economy.
        </h3>
      </div>

      <div
        ref={scrollerRef}
        className={`scroller relative flex w-full items-start overflow-hidden select-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <div
          ref={trackRef}
          className={`track flex items-center ${isReady ? "" : "opacity-0"}`}
          role="list"
        >
          {COPIES.map((copyIdx) =>
            MAGAZINE_CARDS.map((card, cardIdx) => {
              const absIndex = copyIdx * MAGAZINE_CARDS.length + cardIdx;
              const isPrimaryCopy = copyIdx === 0;
              return (
                <article
                  key={`${copyIdx}-${card.src}`}
                  className="card flex shrink-0 flex-col"
                  data-abs={absIndex}
                  role="listitem"
                  aria-hidden={!isPrimaryCopy || undefined}
                >
                  <Image
                    src={card.src}
                    alt={isPrimaryCopy ? card.alt : ""}
                    width={600}
                    height={600}
                    sizes="(min-width: 1200px) 29vw, (min-width: 640px) 33vw, 50vw"
                    loading={isPrimaryCopy && cardIdx === 0 ? "eager" : "lazy"}
                    draggable={false}
                    className="aspect-square w-full rounded-28 object-cover border border-black/15"
                  />
                  <div className="scroller-caption flex w-full flex-col items-center gap-2 pt-8 px-4">
                    <div className="flex items-center justify-center">
                      <p className="text-center whitespace-nowrap text-[28px] font-medium text-foreground">
                        {card.label}
                      </p>
                    </div>
                    <p className="w-full text-center h-[64px] text-foreground/70">
                      {card.description}
                    </p>
                  </div>
                </article>
              );
            })
          )}
        </div>

        <div className="edge edge-left" aria-hidden="true" />
        <div className="edge edge-right" aria-hidden="true" />
      </div>

      <div className="flex items-center justify-center gap-16">
        <button
          type="button"
          onClick={() => controlsRef.current.previous()}
          className="inline-flex size-10 border border-border items-center justify-center rounded-full text-foreground hover:opacity-60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          aria-label="Previous"
        >
          <CarouselArrowIcon direction="previous" />
        </button>
        <button
          type="button"
          onClick={() => controlsRef.current.next()}
          className="inline-flex size-10 border border-border items-center justify-center rounded-full text-foreground hover:opacity-60 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          aria-label="Next"
        >
          <CarouselArrowIcon direction="next" />
        </button>
      </div>
    </section>
  );
}
