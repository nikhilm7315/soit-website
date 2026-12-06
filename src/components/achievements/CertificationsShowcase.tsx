"use client";

import { useRef, useState } from "react";
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Users,
} from "lucide-react";
import { certifications } from "@/data/student_achievements/certifications";
import { cn } from "@/utils/utils";

const supportPillars = [
  {
    title: "Study Materials",
    description:
      "Curated guides, labs, and practice assessments aligned with certification objectives.",
    icon: BookOpen,
  },
  {
    title: "Faculty Mentorship",
    description:
      "Regular guidance and checkpoints from experienced mentors to keep progress on track.",
    icon: Users,
  },
  {
    title: "Study Groups",
    description:
      "Collaborative sessions to reinforce concepts, solve questions, and share exam strategies.",
    icon: GraduationCap,
  },
] as const;

const fixedSlotPositions = [
  "md:[grid-area:stack] md:z-10 md:-translate-x-5 md:-translate-y-20",
  "md:[grid-area:stack] md:z-20 md:-translate-x-2 md:-translate-y-12",
  "md:[grid-area:stack] md:z-30 md:translate-x-1 md:-translate-y-4",
  "md:[grid-area:stack] md:z-40 md:translate-x-4 md:translate-y-4",
  "md:[grid-area:stack] md:z-45 md:translate-x-7 md:translate-y-12",
  "md:[grid-area:stack] md:z-48 md:translate-x-10 md:translate-y-20",
] as const;

export default function CertificationsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const displayIndex = hoveredIndex ?? activeIndex;

  const scrollStrip = (direction: "prev" | "next") => {
    if (!stripRef.current) return;
    const width = stripRef.current.clientWidth || 260;
    stripRef.current.scrollBy({
      left: direction === "next" ? width : -width,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="certifications"
      className="
        bg-slate-50 py-16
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
        <header className="mx-auto mb-10 max-w-2xl text-center">
          <p
            className="
              text-primary text-xs font-semibold tracking-[0.2em] uppercase
            "
          >
            Credentials
          </p>
          <h2
            className="
              mt-2.5 text-3xl font-bold tracking-tight text-slate-900
              sm:text-4xl
              lg:text-[2.75rem]
            "
          >
            Industry Certifications
          </h2>
          <p
            className="
              mt-3 text-sm/relaxed text-slate-500
              sm:text-base
            "
          >
            Students equipped with globally recognized, job-aligned credentials
            across major platforms.
          </p>
        </header>

        {/* Light Perspective Stack */}
        <div
          className="
            relative overflow-hidden rounded-3xl border border-slate-200/80
            bg-white p-5 shadow-[0_20px_55px_-30px_rgba(15,23,42,0.14)]
            sm:p-12
            lg:p-16
          "
        >
          <div
            className="
              pointer-events-none absolute inset-0
              bg-[radial-gradient(600px_320px_at_85%_15%,rgba(10,0,128,0.04),transparent_65%)]
            "
            aria-hidden="true"
          />

          <div
            className="
              relative z-10 grid grid-cols-1 items-center gap-10
              lg:grid-cols-12 lg:gap-10
            "
          >
            {/* Left Copy & Desktop Interactive Platform Selector */}
            <div className="lg:col-span-5">
              <h3
                className="
                  text-3xl/tight font-bold tracking-tight text-slate-900
                  sm:text-4xl/tight
                  lg:text-[2.75rem]/tight
                "
              >
                Global Credentials.
                <span className="block">Career-Ready Skills.</span>
              </h3>

              <p
                className="
                  mt-4 max-w-md text-sm/relaxed text-slate-600
                  sm:text-base
                "
              >
                Students equipped with globally recognized, job-aligned
                credentials.
              </p>

              <ul
                className="
                  mt-8 hidden divide-y divide-slate-200/80 border-t
                  border-slate-200/80
                  lg:block
                "
                role="tablist"
                aria-label="Certification platforms"
              >
                {certifications.map((cert, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <li key={cert.provider}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          `
                            flex w-full cursor-pointer items-center
                            justify-between py-3 text-left text-sm
                            transition-colors
                          `,
                          isActive
                            ? "text-primary font-semibold"
                            : `
                              text-slate-500
                              hover:text-slate-900
                            `,
                        )}
                      >
                        <span>{cert.provider}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Tilted Perspective Cascade Stack (Fixed Positions) */}
            <div
              className="
                md:py-24 md:pr-8
                lg:col-span-7
              "
            >
              <div
                ref={stripRef}
                onMouseLeave={() => setHoveredIndex(null)}
                className="
                  flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2
                  [scrollbar-width:none]
                  md:grid md:place-items-center md:gap-0 md:overflow-visible
                  md:pb-0 md:[grid-template-areas:'stack']
                  [&::-webkit-scrollbar]:hidden
                "
              >
                {certifications.map((cert, idx) => {
                  const isActive = idx === displayIndex;
                  const dotColor = cert.accent
                    .split(" ")
                    .find((c) => c.startsWith("bg-"));

                  return (
                    <div
                      key={cert.provider}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      className={cn(
                        `
                          w-full shrink-0 snap-center
                          md:w-full md:max-w-md md:shrink
                        `,
                        fixedSlotPositions[idx] ?? "md:[grid-area:stack]",
                        isActive && "md:z-50",
                      )}
                    >
                      <article
                        onClick={() => setActiveIndex(idx)}
                        className={cn(
                          `
                            cursor-pointer rounded-2xl border border-slate-200
                            bg-white p-5 text-slate-900 shadow-sm
                            sm:p-6
                            md:-skew-y-6 md:transition-all md:duration-500
                            motion-reduce:md:transition-none
                          `,
                          isActive
                            ? `
                              md:border-primary/25 md:-translate-y-5 md:bg-white
                              md:opacity-100
                              md:shadow-[0_24px_60px_-22px_rgba(15,23,42,0.28)]
                            `
                            : `
                              md:border-slate-200/90 md:bg-slate-100/95
                              md:text-slate-700 md:opacity-80
                            `,
                        )}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5">
                            <span
                              className={cn(
                                "size-2.5 shrink-0 rounded-full",
                                dotColor ?? "bg-primary",
                              )}
                              aria-hidden="true"
                            />
                            <h4 className="text-base font-bold text-slate-900">
                              {cert.provider}
                            </h4>
                          </div>

                          <span className="text-xs font-medium text-slate-500">
                            {cert.certifications.length} pathways
                          </span>
                        </div>

                        <p
                          className="
                            mt-5 border-b border-slate-200/70 pb-2 text-[10px]
                            font-semibold tracking-[0.16em] text-slate-400
                            uppercase
                          "
                        >
                          Popular Certifications
                        </p>

                        <ul className="divide-y divide-slate-200/60">
                          {cert.certifications.map((name) => (
                            <li
                              key={name}
                              className={cn(
                                "py-2.5 text-sm font-medium text-slate-800",
                                !isActive && "md:text-slate-600",
                              )}
                            >
                              {name}
                            </li>
                          ))}
                        </ul>
                      </article>
                    </div>
                  );
                })}
              </div>

              {/* Mobile arrow controls */}
              <div
                className="
                  mt-4 flex items-center justify-center gap-3
                  md:hidden
                "
              >
                <button
                  type="button"
                  onClick={() => scrollStrip("prev")}
                  aria-label="Previous certification platform"
                  className="
                    hover:border-primary/40 hover:text-primary
                    inline-flex size-9 cursor-pointer items-center
                    justify-center rounded-full border border-slate-200 bg-white
                    text-slate-600 shadow-xs transition-colors
                    active:scale-95
                  "
                >
                  <ChevronLeft className="size-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollStrip("next")}
                  aria-label="Next certification platform"
                  className="
                    hover:border-primary/40 hover:text-primary
                    inline-flex size-9 cursor-pointer items-center
                    justify-center rounded-full border border-slate-200 bg-white
                    text-slate-600 shadow-xs transition-colors
                    active:scale-95
                  "
                >
                  <ChevronRight className="size-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Preparation Support */}
        <div
          className="
            mt-10 rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs
            sm:p-10
          "
        >
          <div className="mx-auto max-w-2xl text-center">
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              Preparation Support
            </h3>
            <p
              className="
                mt-2.5 text-sm/relaxed text-slate-600
                sm:text-base
              "
            >
              Structured resources and guidance designed to help students
              prepare effectively and certify with confidence.
            </p>
          </div>

          <div
            className="
              mt-8 grid grid-cols-1 gap-5
              md:grid-cols-3
            "
          >
            {supportPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="
                    rounded-2xl border border-slate-200/80 bg-slate-50/70 p-6
                    transition-colors
                    hover:border-slate-300/80 hover:bg-slate-50
                  "
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="
                        bg-primary inline-flex size-10 items-center
                        justify-center rounded-xl text-white
                      "
                    >
                      <Icon className="size-5" />
                    </span>
                    <h4 className="font-semibold text-slate-900">
                      {pillar.title}
                    </h4>
                  </div>
                  <p className="mt-3 text-sm/relaxed text-slate-600">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
