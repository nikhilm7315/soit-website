"use client";

import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
  SlidersHorizontal,
  Star,
  Trophy,
  X,
} from "lucide-react";
import {
  Competition,
  competitionFilters,
  competitions,
  CompetitionType,
} from "@/data/student_achievements/competitions";
import { cn } from "@/utils/utils";

type FilterOption = "All" | CompetitionType;

type AchievementCardProps = {
  position: number;
  data: Competition;
  handleMove: (steps: number) => void;
  onZoom: (item: Competition) => void;
  cardWidth: number;
  cardHeight: number;
};

const AchievementCard: React.FC<AchievementCardProps> = ({
  position,
  data,
  handleMove,
  onZoom,
  cardWidth,
  cardHeight,
}) => {
  const isCenter = position === 0;
  const isFar = Math.abs(position) >= 2;

  const handleCardClick = () => {
    if (!isCenter) {
      handleMove(position);
      return;
    }
    onZoom(data);
  };

  return (
    <div
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      aria-label={
        isCenter
          ? `${data.title} — ${data.position}. Click to zoom in.`
          : `Select ${data.title}`
      }
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleCardClick();
        }
      }}
      className={cn(
        `
          group
          focus-visible:outline-primary
          absolute top-1/2 left-1/2 cursor-pointer transition-all duration-500
          ease-in-out perspective-[1100px]
          focus-visible:rounded-3xl focus-visible:outline-2
          focus-visible:outline-offset-4
          motion-reduce:transition-none
        `,
        isCenter ? "z-20" : isFar ? "z-0 opacity-55" : "z-10 opacity-90",
      )}
      style={{
        width: cardWidth,
        height: cardHeight,
        transform: `
          translate(-50%, -50%)
          translateX(${(cardWidth * 0.92) * position}px)
          translateY(${isCenter ? -10 : Math.abs(position) * 14}px)
          rotate(${isCenter ? 0 : position * 1.5}deg)
          scale(${isCenter ? 1 : Math.max(0.84, 1 - Math.abs(position) * 0.08)})
        `,
      }}
    >
      <div
        className={cn(
          `
            relative size-full transition-transform duration-500 ease-out
            transform-3d
            motion-reduce:transition-none
          `,
          isCenter && "group-hover:transform-[rotateY(180deg)]",
        )}
      >
        {/* Front Face */}
        <div
          className={cn(
            `
              absolute inset-0 flex flex-col justify-between rounded-3xl border
              bg-white p-6 backface-hidden
              sm:p-7
            `,
            isCenter
              ? `
                border-slate-200/90
                shadow-[0_24px_60px_-22px_rgba(15,23,42,0.22)]
              `
              : `
                border-slate-200/75
                shadow-[0_12px_32px_-20px_rgba(15,23,42,0.16)]
              `,
          )}
        >
          <div>
            <div
              className={cn(
                `
                  inline-flex size-11 items-center justify-center rounded-xl
                  text-white transition-colors
                `,
                isCenter ? "bg-primary shadow-sm" : "bg-primary/70",
              )}
            >
              {data.type === "International" ? (
                <Trophy className="size-5" />
              ) : (
                <Star className="size-5" />
              )}
            </div>

            <p
              className="
                mt-5 text-[11px] font-semibold tracking-[0.16em] text-slate-400
                uppercase
              "
            >
              {data.year} &middot; {data.type}
            </p>

            <h3
              className={cn(
                "mt-2 text-xl/tight font-bold",
                isCenter ? "text-slate-900" : "text-slate-700",
              )}
            >
              {data.title}
            </h3>

            <p
              className={cn(
                "mt-1.5 text-sm font-semibold",
                isCenter ? "text-primary" : "text-primary/75",
              )}
            >
              {data.position}
            </p>

            <p
              className={cn(
                `
                  mt-3 text-xs/relaxed italic
                  sm:text-sm/relaxed
                `,
                isCenter ? "text-slate-600" : "text-slate-400",
              )}
            >
              &ldquo;{data.detail}&rdquo;
            </p>
          </div>

          <div className="flex items-center justify-between pt-4">
            <div className="flex items-center gap-2.5">
              <div className="flex -space-x-1.5" aria-hidden="true">
                <span
                  className="
                    size-5 rounded-full border-2 border-white bg-slate-300
                  "
                />
                <span
                  className="
                    size-5 rounded-full border-2 border-white bg-slate-200
                  "
                />
                <span
                  className="
                    size-5 rounded-full border-2 border-white bg-slate-300/80
                  "
                />
              </div>
              {data.teamLabel && (
                <span className="text-xs font-medium text-slate-400">
                  {data.teamLabel}
                </span>
              )}
            </div>

            {/* <span
              className={cn(
                "size-6 shrink-0 rounded-full transition-opacity",
                isCenter ? "bg-amber-500/90 opacity-100" : "bg-amber-400/60",
              )}
              aria-hidden="true"
            /> */}
          </div>
        </div>

        {/* Back Face (Photo shown on hover / tap) */}
        <div
          className="
            absolute inset-0 transform-[rotateY(180deg)] overflow-hidden
            rounded-3xl border border-slate-200/90 bg-[#e4e5ec] shadow-xl
            backface-hidden
          "
        >
          {data.imageSrc ? (
            <>
              <Image
                src={data.imageSrc}
                alt={data.imageAlt ?? `${data.title} — ${data.position}`}
                fill
                sizes="(max-width: 640px) 280px, 320px"
                className="object-cover"
              />
              <div
                className="
                  absolute inset-x-0 bottom-0 bg-linear-to-t from-slate-950/90
                  via-slate-900/55 to-transparent p-5 text-white
                "
              >
                <p
                  className="
                    text-[10px] font-semibold tracking-[0.16em] text-amber-300
                    uppercase
                  "
                >
                  {data.year} &middot; {data.type}
                </p>
                <h4 className="mt-1 text-base font-bold">{data.title}</h4>
                <p className="text-xs text-slate-200">{data.position}</p>
              </div>
            </>
          ) : (
            <div
              className="
                flex h-full flex-col items-center justify-center p-6 text-center
              "
            >
              <div
                className="
                  inline-flex size-12 items-center justify-center rounded-2xl
                  bg-white/80 text-slate-500 shadow-sm
                "
              >
                <ImageIcon className="size-5" />
              </div>
              <p className="mt-4 text-sm font-semibold text-slate-800">
                {data.title}
              </p>
              <p className="mt-1 text-xs text-slate-500">{data.position}</p>
              <p className="mt-3 text-[11px] text-slate-400">
                {data.teamLabel ?? `${data.year} · ${data.type}`}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function StarsOfSOIT() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [cardDimensions, setCardDimensions] = useState({
    width: 310,
    height: 390,
  });
  const [list, setList] = useState<Competition[]>([...competitions]);
  const [zoomedItem, setZoomedItem] = useState<Competition | null>(null);

  useEffect(() => {
    if (!zoomedItem) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setZoomedItem(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [zoomedItem]);

  useEffect(() => {
    const updateSize = () => {
      const { matches } = window.matchMedia("(min-width: 640px)");
      setCardDimensions(
        matches ? { width: 310, height: 390 } : { width: 270, height: 350 },
      );
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const handleFilterChange = (filter: FilterOption) => {
    setActiveFilter(filter);
    const filtered =
      filter === "All"
        ? [...competitions]
        : competitions.filter((item) => item.type === filter);
    setList(filtered);
  };

  const handleMove = (steps: number) => {
    if (list.length <= 1) return;
    const newList = [...list];
    if (steps > 0) {
      for (let i = steps; i > 0; i--) {
        const item = newList.shift();
        if (!item) return;
        newList.push({ ...item, tempId: Math.random() });
      }
    } else {
      for (let i = steps; i < 0; i++) {
        const item = newList.pop();
        if (!item) return;
        newList.unshift({ ...item, tempId: Math.random() });
      }
    }
    setList(newList);
  };

  return (
    <section
      id="competitions"
      className="
        relative w-full overflow-hidden bg-white py-16
        sm:py-24
      "
    >
      <div
        className="
          relative z-20 mx-auto max-w-2xl px-4 text-center
          sm:px-6
        "
      >
        <h2
          className="
            text-3xl font-bold tracking-tight text-slate-900
            sm:text-4xl
            lg:text-[2.75rem]
          "
        >
          The Stars of SoIT
        </h2>
        <p
          className="
            mt-3 text-sm/relaxed text-slate-500
            sm:text-base
          "
        >
          Our brightest students, winning at the highest levels.
        </p>

        <div className="mt-7 flex justify-center">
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
              value={activeFilter}
              onChange={(event) =>
                handleFilterChange(event.target.value as FilterOption)
              }
              aria-label="Filter competitions by level"
              className="
                focus:border-primary/40
                w-full cursor-pointer appearance-none rounded-full border
                border-slate-200/90 bg-slate-50/80 px-9 py-2 text-xs font-medium
                text-slate-800 shadow-xs transition-colors
                focus:bg-white focus:outline-none
              "
            >
              {competitionFilters.map((filter) => (
                <option key={filter} value={filter}>
                  {filter === "All" ? "All levels" : filter}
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
            aria-label="Filter competitions by level"
            className="
              hidden flex-wrap items-center justify-center gap-1 rounded-full
              bg-slate-100/90 p-1 ring-1 ring-slate-200/70
              sm:inline-flex
            "
          >
            {competitionFilters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(filter)}
                  className={cn(
                    `
                      focus-visible:outline-primary
                      cursor-pointer rounded-full px-4 py-1.5 text-xs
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
                  {filter}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div
        className="
          relative mt-10 h-112 w-full
          sm:h-124
        "
      >
        <div
          className="
            pointer-events-none absolute inset-y-0 left-0 z-25 hidden w-24
            bg-linear-to-r from-white to-transparent
            sm:block
          "
        />
        <div
          className="
            pointer-events-none absolute inset-y-0 right-0 z-25 hidden w-24
            bg-linear-to-l from-white to-transparent
            sm:block
          "
        />

        {list.map((item, index) => {
          const position =
            list.length % 2
              ? index - (list.length - 1) / 2
              : index - list.length / 2;
          return (
            <AchievementCard
              key={item.tempId}
              data={item}
              handleMove={handleMove}
              onZoom={setZoomedItem}
              position={position}
              cardWidth={cardDimensions.width}
              cardHeight={cardDimensions.height}
            />
          );
        })}

        {list.length > 1 && (
          <div
            className="
              absolute bottom-0 left-1/2 z-30 flex -translate-x-1/2 gap-3
            "
          >
            <button
              type="button"
              onClick={() => handleMove(-1)}
              className="
                flex size-10 cursor-pointer items-center justify-center
                rounded-full border border-slate-200 bg-white text-slate-600
                shadow-sm transition-all
                hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900
                active:scale-90
              "
              aria-label="Previous competition"
            >
              <ChevronLeft className="size-4" />
            </button>
            <button
              type="button"
              onClick={() => handleMove(1)}
              className="
                flex size-10 cursor-pointer items-center justify-center
                rounded-full border border-slate-200 bg-white text-slate-600
                shadow-sm transition-all
                hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900
                active:scale-90
              "
              aria-label="Next competition"
            >
              <ChevronRight className="size-4" />
            </button>
          </div>
        )}
      </div>

      {zoomedItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="competition-zoom-title"
            onClick={() => setZoomedItem(null)}
            className="
              fixed inset-0 z-100 flex items-center justify-center
              bg-slate-950/75 p-4 backdrop-blur-sm
            "
          >
            <div
              onClick={(event) => event.stopPropagation()}
              className="
                relative max-h-[88dvh] w-[calc(100vw-2rem)] max-w-4xl
                overflow-y-auto rounded-3xl bg-white shadow-2xl
                sm:w-fit
                md:overflow-hidden
              "
            >
              <button
                type="button"
                onClick={() => setZoomedItem(null)}
                aria-label="Close competition preview"
                className="
                  focus-visible:outline-primary
                  absolute top-4 right-4 z-30 inline-flex size-9 cursor-pointer
                  items-center justify-center rounded-full bg-white/95
                  text-slate-700 shadow-md ring-1 ring-slate-200
                  transition-colors
                  hover:bg-white hover:text-slate-950
                  focus-visible:outline-2
                "
              >
                <X className="size-4" />
              </button>

              <div
                className="
                  flex flex-col
                  md:max-h-[88dvh] md:flex-row
                "
              >
                <div
                  className={cn(
                    `
                      relative flex items-center justify-center overflow-hidden
                      md:min-w-72
                    `,
                    zoomedItem.imageSrc ? "bg-slate-950" : "bg-[#e4e5ec]",
                  )}
                >
                  {zoomedItem.imageSrc ? (
                    <>
                      <Image
                        src={zoomedItem.imageSrc}
                        alt=""
                        fill
                        aria-hidden="true"
                        sizes="(max-width: 768px) 92vw, 60vw"
                        className="scale-110 object-cover opacity-45 blur-2xl"
                      />
                      <Image
                        src={zoomedItem.imageSrc}
                        alt={
                          zoomedItem.imageAlt ??
                          `${zoomedItem.title} — ${zoomedItem.position}`
                        }
                        width={1200}
                        height={900}
                        sizes="(max-width: 768px) 92vw, 60vw"
                        className="
                          relative z-10 size-auto max-h-[52dvh] max-w-full
                          object-contain
                          md:max-h-[82dvh]
                        "
                      />
                    </>
                  ) : (
                    <div
                      className="
                        flex min-h-52 w-full flex-col items-center
                        justify-center p-8 text-center
                        md:min-h-80 md:min-w-88
                      "
                    >
                      <div
                        className="
                          inline-flex size-12 items-center justify-center
                          rounded-2xl bg-white/85 text-slate-500 shadow-sm
                        "
                      >
                        <ImageIcon className="size-5" />
                      </div>
                      <p className="mt-3 text-xs font-medium text-slate-500">
                        {zoomedItem.teamLabel ?? zoomedItem.title}
                      </p>
                    </div>
                  )}
                </div>

                <div
                  className="
                    flex w-full shrink-0 flex-col justify-center p-6
                    md:w-80
                    lg:w-96
                  "
                >
                  <p
                    className="
                      text-primary text-xs font-semibold tracking-[0.16em]
                      uppercase
                    "
                  >
                    {zoomedItem.year} &middot; {zoomedItem.type}
                  </p>
                  <h3
                    id="competition-zoom-title"
                    className="mt-2 text-2xl font-bold text-slate-900"
                  >
                    {zoomedItem.title}
                  </h3>
                  <p className="text-primary mt-1 text-sm font-semibold">
                    {zoomedItem.position}
                  </p>
                  {zoomedItem.teamLabel && (
                    <p className="mt-1 text-xs font-medium text-slate-500">
                      {zoomedItem.teamLabel}
                    </p>
                  )}
                  <p className="mt-4 text-sm/relaxed text-slate-600">
                    {zoomedItem.detail}
                  </p>
                </div>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </section>
  );
}
