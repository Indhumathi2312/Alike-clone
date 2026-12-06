"use client";

import { Fragment, useState } from "react";
import { FAQ_ITEMS } from "@/data/landing";
import { EXTERNAL_URLS } from "@/data/navigation";
import { FaqArrowIcon } from "@/components/ui/Icons";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number>(-1);
  const headingId = "faq-feature-heading";

  const toggle = (index: number) => {
    setOpenIndex((prev) => (prev === index ? -1 : index));
  };

  return (
    <section
      className="flex justify-center px-8 min-[1100px]:px-16 py-[80px] min-[1100px]:py-[100px]"
      aria-labelledby={headingId}
    >
      <div className="flex w-full max-w-[1152px] flex-col items-start gap-14 min-[1100px]:flex-row min-[1100px]:gap-8">
        <div className="flex w-full max-w-[600px] flex-1 flex-col gap-3.5">
          <h2 id={headingId} className="text-foreground">
            Frequently
            <br />
            Asked
            <br />
            Questions
          </h2>
          <p className="caption text-muted-foreground">
            More questions?
            <br />
            Contact{" "}
            <a href={EXTERNAL_URLS.supportEmail} className="hover:underline">
              help@alike.page
            </a>
          </p>
        </div>

        <ul className="flex w-full min-w-0 flex-1 flex-col gap-6">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${headingId}-panel-${idx}`;

            return (
              <Fragment key={item.question}>
                <li className="flex flex-col">
                  <h2 className="text-[1.2rem] min-[1100px]:text-[1.3125rem] font-medium text-foreground">
                    <button
                      type="button"
                      className="flex w-full items-center gap-4 text-left focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(idx)}
                    >
                      <span
                        className={`inline-flex shrink-0 items-center justify-center rounded-full border px-2 py-1.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                          isOpen
                            ? "border-brand-orange text-brand-orange"
                            : "border-border text-foreground"
                        }`}
                      >
                        <FaqArrowIcon isOpen={isOpen} />
                      </span>
                      {item.question}
                    </button>
                  </h2>

                  <div
                    id={panelId}
                    className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                      isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    }`}
                    aria-hidden={!isOpen}
                  >
                    <div className="min-h-0 overflow-hidden">
                      <p className="pt-4 pl-[50px] whitespace-pre-line text-foreground opacity-70">
                        {item.body}
                      </p>
                    </div>
                  </div>
                </li>

                {idx < FAQ_ITEMS.length - 1 ? (
                  <li aria-hidden="true" className="h-px w-full bg-border" />
                ) : null}
              </Fragment>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
