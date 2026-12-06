"use client";

import Image from "next/image";
import { useState } from "react";
import { STORE_FEATURES } from "@/data/landing";
import { FeaturePlaylist } from "@/components/ui/FeaturePlaylist";
import { FeatureVisual } from "@/components/ui/FeatureVisual";
import { ProductMarquee } from "@/components/sections/ProductMarquee";
import { PlatformIcons } from "@/components/sections/PlatformIcons";

export function StoreFeatureSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      className="flex flex-col items-center px-0 min-[1100px]:px-6 py-0 min-[1100px]:py-3 max-w-[1440px] mx-auto"
      aria-labelledby="store-feature-heading"
    >
      <div className="flex w-full flex-col items-center gap-2 overflow-hidden min-[1100px]:rounded-[64px] bg-[#120412] px-8 min-[1100px]:px-10 py-[80px] min-[1100px]:py-[100px] text-primary-foreground">
        <div className="flex w-full max-w-[1152px] flex-col items-start gap-14">
          <div className="flex w-full flex-col max-w-[800px] items-start gap-8">
            <div className="flex items-center gap-1">
              <div className="relative h-6 w-[54px] shrink-0" aria-hidden="true">
                <span className="absolute inset-[5.57%_2.23%]">
                  <Image
                    src="/images/alike-wordmark-light.svg"
                    alt=""
                    width={54}
                    height={24}
                    unoptimized
                    className="absolute inset-0 block size-full max-w-none rounded-24 border-[0.5px] border-black/15"
                    draggable={false}
                  />
                </span>
              </div>
              <p className="caption rounded-full bg-brand-green px-3 py-1 text-foreground">
                Store
              </p>
            </div>

            <div className="flex w-full flex-col gap-4">
              <h3
                id="store-feature-heading"
                className="flex w-full flex-wrap items-end gap-x-3.5 gap-y-2 min-[1100px]:flex-nowrap"
              >
                <span className="min-w-0">Earn your first</span>
                <span className="bg-gradient-to-r from-[#c3dbff] to-[rgb(255_184_252/0.82)] bg-clip-text font-['Bradley_Hand','Bradley_Hand_ITC','Caveat',cursive] leading-[0.8] font-bold tracking-[-0.56px] whitespace-nowrap text-transparent not-italic">
                  $dollar
                </span>
              </h3>
              <p className="w-full opacity-70">
                Create and share a dedicated product payment link to Instagram,
                TikTok, YouTube, X, newsletters—or anywhere your audience finds
                you.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col items-stretch gap-12 min-[1100px]:flex-row-reverse min-[1100px]:items-center">
            <FeaturePlaylist
              items={STORE_FEATURES}
              active={active}
              onSelect={setActive}
              trackClass="bg-white/20"
              fillClass="bg-white"
              inactiveColor="#8f8f8f"
              descriptionClass="text-muted"
              controls="store-feature-visual"
              labelledBy="store-feature-heading"
            />

            <FeatureVisual
              id="store-feature-visual"
              items={STORE_FEATURES}
              active={active}
            />
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-10 pt-[100px]">
          <div className="flex w-full max-w-[556px] flex-col gap-2 text-center text-background">
            <h4 className="font-medium">Sell your product</h4>
            <p className="opacity-70">
              Transform your life principles, skills, knowledge, and any assets
              into a valuable product. Create something meaningful for your
              audience.
            </p>
          </div>

          <ProductMarquee />
          <PlatformIcons />
        </div>
      </div>
    </section>
  );
}
