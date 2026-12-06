"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { HERO_SLIDES } from "@/data/landing";
import { EXTERNAL_URLS } from "@/data/navigation";
import { ExampleNamePlaceholder } from "@/components/ui/ExampleNamePlaceholder";
import { HeroLiquidCanvas } from "@/components/ui/HeroLiquidCanvas";

const SLIDE_INTERVAL_MS = 3500;

export function HeroSection() {
  const [slug, setSlug] = useState("");
  const [focused, setFocused] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, SLIDE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [reducedMotion]);

  return (
    <section
      className="hero relative flex items-end overflow-hidden px-8 min-[1000px]:px-10 pt-[130px] pb-[80px] h-auto [@media(min-width:1100px)_and_(min-height:800px)]:h-[100vh]"
      data-nav-claim=""
    >
      <HeroLiquidCanvas
        slides={HERO_SLIDES}
        index={slideIndex}
        coverY={0.32}
        intro
        priority
        className="pointer-events-none absolute inset-0 size-full max-w-none"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-r from-black/85 from-0% via-black/50 via-36% to-transparent to-72%"
      />

      <div className="relative z-10 flex w-full min-w-0 flex-1 items-center">
        <div className="flex w-full min-w-0 flex-col items-start gap-16">
          <div className="flex w-full max-w-[650px] flex-col gap-6">
            <p className="text-[1.3125rem] font-medium leading-[1.3] tracking-[-0.015em] text-primary-foreground">
              More than link-in-bio.
            </p>
            <h1 className="font-black text-primary-foreground">
              Showcase, Sell &amp;
              <br />
              grow your digital business.
            </h1>
            <p className="text-primary-foreground">
              Build a beautiful creator commerce-in-bio for your links,
              portfolio, blog and storefront. Launch digital products, accept
              payments and keep more of every sale with 0% Alike platform
              commission.
            </p>
          </div>

          <form
            className="flex w-full max-w-[550px] flex-col gap-4"
            action={EXTERNAL_URLS.claim}
            method="get"
          >
            <div className="flex w-full flex-col gap-2 overflow-hidden rounded-32 border-[0.5px] border-white/20 bg-primary/80 backdrop-blur-sm px-4 pt-2 pb-4 shadow-xl">
              <label className="flex items-center gap-1 px-2 py-3 text-[18px] text-primary-foreground">
                <span className="shrink-0">alike.page/</span>
                <span className="relative min-w-0 flex-1">
                  <ExampleNamePlaceholder
                    hidden={slug.length > 0}
                    paused={focused}
                    className="text-[#d4d4d4]"
                  />
                  <input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    name={slug.trim() ? "slug" : undefined}
                    aria-label="alike.page/ page name"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    className="relative z-10 min-w-0 w-full rounded-sm bg-transparent text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  />
                </span>
              </label>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[20px] bg-brand-orange px-6 py-3 font-medium text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
              >
                Claim your free domain{" "}
                <Image
                  src="/images/get-started-arrow.svg"
                  alt=""
                  width={16}
                  height={16}
                  unoptimized
                  draggable={false}
                  className="text-primary-foreground"
                />
              </button>
            </div>
            <p className="caption text-primary-foreground">
              No card required · Live in minutes
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
