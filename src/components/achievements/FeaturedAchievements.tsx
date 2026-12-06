"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { achievements } from "@/data/student_achievements/achievements";
import { cn } from "@/utils/utils";

/**
 * With `noUncheckedIndexedAccess`, arr[i] is always possibly undefined.
 * This helper makes indexing type-safe and removes "possibly undefined" errors.
 */
function mustGet<T>(arr: readonly T[], i: number, label = "item"): T {
  const v = arr[i];
  if (v === undefined) {
    throw new Error(`Expected ${label} at index ${i}, but it was undefined.`);
  }
  return v;
}

export default function FeaturedAchievements() {
  const len = achievements.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  if (len === 0) return null;

  const safeIndex = ((activeIndex % len) + len) % len;
  const current = mustGet(achievements, safeIndex, "achievement");

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + len) % len);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % len);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;

    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 45) return;
    if (deltaX < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  return (
    <section
      id="featured"
      className="
        bg-white py-12
        sm:py-20
      "
    >
      <div
        className="
          mx-auto max-w-7xl px-4
          sm:px-6
          lg:px-8
        "
      >
        <header
          className="
            mx-auto mb-8 max-w-2xl text-center
            sm:mb-10
          "
        >
          <p
            className="
              text-primary text-xs font-semibold tracking-[0.2em] uppercase
            "
          >
            Spotlight
          </p>
          <h2
            className="
              mt-2 text-3xl font-bold tracking-tight text-slate-900
              sm:mt-2.5 sm:text-4xl
              lg:text-[2.75rem]
            "
          >
            Featured Achievements
          </h2>
          <p
            className="
              mt-2.5 text-sm/relaxed text-slate-500
              sm:mt-3 sm:text-base
            "
          >
            A curated spotlight on standout accomplishments across innovation,
            research, and competitions.
          </p>
        </header>

        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="
            rounded-3xl border border-slate-200/80 bg-slate-50/75 p-5
            shadow-[0_20px_55px_-30px_rgba(15,23,42,0.18)]
            sm:p-10
            lg:p-14
          "
        >
          <div
            className="
              grid grid-cols-1 items-center gap-6
              sm:gap-8
              lg:grid-cols-12 lg:gap-12
            "
          >
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <p
                className="
                  text-primary text-xs font-semibold tracking-[0.16em] uppercase
                "
              >
                {current.category} &middot; {current.year}
              </p>

              <h3
                className="
                  mt-3 text-2xl/tight font-bold tracking-tight text-slate-900
                  sm:mt-4 sm:text-4xl/tight
                "
              >
                {current.title}
              </h3>

              <p className="mt-2 text-sm font-semibold text-slate-700">
                {current.student}
              </p>

              <p
                className="
                  mt-3 max-w-lg text-sm/relaxed text-slate-600
                  sm:mt-4 sm:text-base
                "
              >
                {current.description}
              </p>

              {len > 1 && (
                <div
                  className="
                    mt-6 hidden items-center gap-2.5
                    sm:flex
                  "
                >
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous featured achievement"
                    className="
                      hover:border-primary/40 hover:text-primary
                      inline-flex size-9 cursor-pointer items-center
                      justify-center rounded-full border border-slate-200
                      bg-white text-slate-600 shadow-xs transition-colors
                      active:scale-95
                    "
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next featured achievement"
                    className="
                      hover:border-primary/40 hover:text-primary
                      inline-flex size-9 cursor-pointer items-center
                      justify-center rounded-full border border-slate-200
                      bg-white text-slate-600 shadow-xs transition-colors
                      active:scale-95
                    "
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Right Photo / Visual Stage */}
            <div className="lg:col-span-6">
              <div
                className="
                  relative aspect-16/10 w-full overflow-hidden rounded-2xl
                  bg-[#e4e5ec] ring-1 ring-slate-200/80
                  sm:aspect-4/3
                "
              >
                {current.imageSrc ? (
                  <>
                    <Image
                      src={current.imageSrc}
                      alt={current.imageAlt ?? current.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover"
                    />
                    <div
                      className="
                        pointer-events-none absolute inset-x-0 bottom-0
                        bg-linear-to-t from-slate-950/75 via-slate-950/20
                        to-transparent p-4
                        sm:p-5
                      "
                    >
                      <p className="text-xs font-medium text-white/90">
                        {current.student} &middot; {current.year}
                      </p>
                    </div>
                  </>
                ) : (
                  <div
                    className="
                      flex h-full items-end p-4
                      sm:p-6
                    "
                  >
                    <p className="text-xs font-medium text-slate-500">
                      {current.student} &middot; {current.category}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Mobile Controls (Compact dots + arrows) */}
          {len > 1 && (
            <div
              className="
                mt-5 flex items-center justify-between
                sm:hidden
              "
            >
              <div className="flex items-center gap-1.5">
                {achievements.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={item.title}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`View ${item.title}`}
                      className={cn(
                        "h-1.5 cursor-pointer rounded-full transition-all",
                        isActive ? "bg-primary w-6" : "w-1.5 bg-slate-300",
                      )}
                    />
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous featured achievement"
                  className="
                    inline-flex size-8 cursor-pointer items-center
                    justify-center rounded-full border border-slate-200 bg-white
                    text-slate-700 shadow-xs
                    active:scale-95
                  "
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next featured achievement"
                  className="
                    inline-flex size-8 cursor-pointer items-center
                    justify-center rounded-full border border-slate-200 bg-white
                    text-slate-700 shadow-xs
                    active:scale-95
                  "
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          )}

          {/* Desktop Bottom Tab Selector */}
          <div
            role="tablist"
            aria-label="Featured achievements selector"
            className="
              mt-10 hidden grid-cols-3 gap-6
              sm:grid
            "
          >
            {achievements.map((item, idx) => {
              const isActive = idx === safeIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(idx)}
                  className="
                    group
                    focus-visible:outline-primary
                    cursor-pointer text-left
                    focus-visible:rounded-lg focus-visible:outline-2
                    focus-visible:outline-offset-4
                  "
                >
                  <div
                    className={cn(
                      "h-0.5 w-full rounded-full transition-colors duration-300",
                      isActive
                        ? "bg-primary"
                        : `
                          bg-slate-200
                          group-hover:bg-slate-300
                        `,
                    )}
                  />
                  <p
                    className={cn(
                      "mt-3 truncate text-sm transition-colors duration-200",
                      isActive
                        ? "font-semibold text-slate-900"
                        : `
                          font-medium text-slate-400
                          group-hover:text-slate-700
                        `,
                    )}
                  >
                    {item.title}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
