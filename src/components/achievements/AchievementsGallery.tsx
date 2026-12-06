"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  X,
} from "lucide-react";
import {
  AchievementGalleryItem,
  achievementGalleryItems,
  galleryCategories,
  GalleryCategory,
} from "@/data/student_achievements/gallery";
import { cn } from "@/utils/utils";

type FilterOption = "All" | GalleryCategory;

export default function AchievementsGallery() {
  const [activeCategory, setActiveCategory] = useState<FilterOption>("All");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") return achievementGalleryItems;
    return achievementGalleryItems.filter(
      (item) => item.category === activeCategory,
    );
  }, [activeCategory]);

  const selectedIndex = useMemo(() => {
    if (!selectedId) return -1;
    return filteredItems.findIndex((item) => item.id === selectedId);
  }, [filteredItems, selectedId]);

  const selectedItem: AchievementGalleryItem | null =
    selectedIndex >= 0 ? (filteredItems[selectedIndex] ?? null) : null;

  useEffect(() => {
    if (stripRef.current) {
      stripRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [activeCategory]);

  useEffect(() => {
    if (!selectedItem) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedId(null);
      } else if (event.key === "ArrowRight" && filteredItems.length > 1) {
        const nextIdx = (selectedIndex + 1) % filteredItems.length;
        const nextItem = filteredItems[nextIdx];
        if (nextItem) setSelectedId(nextItem.id);
      } else if (event.key === "ArrowLeft" && filteredItems.length > 1) {
        const prevIdx =
          (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
        const prevItem = filteredItems[prevIdx];
        if (prevItem) setSelectedId(prevItem.id);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedItem, selectedIndex, filteredItems]);

  function handlePrev() {
    if (filteredItems.length <= 1) return;
    const prevIdx =
      (selectedIndex - 1 + filteredItems.length) % filteredItems.length;
    const prevItem = filteredItems[prevIdx];
    if (prevItem) setSelectedId(prevItem.id);
  }

  function handleNext() {
    if (filteredItems.length <= 1) return;
    const nextIdx = (selectedIndex + 1) % filteredItems.length;
    const nextItem = filteredItems[nextIdx];
    if (nextItem) setSelectedId(nextItem.id);
  }

  function scrollStrip(direction: "prev" | "next") {
    if (!stripRef.current) return;
    const distance = direction === "next" ? 260 : -260;
    stripRef.current.scrollBy({ left: distance, behavior: "smooth" });
  }

  const lightboxModal =
    selectedItem && typeof document !== "undefined"
      ? createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.imageAlt}
          onClick={() => setSelectedId(null)}
          className="
            fixed inset-0 z-100 flex items-center justify-center bg-slate-950/75
            p-4 backdrop-blur-sm
          "
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="
              relative flex max-h-[90dvh] max-w-[92vw] flex-col items-center
            "
          >
            <button
              type="button"
              onClick={() => setSelectedId(null)}
              aria-label="Close gallery preview"
              className="
                absolute top-2 right-2 z-20 inline-flex size-10 cursor-pointer
                items-center justify-center text-white/90
                drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] transition-colors
                hover:text-white
                focus-visible:outline-2 focus-visible:outline-white
                sm:top-3 sm:right-3
              "
            >
              <X className="size-6" />
            </button>

            {filteredItems.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous image"
                  className="
                    absolute top-1/2 left-1 z-20 inline-flex size-10
                    -translate-y-1/2 cursor-pointer items-center justify-center
                    text-white/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]
                    transition-colors
                    hover:text-white
                    focus-visible:outline-2 focus-visible:outline-white
                    sm:left-2 sm:size-12
                  "
                >
                  <ChevronLeft className="size-7" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next image"
                  className="
                    absolute top-1/2 right-1 z-20 inline-flex size-10
                    -translate-y-1/2 cursor-pointer items-center justify-center
                    text-white/90 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]
                    transition-colors
                    hover:text-white
                    focus-visible:outline-2 focus-visible:outline-white
                    sm:right-2 sm:size-12
                  "
                >
                  <ChevronRight className="size-7" />
                </button>
              </>
            )}

            {selectedItem.imageSrc ? (
              <Image
                src={selectedItem.imageSrc}
                alt={selectedItem.imageAlt}
                width={1400}
                height={1000}
                sizes="92vw"
                className="
                  size-auto max-h-[82dvh] max-w-[92vw] rounded-2xl
                  object-contain shadow-2xl
                "
              />
            ) : (
              <div
                className="
                  flex min-h-64 w-80 items-center justify-center rounded-2xl
                  bg-[#e4e5ec] p-8 text-center shadow-2xl
                  sm:min-h-88 sm:w-md
                "
              >
                <p className="text-xs font-medium text-slate-500">
                  {selectedItem.studentOrTeam} &middot; {selectedItem.tag}
                </p>
              </div>
            )}

            {filteredItems.length > 1 && (
              <p className="mt-3 text-xs font-medium text-white/80">
                {selectedIndex + 1} / {filteredItems.length}
              </p>
            )}
          </div>
        </div>,
        document.body,
      )
      : null;

  return (
    <section
      id="gallery"
      className="
        bg-white py-16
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
        <header className="mx-auto max-w-xl text-center">
          {/* <p className="text-primary text-xs font-semibold tracking-wide">
            New
          </p> */}
          <h2
            className="
              mt-2 text-3xl font-bold tracking-tight text-slate-900
              sm:text-4xl
              lg:text-[2.75rem]
            "
          >
            Achievements Gallery
          </h2>
          <p
            className="
              mt-3 text-sm/relaxed text-slate-500
              sm:text-base
            "
          >
            Moments, medals and milestones, captured by the people who earned
            them.
          </p>
        </header>

        <div className="mt-8 flex justify-center">
          {/* Mobile dropdown */}
          <div className="
            relative w-full max-w-60
            sm:hidden
          ">
            <SlidersHorizontal
              className="
                pointer-events-none absolute top-1/2 left-3.5 size-3.5
                -translate-y-1/2 text-slate-400
              "
              aria-hidden="true"
            />
            <select
              value={activeCategory}
              onChange={(event) =>
                setActiveCategory(event.target.value as FilterOption)
              }
              aria-label="Filter student gallery by category"
              className="
                focus:border-primary/40
                w-full cursor-pointer appearance-none rounded-full border
                border-slate-200/90 bg-slate-50/80 px-9 py-2 text-xs font-medium
                text-slate-800 shadow-xs transition-colors
                focus:bg-white focus:outline-none
              "
            >
              {galleryCategories.map((category) => (
                <option key={category} value={category}>
                  {category === "All" ? "All categories" : category}
                </option>
              ))}
            </select>
            <ChevronDown
              className="
                pointer-events-none absolute top-1/2 right-3.5 size-4
                -translate-y-1/2 text-slate-400
              "
              aria-hidden="true"
            />
          </div>

          {/* Desktop segmented pills */}
          <div
            role="tablist"
            aria-label="Filter student gallery by category"
            className="
              hidden max-w-full flex-nowrap items-center gap-1 overflow-x-auto
              rounded-full bg-slate-100/90 p-1 ring-1 ring-slate-200/70
              [scrollbar-width:none]
              sm:inline-flex
              [&::-webkit-scrollbar]:hidden
            "
          >
            {galleryCategories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={cn(
                    `
                      focus-visible:outline-primary
                      shrink-0 cursor-pointer rounded-full px-4 py-1.5 text-xs
                      font-medium transition-all duration-200
                      focus-visible:outline-2 focus-visible:outline-offset-2
                      motion-reduce:transition-none
                      sm:text-sm
                    `,
                    isActive
                      ? `
                        bg-white text-slate-900 shadow-sm ring-1
                        ring-slate-900/5
                      `
                      : `
                        text-slate-600
                        hover:text-slate-900
                      `,
                  )}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div
          ref={stripRef}
          className="
            -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4
            pb-2 [scrollbar-width:none]
            sm:mx-0 sm:block sm:columns-2 sm:gap-5 sm:overflow-visible sm:px-0
            sm:pb-0
            lg:columns-3
            [&::-webkit-scrollbar]:hidden
          "
        >
          {filteredItems.map((item) => {
            const hasImage = Boolean(item.imageSrc);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedId(item.id)}
                aria-label={`View ${item.title} by ${item.studentOrTeam}`}
                className={cn(
                  `
                    group
                    focus-visible:outline-primary
                    relative aspect-4/3 w-[78vw] max-w-72 shrink-0
                    cursor-pointer snap-center overflow-hidden rounded-2xl
                    bg-[#e4e5ec] text-left transition-transform duration-300
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    motion-reduce:transition-none
                    sm:mb-5 sm:block sm:w-full sm:max-w-none
                    sm:break-inside-avoid
                  `,
                  item.aspect === "tall"
                    ? "sm:aspect-square"
                    : "sm:aspect-16/10",
                )}
              >
                {item.imageSrc && (
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 78vw, (max-width: 1024px) 50vw, 33vw"
                    className="
                      object-cover transition-transform duration-500 ease-out
                      group-hover:scale-105
                      motion-reduce:transition-none
                      motion-reduce:group-hover:scale-100
                    "
                  />
                )}

                {hasImage && (
                  <div
                    className="
                      pointer-events-none absolute inset-x-0 bottom-0 h-24
                      bg-linear-to-t from-slate-950/75 via-slate-950/25
                      to-transparent transition-opacity duration-300
                      group-hover:opacity-0
                      group-focus-visible:opacity-0
                      motion-reduce:transition-none
                    "
                  />
                )}

                <div
                  className={cn(
                    `
                      pointer-events-none absolute inset-x-0 bottom-0 p-4
                      transition-opacity duration-300
                      group-hover:opacity-0
                      group-focus-visible:opacity-0
                      motion-reduce:transition-none
                    `,
                    hasImage ? "text-white" : "text-slate-600",
                  )}
                >
                  <p className="truncate text-xs font-medium">
                    {item.studentOrTeam} &middot; {item.tag}
                  </p>
                </div>

                <div
                  className="
                    pointer-events-none absolute inset-0 flex flex-col
                    justify-end bg-linear-to-t from-slate-950/92
                    via-slate-900/65 to-slate-900/20 p-5 opacity-0
                    transition-opacity duration-300
                    group-hover:opacity-100
                    group-focus-visible:opacity-100
                    motion-reduce:transition-none
                  "
                >
                  <p className="text-xs font-semibold text-white">
                    {item.title}, {item.date}
                  </p>
                  <p className="
                    mt-1 line-clamp-2 text-xs/relaxed text-slate-200
                  ">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {filteredItems.length > 1 && (
          <div
            className="
              mt-5 flex items-center justify-center gap-3
              sm:hidden
            "
          >
            <button
              type="button"
              onClick={() => scrollStrip("prev")}
              aria-label="Scroll gallery left"
              className="
                hover:border-primary/40 hover:text-primary
                inline-flex size-9 cursor-pointer items-center justify-center
                rounded-full border border-slate-200 bg-white text-slate-600
                shadow-xs transition-colors
                active:scale-95
              "
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip("next")}
              aria-label="Scroll gallery right"
              className="
                hover:border-primary/40 hover:text-primary
                inline-flex size-9 cursor-pointer items-center justify-center
                rounded-full border border-slate-200 bg-white text-slate-600
                shadow-xs transition-colors
                active:scale-95
              "
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      {lightboxModal}
    </section >
  );
}
