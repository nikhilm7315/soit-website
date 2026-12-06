"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpDown, ChevronDown, Search, SlidersHorizontal } from "lucide-react";
import {
  researchPublications,
  ResearchType,
} from "@/data/student_achievements/research";
import { cn } from "@/utils/utils";

type FilterType = "All" | ResearchType;
type SortOption = "newest" | "title";

export default function ResearchPublications() {
  const [activeType, setActiveType] = useState<FilterType>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortOption>("newest");

  const counts = useMemo(() => {
    const journals = researchPublications.filter(
      (p) => p.type === "Journal",
    ).length;
    const theses = researchPublications.filter(
      (p) => p.type === "Thesis",
    ).length;
    const projects = researchPublications.filter(
      (p) => p.type === "Project",
    ).length;
    return {
      all: researchPublications.length,
      journals,
      theses,
      projects,
    };
  }, []);

  const featuredPublication = useMemo(
    () => researchPublications.find((p) => p.featured),
    [],
  );

  const filteredPublications = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const items = researchPublications.filter((pub) => {
      const matchesType = activeType === "All" || pub.type === activeType;
      if (!matchesType) return false;
      if (!query) return true;
      return (
        pub.title.toLowerCase().includes(query) ||
        pub.authors.toLowerCase().includes(query) ||
        pub.conference.toLowerCase().includes(query) ||
        pub.impact.toLowerCase().includes(query)
      );
    });

    if (sortBy === "title") {
      return [...items].sort((a, b) => a.title.localeCompare(b.title));
    }
    return [...items].sort((a, b) => Number(b.year) - Number(a.year));
  }, [activeType, searchQuery, sortBy]);

  const filterTabs: { label: string; value: FilterType; count: number }[] = [
    { label: "All", value: "All", count: counts.all },
    { label: "Journals", value: "Journal", count: counts.journals },
    { label: "Theses", value: "Thesis", count: counts.theses },
    { label: "Projects", value: "Project", count: counts.projects },
  ];

  const summaryStats = [
    { value: String(counts.all), label: "Publications" },
    { value: String(counts.theses), label: "Doctoral theses" },
    { value: String(counts.journals), label: "Journal papers" },
    { value: "₹8 L", label: "Funded project" },
  ];

  return (
    <section
      id="research"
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
        <header className="mx-auto max-w-2xl text-center">
          <h2
            className="
              text-3xl font-bold tracking-tight text-slate-900
              sm:text-4xl
              lg:text-[2.75rem]
            "
          >
            Research Publications
          </h2>
          <p
            className="
              mt-3 text-sm/relaxed text-slate-500
              sm:text-base
            "
          >
            Research by people at SOIT making an impact in the academic
            community.
          </p>
        </header>

        {/* Summary Stats */}
        <div
          className="
            mt-10 grid grid-cols-2 gap-3
            sm:gap-4
            lg:grid-cols-4
          "
        >
          {summaryStats.map((stat) => (
            <div
              key={stat.label}
              className="
                rounded-2xl border border-slate-200/80 bg-slate-50/75 px-5 py-4
                sm:px-6 sm:py-5
              "
            >
              <p
                className="
                  text-2xl font-bold tracking-tight text-slate-900
                  sm:text-3xl
                "
              >
                {stat.value}
              </p>
              <p className="mt-1 text-xs font-medium text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Featured Funded Project */}
        {featuredPublication && (
          <div
            className="
              mt-6 flex flex-col justify-between gap-6 rounded-3xl border
              border-slate-200/90 bg-slate-50/80 p-6
              sm:p-8
              lg:flex-row lg:items-center lg:p-10
            "
          >
            <div className="max-w-2xl">
              <h3
                className="
                  mt-2.5 text-xl/snug font-bold tracking-tight text-slate-900
                  sm:text-2xl/snug
                  lg:text-[1.65rem]/snug
                "
              >
                {featuredPublication.title}
              </h3>
              <p
                className="
                  mt-3 text-sm font-medium text-slate-700
                  sm:text-base
                "
              >
                {featuredPublication.authors}
              </p>
              <p className="mt-1 text-sm/relaxed text-slate-500">
                Published in: {featuredPublication.conference}
              </p>
            </div>

            <div
              className="
                shrink-0 border-t border-slate-200/80 pt-4
                lg:border-t-0 lg:pt-0 lg:text-right
              "
            >
              <p
                className="
                  text-primary text-3xl font-bold tracking-tight
                  sm:text-4xl
                "
              >
                ₹8 Lakhs
              </p>
              <p
                className="
                  mt-1 text-xs font-medium text-slate-500
                  sm:text-sm
                "
              >
                Funded research grant
              </p>
            </div>
          </div>
        )
        }

        {/* Filter, Search, and Sort Controls */}
        <div
          className="
            mt-10 flex flex-col gap-3
            md:flex-row md:items-center md:justify-between
          "
        >
          {/* Mobile dropdown */}
          <div className="
            relative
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
              value={activeType}
              onChange={(event) =>
                setActiveType(event.target.value as FilterType)
              }
              aria-label="Filter research publications by type"
              className="
                focus:border-primary/40
                w-full cursor-pointer appearance-none rounded-full border
                border-slate-200/90 bg-slate-50/80 px-9 py-2 text-xs font-medium
                text-slate-800 shadow-xs transition-colors
                focus:bg-white focus:outline-none
              "
            >
              {filterTabs.map((tab) => (
                <option key={tab.value} value={tab.value}>
                  {tab.label} ({tab.count})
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
            aria-label="Filter research publications by type"
            className="
              hidden max-w-full flex-nowrap items-center gap-1 overflow-x-auto
              rounded-full bg-slate-100/90 p-1 ring-1 ring-slate-200/70
              [scrollbar-width:none]
              sm:inline-flex
              [&::-webkit-scrollbar]:hidden
            "
          >
            {filterTabs.map((tab) => {
              const isActive = activeType === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveType(tab.value)}
                  className={cn(
                    `
                      focus-visible:outline-primary
                      shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs
                      font-medium transition-all duration-200
                      focus-visible:outline-2 focus-visible:outline-offset-2
                    `,
                    isActive
                      ? `
                        bg-white text-slate-900 shadow-xs ring-1
                        ring-slate-900/5
                      `
                      : `
                        text-slate-600
                        hover:text-slate-900
                      `,
                  )}
                >
                  {tab.label}{" "}
                  <span
                    className={cn(
                      "ml-0.5 text-[11px]",
                      isActive ? "text-slate-500" : "text-slate-400",
                    )}
                  >
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            className="
              flex flex-col gap-2.5
              sm:flex-row sm:items-center
            "
          >
            <div className="relative">
              <Search
                className="
                  pointer-events-none absolute top-1/2 left-3.5 size-3.5
                  -translate-y-1/2 text-slate-400
                "
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search title, author or journal"
                aria-label="Search research publications"
                className="
                  focus:border-primary/40
                  w-full rounded-full border border-slate-200 bg-white py-1.5
                  pr-4 pl-9 text-xs text-slate-800
                  placeholder:text-slate-400
                  focus:outline-none
                  sm:w-60
                "
              />
            </div>

            <div className="relative">
              <ArrowUpDown
                className="
                  pointer-events-none absolute top-1/2 left-3.5 size-3.5
                  -translate-y-1/2 text-slate-400
                "
                aria-hidden="true"
              />
              <select
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value as SortOption)
                }
                aria-label="Sort research publications"
                className="
                  focus:border-primary/40
                  w-full cursor-pointer appearance-none rounded-full border
                  border-slate-200 bg-white py-1.5 pr-8 pl-9 text-xs font-medium
                  text-slate-700 transition-colors
                  hover:border-slate-300
                  focus:outline-none
                  sm:w-auto
                "
              >
                <option value="newest">Sort: Newest</option>
                <option value="title">Sort: Title A–Z</option>
              </select>
              <ChevronDown
                className="
                  pointer-events-none absolute top-1/2 right-3 size-3.5
                  -translate-y-1/2 text-slate-400
                "
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Publications List */}
        <div className="
          mt-6 divide-y divide-slate-200/80 border-t border-slate-200/80
        ">
          {filteredPublications.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-slate-600">
                No publications match your search.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveType("All");
                  setSearchQuery("");
                }}
                className="
                  text-primary mt-2 cursor-pointer text-xs font-semibold
                  hover:underline
                "
              >
                Reset filters
              </button>
            </div>
          ) : (
            filteredPublications.map((pub) => (
              <article
                key={pub.id}
                className="
                  grid grid-cols-1 gap-3 py-6
                  md:grid-cols-12 md:items-start md:gap-6
                "
              >
                <div className="md:col-span-2">
                  <p
                    className="
                      text-[10px] font-semibold tracking-[0.16em] text-slate-400
                      uppercase
                    "
                  >
                    {pub.type}
                    {pub.dateLabel ? ` · ${pub.dateLabel}` : ""}
                  </p>
                  <p className="mt-1 text-lg font-bold text-slate-900">
                    {pub.year}
                  </p>
                </div>

                <div className="md:col-span-8">
                  <h3
                    className="
                      text-lg/snug font-semibold text-slate-900
                      sm:text-xl/snug
                    "
                  >
                    {pub.title}
                  </h3>
                  <p
                    className="
                      mt-1.5 text-sm font-medium text-slate-600
                      sm:text-base
                    "
                  >
                    {pub.authors}
                  </p>
                  <p className="mt-1 text-sm/relaxed text-slate-500">
                    Published in: {pub.conference}
                  </p>
                </div>

                <div
                  className="md:col-span-2 md:flex md:justify-end"
                >
                  <span
                    className={cn(
                      `
                        inline-flex rounded-full px-3 py-1 text-xs font-semibold
                        whitespace-nowrap
                      `,
                      pub.type === "Journal"
                        ? "bg-primary/8 text-primary"
                        : pub.type === "Thesis"
                          ? "bg-amber-50 text-amber-800"
                          : "bg-slate-100 text-slate-700",
                    )}
                  >
                    {pub.impact}
                  </span>
                </div>
              </article>
            ))
          )}
        </div>

        {/* Bottom CTA */}
        <div
          className="
            mt-12 rounded-3xl border border-slate-200/80 bg-slate-50/75 p-8
            text-center
            sm:p-10
          "
        >
          <h3 className="
            text-xl font-bold text-slate-900
            sm:text-2xl
          ">
            Want to contribute to research?
          </h3>
          <p className="
            mx-auto mt-2.5 max-w-xl text-sm/relaxed text-slate-600
            sm:text-base
          ">
            SoIT actively encourages student participation in research projects.
            Connect with faculty members to explore opportunities.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/contact"
              className="
                bg-primary
                hover:bg-primary-light
                rounded-full px-6 py-2.5 text-xs font-semibold text-white
                shadow-xs transition-colors
                sm:text-sm
              "
            >
              Contact Research Coordinator
            </Link>
            <Link
              href="/academics"
              className="
                border-primary/30 text-primary
                hover:border-primary hover:bg-primary/5
                rounded-full border bg-white px-6 py-2.5 text-xs font-semibold
                transition-colors
                sm:text-sm
              "
            >
              View Faculty Research Areas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
