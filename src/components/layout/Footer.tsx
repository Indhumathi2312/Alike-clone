"use client";

import Image from "next/image";
import Link from "next/link";
import { EXTERNAL_URLS, FOOTER_GROUPS } from "@/data/navigation";
import { OPEN_COOKIE_SETTINGS_EVENT } from "@/components/layout/CookieBanner";

export function Footer() {
  const linkClass =
    "text-primary-foreground opacity-90 hover:opacity-70 focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-primary-foreground/40 focus-visible:outline-none";
  const headingClass = "caption text-sm text-primary-foreground/50";

  return (
    <footer className="p-2 min-[1100px]:p-6" aria-label="Site">
      <div className="flex flex-col items-center gap-10 rounded-[48px] min-[1100px]:rounded-[64px] bg-[#000] px-6 pt-8 min-[900px]:gap-14 min-[900px]:px-10 min-[900px]:pt-10">
        <Image
          src="/images/wordmark.png"
          alt=""
          width={3200}
          height={1423}
          sizes="(min-width: 1152px) 1152px, 100vw"
          className="block h-auto w-full max-w-[1152px]"
          draggable={false}
        />

        <div className="flex w-full max-w-[1152px] flex-col gap-6">
          <nav aria-label="Footer">
            <div className="flex flex-col flex-wrap items-start gap-8 min-[500px]:flex-row min-[900px]:gap-12">
              <Link
                href="/"
                aria-label="Alike"
                className="inline-flex shrink-0 rounded-sm focus-visible:ring-2 focus-visible:ring-primary-foreground/40 focus-visible:outline-none"
              >
                <Image
                  src="/images/symbol.svg"
                  alt=""
                  width={32}
                  height={32}
                  unoptimized
                  className="size-8"
                  draggable={false}
                />
              </Link>

              {FOOTER_GROUPS.map((group) => (
                <div key={group.title} className="flex flex-col gap-4">
                  <p className={headingClass}>{group.title}</p>
                  <ul className="m-0 flex list-none flex-col gap-4">
                    {group.links.map((item) => (
                      <li key={item.label}>
                        <Link href={item.href} className={linkClass}>
                          {item.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {group.showCookieSettings ? (
                    <button
                      type="button"
                      onClick={() =>
                        window.dispatchEvent(
                          new CustomEvent(OPEN_COOKIE_SETTINGS_EVENT)
                        )
                      }
                      className={`${linkClass} border-0 bg-transparent p-0 text-left`}
                    >
                      Cookie settings
                    </button>
                  ) : null}
                </div>
              ))}
            </div>
          </nav>

          <Image
            src="/images/divider.svg"
            alt=""
            width={1152}
            height={1}
            unoptimized
            className="block h-px w-full"
            draggable={false}
          />

          <div className="flex flex-col-reverse items-start gap-4 pt-2 pb-8 min-[900px]:flex-row min-[900px]:items-center min-[900px]:justify-between min-[900px]:pt-6 min-[900px]:pb-10">
            <div className="flex flex-col items-center gap-x-6 gap-y-2">
              <p className="caption text-sm text-primary-foreground/50 flex items-center font-light gap-2">
                © 2026 alike, Off Diary LTD{" "}
                <Image
                  src="/images/heart.png"
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 shrink-0 object-cover"
                  draggable={false}
                />
              </p>
            </div>

            <div className="flex items-center gap-4">
              <a
                href={EXTERNAL_URLS.footerEmail}
                className="caption text-sm text-primary-foreground/50 font-light hover:underline"
              >
                help@alike.page
              </a>
              <a
                href={EXTERNAL_URLS.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Alike on X"
                className="inline-flex focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-primary-foreground/40 focus-visible:outline-none"
              >
                <Image
                  src="/images/x.svg"
                  alt=""
                  width={24}
                  height={24}
                  unoptimized
                  className="size-6"
                  draggable={false}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
