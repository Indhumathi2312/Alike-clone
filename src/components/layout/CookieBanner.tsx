"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { CookieIcon } from "@/components/ui/Icons";

const CONSENT_STORAGE_KEY = "alike.cookie-consent";
export const OPEN_COOKIE_SETTINGS_EVENT = "alike:open-cookie-settings";

type ConsentState = "accepted" | "declined";

function readConsent(): ConsentState | null {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "accepted" || value === "declined") return value;
  } catch {
    // Ignore storage access errors
  }
  return null;
}

function writeConsent(value: ConsentState) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage access errors
  }
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const openBanner = useCallback(() => {
    const active = document.activeElement;
    previousFocusRef.current = active instanceof HTMLElement ? active : null;
    setVisible(true);
  }, []);

  const closeBanner = useCallback((choice: ConsentState) => {
    writeConsent(choice);
    setVisible(false);
    const previous = previousFocusRef.current;
    previousFocusRef.current = null;
    requestAnimationFrame(() => previous?.focus());
  }, []);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      if (readConsent() === null) {
        openBanner();
      }
    });

    const handleOpenEvent = () => openBanner();
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenEvent);
    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, handleOpenEvent);
    };
  }, [openBanner]);

  useEffect(() => {
    if (visible) {
      dialogRef.current?.focus();
    }
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-end p-3 sm:p-4">
      <div
        ref={dialogRef}
        className="pointer-events-auto w-full max-w-md rounded-xl border border-border bg-card text-card-foreground shadow-lg"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="cookie-banner-title"
        aria-describedby="cookie-banner-description"
      >
        <div className="flex items-center justify-between gap-4 px-4 pt-4 pb-2">
          <p
            id="cookie-banner-title"
            className="text-lg leading-none font-semibold"
          >
            We use cookies
          </p>
          <CookieIcon />
        </div>

        <div className="flex flex-col gap-2 px-4">
          <p
            id="cookie-banner-description"
            className="text-sm leading-5 text-muted-foreground"
          >
            We use cookies to run alike, remember your preferences, and
            understand how the site is used. Read our{" "}
            <Link
              href="/cookies"
              className="font-medium text-primary underline underline-offset-4 hover:no-underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
            >
              Cookie Policy
            </Link>
            .
          </p>
          <p className="text-xs leading-4 text-muted-foreground">
            By clicking <span className="font-medium text-foreground">Accept</span>,
            you agree to our use of cookies.
          </p>
        </div>

        <div className="flex gap-2 px-4 pt-2 pb-4">
          <button
            type="button"
            onClick={() => closeBanner("declined")}
            className="inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-secondary px-4 text-sm font-medium text-secondary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => closeBanner("accepted")}
            className="inline-flex h-9 flex-1 items-center justify-center rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
