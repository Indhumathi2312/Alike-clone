"use client";

import Image from "next/image";
import { useState } from "react";
import { PAGE_FEATURES } from "@/data/landing";
import { FeaturePlaylist } from "@/components/ui/FeaturePlaylist";
import { FeatureVisual } from "@/components/ui/FeatureVisual";

export function PageFeatureSection() {
  const [active, setActive] = useState(0);

  return (
    <section
      className="flex flex-col items-center px-0 min-[1100px]:px-6 py-0 min-[1100px]:py-3 max-w-[1440px] mx-auto"
      aria-labelledby="page-feature-heading"
    >
      <div className="flex w-full flex-col items-center justify-center min-[1100px]:rounded-[64px] bg-[#F0F4EF] px-8 min-[1100px]:px-10 py-[80px] min-[1100px]:py-[100px]">
        <div className="flex w-full max-w-[1152px] flex-col items-start gap-14">
          <div className="flex w-full max-w-[600px] flex-col items-start gap-8">
            <div className="flex items-center gap-1">
              <div className="relative h-7 w-[63px] shrink-0" aria-hidden="true">
                <span className="absolute inset-[5.57%_2.23%]">
                  <Image
                    src="/images/alike-wordmark.svg"
                    alt=""
                    width={63}
                    height={28}
                    unoptimized
                    className="absolute inset-0 block size-full max-w-none"
                    draggable={false}
                  />
                </span>
              </div>
              <p className="caption rounded-full bg-brand-pink px-3 py-1 text-foreground">
                Page
              </p>
            </div>

            <div className="flex w-full flex-col gap-4">
              <h2 id="page-feature-heading" className="w-full text-primary">
                More than link-in-bio. One site. Built around what you create.
              </h2>
              <p className="w-full font-normal leading-normal text-secondary-foreground opacity-70">
                Your audience deserves more than a list of links. With alike,
                your link-in-bio can become your website, storefront, portfolio,
                blog and digital product shop—all under your own brand.
              </p>
            </div>
          </div>

          <div className="flex w-full flex-col items-stretch gap-12 min-[1100px]:flex-row min-[1100px]:items-center">
            <FeaturePlaylist
              items={PAGE_FEATURES}
              active={active}
              onSelect={setActive}
              trackClass="bg-primary/15"
              fillClass="bg-primary"
              inactiveColor="#5a5a5a"
              descriptionClass="text-secondary-foreground opacity-70"
              controls="page-feature-visual"
              labelledBy="page-feature-heading"
            />

            <FeatureVisual
              id="page-feature-visual"
              items={PAGE_FEATURES}
              active={active}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
