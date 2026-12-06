"use client";

import { useState } from "react";
import { categories } from "@/data/student_achievements/categories";
import { cn } from "@/utils/utils";

function formatIndex(index: number) {
  return String(index + 1).padStart(2, "0");
}

export default function AchievementCategories() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalLabel = formatIndex(categories.length - 1);

  return (
    <section
      id="categories"
      className="
        relative overflow-hidden bg-slate-50 py-16
        sm:py-20
      "
    >
      <div
        className="
          pointer-events-none absolute inset-0
          bg-[radial-gradient(900px_420px_at_20%_0%,rgba(10,0,128,0.05),transparent_60%),radial-gradient(900px_420px_at_80%_100%,rgba(255,179,0,0.06),transparent_60%)]
        "
      />

      <div
        className="
          relative mx-auto max-w-7xl px-4
          sm:px-6
          lg:px-8
        "
      >
        <header className="mx-auto max-w-2xl text-center">
          <p
            className="
              text-primary text-xs font-semibold tracking-[0.2em] uppercase
            "
          >
            Pillars of Excellence
          </p>
          <h2
            className="
              mt-2.5 text-3xl font-bold tracking-tight text-slate-900
              sm:text-4xl
            "
          >
            Achievement Categories
          </h2>
          <p
            className="
              mt-3 text-sm/relaxed text-slate-600
              sm:text-base
            "
          >
            Excellence across academics, innovation, research, and student
            development.
          </p>
        </header>

        <div
          className="
            mt-10 flex flex-col gap-3
            lg:h-96 lg:flex-row lg:items-stretch lg:gap-3.5
          "
        >
          {categories.map((category, idx) => {
            const isActive = activeIndex === idx;
            const Icon = category.icon;
            const indexLabel = formatIndex(idx);

            return (
              <button
                key={category.title}
                type="button"
                aria-expanded={isActive}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  `
                    group
                    focus-visible:outline-primary
                    relative flex cursor-pointer flex-col justify-between
                    overflow-hidden rounded-2xl border text-left transition-all
                    duration-500 ease-out
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    motion-reduce:transition-none
                  `,
                  isActive
                    ? `
                      border-slate-200/90 bg-white p-6
                      shadow-[0_18px_45px_-24px_rgba(15,23,42,0.28)]
                      sm:p-8
                      lg:flex-[3.4]
                    `
                    : `
                      border-slate-200/75 bg-white/70 px-5 py-4
                      hover:border-slate-300 hover:bg-white
                      lg:flex-[0.65] lg:items-center lg:px-3 lg:py-6
                    `,
                )}
              >
                {isActive && (
                  <div
                    className={cn(
                      "absolute inset-x-0 top-0 h-1 bg-linear-to-r",
                      category.gradient,
                    )}
                    aria-hidden="true"
                  />
                )}

                {isActive ? (
                  <>
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span
                          className="
                            font-geist-mono text-primary text-xs font-semibold
                            tracking-wider
                          "
                        >
                          {indexLabel}
                        </span>
                        <span
                          className="
                            inline-flex items-center gap-1.5 rounded-full border
                            border-slate-200/80 bg-slate-50 px-3 py-1
                            text-[10px] font-semibold tracking-[0.14em]
                            text-slate-600 uppercase
                          "
                        >
                          <Icon className="text-primary size-3.5" />
                          Highlights
                        </span>
                      </div>

                      <div className="mt-5 flex items-center gap-3">
                        <span
                          className={cn(
                            `
                              inline-flex size-10 shrink-0 items-center
                              justify-center rounded-xl ring-1 ring-slate-200/70
                            `,
                            category.tint,
                          )}
                          aria-hidden="true"
                        >
                          <Icon className="size-5 text-slate-800" />
                        </span>
                        <h3
                          className="
                            text-2xl font-bold tracking-tight text-slate-900
                            sm:text-[1.65rem]
                          "
                        >
                          {category.title}
                        </h3>
                      </div>

                      <ul className="mt-5 space-y-2.5">
                        {category.achievements.map((achievement) => (
                          <li
                            key={achievement}
                            className="
                              flex items-start gap-2.5 text-sm/relaxed
                              text-slate-700
                            "
                          >
                            <span
                              className={cn(
                                "mt-2 size-1.5 shrink-0 rounded-full",
                                category.dot,
                              )}
                              aria-hidden="true"
                            />
                            <span>{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className="
                        font-geist-mono mt-6 border-t border-slate-100 pt-4
                        text-[11px] tracking-[0.18em] text-slate-400 uppercase
                      "
                    >
                      Category {indexLabel} of {totalLabel}
                    </div>
                  </>
                ) : (
                  <div
                    className="
                      flex w-full items-center justify-between gap-4
                      lg:h-full lg:flex-col
                    "
                  >
                    <span
                      className="
                        font-geist-mono
                        group-hover:text-primary
                        text-xs font-medium text-slate-400 transition-colors
                      "
                    >
                      {indexLabel}
                    </span>

                    <span
                      className="
                        text-xs font-semibold tracking-[0.18em] text-slate-600
                        uppercase transition-colors
                        group-hover:text-slate-900
                        lg:rotate-180 lg:whitespace-nowrap
                        lg:[writing-mode:vertical-rl]
                      "
                    >
                      {category.title}
                    </span>

                    <span
                      className={cn(
                        `
                          size-1.5 shrink-0 rounded-full opacity-60
                          transition-opacity
                          group-hover:opacity-100
                        `,
                        category.dot,
                      )}
                      aria-hidden="true"
                    />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
