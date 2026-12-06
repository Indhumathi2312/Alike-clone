import Image from "next/image";
import type { FeaturePlaylistItem } from "@/data/landing";

interface FeatureVisualProps {
  id: string;
  items: FeaturePlaylistItem[];
  active: number;
}

function TemplatesMockup({ alt }: { alt: string }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex size-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_25%_20%,#f6f0dc_0%,#e5ebd8_55%,#cfd9c8_100%)] p-6 sm:p-8"
    >
      <div className="grid w-full max-w-[520px] grid-cols-3 items-end gap-3.5 sm:gap-4">
        {/* Dora */}
        <div className="flex flex-col gap-3 rounded-[22px] border border-black/10 bg-[#faf7f2] p-3.5 shadow-[0_18px_38px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between">
            <span className="size-6 rounded-full bg-[#ffbeff] text-center text-[11px] leading-6 font-bold text-[#4e254d]">
              D
            </span>
            <span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-medium text-black/60">
              Portfolio
            </span>
          </div>
          <div className="aspect-[4/3] w-full rounded-[14px] bg-gradient-to-br from-[#ffd9c0] via-[#ffbeff] to-[#d6d3fe]" />
          <div className="flex flex-col gap-1">
            <span className="text-[14px] font-semibold tracking-tight text-neutral-900">
              Dora
            </span>
            <span className="text-[11px] leading-snug text-neutral-500">
              Visual designer &amp; art director
            </span>
          </div>
          <div className="mt-1 flex flex-col gap-1.5">
            <div className="h-6 rounded-full bg-neutral-900 text-center text-[10px] leading-6 font-medium text-white">
              Selected work
            </div>
            <div className="h-6 rounded-full bg-black/5 text-center text-[10px] leading-6 font-medium text-neutral-700">
              Book a call
            </div>
          </div>
        </div>

        {/* BoldBowl */}
        <div className="flex -translate-y-4 flex-col gap-3 rounded-[22px] border border-black/10 bg-[#18161a] p-3.5 text-white shadow-[0_24px_48px_rgba(0,0,0,0.16)]">
          <div className="flex items-center justify-between">
            <span className="size-6 rounded-full bg-[#cdf55a] text-center text-[11px] leading-6 font-bold text-black">
              B
            </span>
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-medium text-white/80">
              Store
            </span>
          </div>
          <div className="aspect-[4/3] w-full rounded-[14px] bg-gradient-to-br from-[#ff6875] via-[#ff330f] to-[#f6b51e]" />
          <div className="flex flex-col gap-1">
            <span className="text-[14px] font-semibold tracking-tight">
              BoldBowl
            </span>
            <span className="text-[11px] leading-snug text-white/65">
              Chef recipes &amp; meal guides
            </span>
          </div>
          <div className="mt-1 flex flex-col gap-1.5">
            <div className="h-6 rounded-full bg-[#cdf55a] text-center text-[10px] leading-6 font-semibold text-black">
              Shop eBooks
            </div>
            <div className="h-6 rounded-full bg-white/10 text-center text-[10px] leading-6 font-medium text-white/85">
              Weekly menu
            </div>
          </div>
        </div>

        {/* Daniel */}
        <div className="flex flex-col gap-3 rounded-[22px] border border-black/10 bg-white p-3.5 shadow-[0_18px_38px_rgba(0,0,0,0.08)]">
          <div className="flex items-center justify-between">
            <span className="size-6 rounded-full bg-[#abd6ff] text-center text-[11px] leading-6 font-bold text-[#00679e]">
              D
            </span>
            <span className="rounded-full bg-black/5 px-2 py-0.5 text-[10px] font-medium text-black/60">
              Blog
            </span>
          </div>
          <div className="aspect-[4/3] w-full rounded-[14px] bg-gradient-to-br from-[#abd6ff] to-[#e9fab6]" />
          <div className="flex flex-col gap-1">
            <span className="text-[14px] font-semibold tracking-tight text-neutral-900">
              Daniel
            </span>
            <span className="text-[11px] leading-snug text-neutral-500">
              Notes on design &amp; code
            </span>
          </div>
          <div className="mt-1 flex flex-col gap-1.5">
            <div className="h-6 rounded-full bg-neutral-900 text-center text-[10px] leading-6 font-medium text-white">
              Read essays
            </div>
            <div className="h-6 rounded-full bg-black/5 text-center text-[10px] leading-6 font-medium text-neutral-700">
              Newsletter
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProfilesMockup({ alt }: { alt: string }) {
  const profiles = [
    {
      name: "Theodore",
      handle: "alike.page/theodore",
      role: "Product Engineer & Indie Maker",
      badgeBg: "bg-[#e9fab6]",
      avatarBg: "bg-gradient-to-br from-[#cdf55a] to-[#4ada6e]",
      links: ["Command Palette Guide", "Swift Shader Kit"],
      offset: "-translate-y-2",
    },
    {
      name: "Melissa Becraft",
      handle: "alike.page/melissa",
      role: "Creative Director & Educator",
      badgeBg: "bg-[#ffbeff]",
      avatarBg: "bg-gradient-to-br from-[#ffbeff] to-[#d7a5ff]",
      links: ["Editorial Presets", "Portfolio 2026"],
      offset: "translate-y-2 z-10 scale-[1.03]",
    },
    {
      name: "Athena",
      handle: "alike.page/athena",
      role: "Illustrator & Digital Studio",
      badgeBg: "bg-[#abd6ff]",
      avatarBg: "bg-gradient-to-br from-[#abd6ff] to-[#32b5ec]",
      links: ["Procreate Brush Pack", "Shop Prints"],
      offset: "-translate-y-1",
    },
  ];

  return (
    <div
      role="img"
      aria-label={alt}
      className="relative flex size-full items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_70%_25%,#f5eed9_0%,#e2e9d5_52%,#cdd8c2_100%)] p-6 sm:p-8"
    >
      <div className="grid w-full max-w-[530px] grid-cols-3 items-center gap-3 sm:gap-4">
        {profiles.map((profile) => (
          <div
            key={profile.name}
            className={`flex flex-col gap-3 rounded-[22px] border border-black/10 bg-white p-3.5 shadow-[0_20px_42px_rgba(0,0,0,0.1)] ${profile.offset}`}
          >
            <div className="flex flex-col items-center gap-2 pt-1 text-center">
              <div
                className={`size-12 rounded-full border border-black/10 ${profile.avatarBg} flex items-center justify-center text-[15px] font-bold text-neutral-900`}
              >
                {profile.name[0]}
              </div>
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-medium text-neutral-800 ${profile.badgeBg}`}
              >
                {profile.handle}
              </span>
            </div>

            <div className="flex flex-col gap-0.5 text-center">
              <span className="text-[13px] font-semibold tracking-tight text-neutral-900">
                {profile.name}
              </span>
              <span className="text-[10.5px] leading-snug text-neutral-500">
                {profile.role}
              </span>
            </div>

            <div className="flex flex-col gap-1.5 pt-1">
              {profile.links.map((linkLabel, idx) => (
                <div
                  key={linkLabel}
                  className={`truncate rounded-full px-2.5 py-1.5 text-center text-[10px] font-medium ${
                    idx === 0
                      ? "bg-neutral-900 text-white"
                      : "bg-neutral-100 text-neutral-700"
                  }`}
                >
                  {linkLabel}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function FeatureVisual({ id, items, active }: FeatureVisualProps) {
  return (
    <div
      id={id}
      className="relative isolate aspect-square w-full overflow-hidden rounded-[24px] border-[0.5px] border-black/15 min-[1100px]:w-[600px] min-[1100px]:shrink-0"
    >
      {items.map((item, idx) => {
        const isActive = idx === active;
        const visibilityClass = `pointer-events-none absolute inset-0 z-[1] size-full transition-opacity duration-300 ${
          isActive ? "opacity-100 visible" : "opacity-0 invisible"
        }`;

        if (item.mockup === "templates") {
          return (
            <div
              key={item.title}
              className={visibilityClass}
              aria-hidden={!isActive || undefined}
            >
              <TemplatesMockup alt={item.alt} />
            </div>
          );
        }

        if (item.mockup === "profiles") {
          return (
            <div
              key={item.title}
              className={visibilityClass}
              aria-hidden={!isActive || undefined}
            >
              <ProfilesMockup alt={item.alt} />
            </div>
          );
        }

        return (
          <div
            key={item.title}
            className={visibilityClass}
            aria-hidden={!isActive || undefined}
          >
            <Image
              src={item.poster!}
              alt={isActive ? item.alt : ""}
              fill
              sizes="(min-width: 1100px) 600px, 100vw"
              className="object-cover"
              draggable={false}
            />
          </div>
        );
      })}
    </div>
  );
}
