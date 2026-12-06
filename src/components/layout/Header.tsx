"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  EXTERNAL_URLS,
  HEADER_NAV_LINKS,
  MOBILE_MENU_LINKS,
} from "@/data/navigation";
import { ExampleNamePlaceholder } from "@/components/ui/ExampleNamePlaceholder";
import { MenuIcon } from "@/components/ui/Icons";

export function Header() {
  const pathname = usePathname();
  const [slug, setSlug] = useState("");
  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [claimFocused, setClaimFocused] = useState(false);
  const [collapsedWidth, setCollapsedWidth] = useState(0);
  const [menuOpenState, setMenuOpenState] = useState<{
    open: boolean;
    pathname: string;
  }>({ open: false, pathname: "" });

  const menuOpen = menuOpenState.open && menuOpenState.pathname === pathname;
  const closeMenu = () => setMenuOpenState({ open: false, pathname });
  const toggleMenu = () =>
    setMenuOpenState((prev) => ({
      open: !(prev.open && prev.pathname === pathname),
      pathname,
    }));

  const formRef = useRef<HTMLFormElement>(null);
  const submitButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const isHome = pathname === "/";
  const isClaimOpen = !isHome || scrolledPastHero || claimFocused;

  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setSlug("");
        setClaimFocused(false);
      }
    };
    window.addEventListener("pageshow", handlePageShow);
    return () => window.removeEventListener("pageshow", handlePageShow);
  }, []);

  useEffect(() => {
    const button = submitButtonRef.current;
    if (!button || isClaimOpen) return;

    const measure = () => {
      const arrow = button.querySelector(".claim-arrow");
      let arrowWidth = 0;
      if (arrow) {
        const style = getComputedStyle(arrow);
        arrowWidth =
          arrow.getBoundingClientRect().width +
          Number.parseFloat(style.marginLeft) +
          Number.parseFloat(style.marginRight);
      }
      setCollapsedWidth(Math.ceil(button.getBoundingClientRect().width - arrowWidth));
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(button);
    return () => observer.disconnect();
  }, [isClaimOpen]);

  useEffect(() => {
    if (!isHome) {
      return;
    }

    let cancelled = false;
    let cleanupScroll: (() => void) | null = null;
    let pastHero = false;

    const attach = (attempt: number) => {
      if (cancelled) return;
      const target = document.querySelector("[data-nav-claim]");
      if (!target) {
        if (attempt < 12) {
          requestAnimationFrame(() => attach(attempt + 1));
        }
        return;
      }

      const update = () => {
        const bottom = target.getBoundingClientRect().bottom;
        if (bottom <= 96) {
          pastHero = true;
        } else if (bottom > 180) {
          pastHero = false;
        }
        setScrolledPastHero(pastHero);
      };

      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      cleanupScroll = () => {
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    };

    attach(0);

    return () => {
      cancelled = true;
      cleanupScroll?.();
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Node)) return;
      if (
        menuRef.current?.contains(target) ||
        menuButtonRef.current?.contains(target)
      ) {
        return;
      }
      setMenuOpenState({ open: false, pathname });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpenState({ open: false, pathname });
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen, pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const main = document.querySelector("main");
    const menuBtn = menuButtonRef.current;
    if (main) main.inert = true;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = requestAnimationFrame(() => {
      const firstLink = menuRef.current?.querySelector("a");
      if (firstLink instanceof HTMLElement) {
        firstLink.focus();
      }
    });

    return () => {
      cancelAnimationFrame(focusTimer);
      if (main) main.inert = false;
      document.body.style.overflow = previousOverflow;
      menuBtn?.focus();
    };
  }, [menuOpen]);

  const navLinkClass =
    "block p-size-8 font-medium text-sidebar-foreground no-underline";
  const mobileLinkClass =
    "flex w-full items-center py-3 text-[22px] font-medium text-sidebar-foreground no-underline";

  return (
    <header className="top-nav pointer-events-none fixed inset-x-0 top-0 z-50 px-4 min-[1000px]:px-10 pt-4 min-[1000px]:pt-8">
      <div
        className={`menu-backdrop fixed inset-0 bg-black/10 min-[1000px]:hidden ${
          menuOpen ? "is-open" : ""
        }`}
        aria-hidden="true"
      />

      <nav
        className="pointer-events-auto relative z-10 flex items-center justify-between gap-4"
        aria-label="Primary"
      >
        <div className="hidden max-w-full flex-wrap items-center gap-size-24 rounded-full bg-background/90 backdrop-blur-sm py-2 pr-4 pl-8 shadow-[0_8px_20px_rgba(0,0,0,0.08)] min-[1000px]:flex">
          <Link
            href="/"
            aria-label="Alike"
            className="relative block h-[34px] w-[76px] shrink-0 mb-1"
          >
            <span className="absolute inset-[5.57%_2.23%]">
              <Image
                src="/images/alike-wordmark.svg"
                alt=""
                width={76}
                height={34}
                unoptimized
                className="absolute inset-0 block size-full max-w-none"
                draggable={false}
              />
            </span>
          </Link>

          <ul className="m-0 flex min-w-0 max-w-full list-none flex-wrap items-center gap-size-8">
            {HEADER_NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={navLinkClass}
                  aria-current={pathname === link.href ? "page" : undefined}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="hidden w-auto min-w-0 items-center gap-1 rounded-full bg-background/90 backdrop-blur-sm p-1 shadow-[0_8px_20px_rgba(0,0,0,0.08)] min-[1000px]:flex">
          <form
            ref={formRef}
            className={`claim-form flex h-size-48 min-w-0 shrink items-center overflow-hidden rounded-32 ${
              isClaimOpen ? "is-open" : ""
            }`}
            action={EXTERNAL_URLS.claim}
            method="get"
            style={{
              width: isClaimOpen
                ? "420px"
                : collapsedWidth > 0
                  ? `${collapsedWidth}px`
                  : "max-content",
            }}
          >
            <div
              className="claim-field"
              aria-hidden={isClaimOpen ? undefined : true}
            >
              <label className="flex h-full min-w-0 items-center overflow-hidden">
                <span className="shrink-0 whitespace-nowrap text-foreground">
                  alike.page/
                </span>
                <span className="relative min-w-0 flex-1">
                  <ExampleNamePlaceholder
                    hidden={slug.length > 0}
                    paused={!isClaimOpen || claimFocused}
                    className="text-[#525252]"
                  />
                  <input
                    value={slug}
                    onChange={(e) => setSlug(e.target.value)}
                    onFocus={() => setClaimFocused(true)}
                    onBlur={() => setClaimFocused(false)}
                    name={slug.trim() ? "slug" : undefined}
                    aria-label="alike.page/ page address"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    tabIndex={isClaimOpen ? undefined : -1}
                    className="relative z-10 min-w-0 w-full rounded-sm bg-transparent text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                  />
                </span>
              </label>
            </div>

            <button
              ref={submitButtonRef}
              type="submit"
              className={`inline-flex h-full shrink-0 items-center justify-center rounded-full bg-primary font-medium whitespace-nowrap text-accent-foreground transition-[padding] duration-[50ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                isClaimOpen ? "px-3" : "px-5"
              }`}
            >
              Get started
              <span className="claim-arrow">
                <span className="overflow-hidden">
                  <Image
                    src="/images/get-started-arrow.svg"
                    alt=""
                    width={16}
                    height={16}
                    unoptimized
                    className="size-4 max-w-none shrink-0"
                    draggable={false}
                  />
                </span>
              </span>
            </button>
          </form>

          <a
            href={EXTERNAL_URLS.login}
            className="inline-flex h-size-48 shrink-0 items-center justify-center rounded-32 bg-input px-6 font-medium whitespace-nowrap text-foreground no-underline [font-feature-settings:'ss11'_1,'calt'_0,'liga'_0]"
          >
            Login
          </a>
        </div>

        <div className="relative w-full min-[1000px]:hidden">
          <div className="flex items-center justify-between rounded-full bg-sidebar py-1 pr-1 pl-6 min-[1000px]:pl-2 shadow-[0_8px_20px_rgba(0,0,0,0.04)]">
            <Link
              href="/"
              aria-label="Alike"
              className="relative block h-[34px] w-[76px] shrink-0 mb-1"
            >
              <span className="absolute inset-[5.57%_2.23%]">
                <Image
                  src="/images/alike-wordmark.svg"
                  alt=""
                  width={76}
                  height={34}
                  unoptimized
                  className="absolute inset-0 block size-full max-w-none"
                  draggable={false}
                />
              </span>
            </Link>

            <div className="flex h-size-48 items-center gap-size-8">
              <a
                href={EXTERNAL_URLS.claim}
                className="inline-flex h-full items-center justify-center rounded-full bg-primary px-4 font-normal whitespace-nowrap text-accent-foreground no-underline [font-feature-settings:'ss11'_1,'calt'_0,'liga'_0]"
              >
                Get started
              </a>
              <button
                ref={menuButtonRef}
                type="button"
                className="inline-flex h-size-48 shrink-0 items-center justify-center rounded-24 bg-muted px-3 text-foreground"
                aria-expanded={menuOpen}
                aria-controls="site-menu"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={toggleMenu}
              >
                <MenuIcon />
              </button>
            </div>
          </div>

          <div
            ref={menuRef}
            id="site-menu"
            inert={!menuOpen}
            className={`site-menu absolute inset-x-0 top-full z-10 mt-2 flex flex-col gap-size-16 rounded-24 bg-sidebar p-size-16 shadow-[0_8px_40px_rgba(0,0,0,0.04)] ${
              menuOpen ? "is-open" : ""
            }`}
          >
            <div className="flex w-full flex-col gap-2">
              <p className="caption font-medium text-[#525252]">Main</p>
              {MOBILE_MENU_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={mobileLinkClass}
                  aria-current={pathname === link.href ? "page" : undefined}
                  onClick={closeMenu}
                >
                  {link.label}
                </Link>
              ))}
            </div>

            <div className="h-px w-full bg-border" />

            <a
              href={EXTERNAL_URLS.login}
              className="inline-flex h-size-48 w-full items-center justify-center px-6 no-underline rounded-24 bg-muted text-foreground"
              onClick={closeMenu}
            >
              Login
            </a>
            <a
              href={EXTERNAL_URLS.claim}
              className="inline-flex h-size-48 w-full items-center justify-center px-6 no-underline rounded-full bg-primary text-accent-foreground"
              onClick={closeMenu}
            >
              Get started
            </a>
          </div>
        </div>
      </nav>
    </header>
  );
}
