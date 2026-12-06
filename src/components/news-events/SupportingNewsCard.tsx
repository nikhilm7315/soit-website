import React from "react";
import Image from "next/image";
import { Calendar } from "lucide-react";
import type { SupportingNewsCardProps } from "./types";

export default function SupportingNewsCard({ item }: SupportingNewsCardProps) {
  return (
    <article
      className="
        group flex h-full flex-col overflow-hidden rounded-2xl border
        border-slate-200/90 bg-white p-4 shadow-xs transition-all duration-300
        hover:border-slate-300 hover:shadow-md
        sm:flex-row sm:items-center sm:gap-5 sm:p-5
      "
    >
      {/* Thumbnail Container */}
      <div
        className="
          relative aspect-16/10 w-full shrink-0 overflow-hidden rounded-xl
          bg-slate-100
          sm:aspect-4/3 sm:h-32 sm:w-40
          md:h-36 md:w-44
        "
      >
        <Image
          src={item.image}
          alt={item.title}
          fill
          sizes="(max-width: 640px) 100vw, 180px"
          className="
            object-cover transition-transform duration-500 ease-out
            group-hover:scale-104
          "
          unoptimized
        />
      </div>

      {/* Text Details */}
      <div className="
        mt-3.5 flex flex-1 flex-col justify-center
        sm:mt-0
      ">
        <div className="
          mb-1.5 flex items-center gap-1.5 text-[11px] font-semibold
          tracking-wider text-slate-500 uppercase
        ">
          <Calendar className="size-3 text-red-600" />
          <time>{item.date}</time>
        </div>

        <h3 className="
          group-hover:text-primary
          mb-2 line-clamp-2 text-base font-bold tracking-tight text-gray-900
          transition-colors
        ">
          {item.title}
        </h3>

        <p className="
          line-clamp-2 text-xs/relaxed text-gray-600
          sm:text-[13px]
        ">
          {item.excerpt}
        </p>
      </div>
    </article>
  );
}
