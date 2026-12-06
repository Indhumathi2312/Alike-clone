import Image from "next/image";
import { GROW_CARDS } from "@/data/landing";

export function GrowFeatureSection() {
  return (
    <section
      className="flex flex-col items-center px-0 min-[1100px]:px-6 py-0 min-[1100px]:py-3 max-w-[1440px] mx-auto"
      aria-labelledby="grow-feature-heading"
    >
      <div className="flex w-full flex-col items-center justify-center min-[1100px]:rounded-[64px] bg-gradient-to-b from-[#f4f4f4] to-background px-8 min-[1100px]:px-10 py-[80px] min-[1100px]:py-[100px]">
        <div className="flex w-full max-w-[1152px] flex-col items-center gap-14">
          <div className="flex w-full max-w-[800px] flex-col items-center gap-8">
            <div className="flex items-center justify-center gap-1">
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
              <p className="caption rounded-full bg-brand-sky px-3 py-1 text-foreground">
                Grow
              </p>
            </div>

            <div className="flex w-full flex-col gap-4 text-center">
              <h2 id="grow-feature-heading" className="w-full text-primary">
                See what sells—not just what gets clicks.
              </h2>
              <p className="w-full text-secondary-foreground opacity-70">
                alike brings your site performance, product performance and
                sales together so you can understand what your audience is
                actually doing.
              </p>
            </div>
          </div>

          <ul className="grid w-full grid-cols-1 gap-8 min-[900px]:gap-5 min-[1100px]:grid-cols-3">
            {GROW_CARDS.map((card, idx) => (
              <li key={card.title} className="flex min-w-0 flex-col gap-6">
                <Image
                  src={card.src}
                  alt=""
                  width={720}
                  height={720}
                  sizes="(min-width: 1100px) 370px, 100vw"
                  loading={idx === 0 ? "eager" : "lazy"}
                  className="aspect-square w-full rounded-24 border-[0.5px] border-black/15 object-cover"
                  draggable={false}
                />
                <div className="flex w-full flex-col gap-2">
                  <h5 className="text-foreground">{card.title}</h5>
                  <p className="text-secondary-foreground opacity-70">
                    {card.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
