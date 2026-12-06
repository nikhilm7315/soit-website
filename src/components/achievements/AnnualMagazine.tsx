import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const magazineHighlights = [
  {
    title: "Student writing",
    description: "Articles and creative work",
  },
  {
    title: "Achievements",
    description: "Awards and recognitions",
  },
  {
    title: "Research",
    description: "Publications and labs",
  },
  {
    title: "Campus moments",
    description: "Events and photo pages",
  },
] as const;

export default function AnnualMagazine() {
  return (
    <section
      id="magazine"
      className="
        bg-white py-12
        sm:py-16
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
          <p className="
            text-xs font-semibold tracking-[0.2em] text-[#83142c] uppercase
          ">
            Annual Publication
          </p>
          <h2
            className="
              mt-2.5 text-3xl font-bold tracking-tight text-slate-900
              sm:text-4xl
              lg:text-[2.75rem]
            "
          >
            Annual Magazine
          </h2>
          <p
            className="
              mt-3 text-sm/relaxed text-slate-500
              sm:text-base
            "
          >
            Stories, research highlights, and student voices from across the
            academic year.
          </p>
        </header>

        <div
          className="
            relative overflow-hidden rounded-3xl bg-linear-to-br from-[#83142c]
            via-[#6a0e22] to-[#460715] p-8 text-white
            shadow-[0_28px_70px_-28px_rgba(70,7,21,0.65)]
            sm:p-12
            lg:p-16
          "
        >
          <div
            className="
              pointer-events-none absolute inset-0
              bg-[radial-gradient(650px_340px_at_18%_30%,rgba(255,255,255,0.10),transparent_70%)]
            "
            aria-hidden="true"
          />

          <div
            className="
              relative z-10 grid grid-cols-1 items-center gap-10
              md:grid-cols-12 md:gap-12
            "
          >
            <div
              className="
                flex justify-center perspective-distant
                md:col-span-4 md:justify-start
              "
            >
              <div
                className="
                  group relative w-52 transform-[rotateY(14deg)_rotateX(3deg)]
                  transition-transform duration-500 ease-out transform-3d
                  hover:transform-[rotateY(4deg)_rotateX(0deg)]
                  motion-reduce:transform-none motion-reduce:transition-none
                  sm:w-60
                  lg:w-64
                "
              >
                {/* Offset page stack for 3D book thickness */}
                <div
                  className="
                    absolute inset-0 translate-x-2.5 translate-y-2 rounded-2xl
                    bg-white/20 ring-1 ring-white/25
                  "
                  aria-hidden="true"
                />
                <div
                  className="
                    absolute inset-0 translate-x-1.25 translate-y-1 rounded-2xl
                    bg-white/30
                  "
                  aria-hidden="true"
                />

                <div
                  className="
                    relative aspect-3/4 w-full overflow-hidden rounded-2xl
                    border-l-4 border-l-white/30 bg-neutral-900
                    shadow-[-20px_28px_50px_-12px_rgba(0,0,0,0.75)] ring-1
                    ring-white/20
                  "
                >
                  <Image
                    src="/magazines/bodhika-cover.jpg"
                    alt="BODHIKA - SoIT Annual Magazine Cover"
                    fill
                    sizes="(max-width: 768px) 240px, 256px"
                    className="object-cover object-top"
                    priority
                  />
                  <div
                    className="
                      pointer-events-none absolute inset-y-0 left-0 w-4
                      bg-linear-to-r from-black/30 to-transparent
                    "
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-8">
              <p className="text-sm font-medium tracking-wide text-white/80">
                Annual publication
              </p>

              <h2
                className="
                  mt-2.5 text-4xl/tight font-bold tracking-tight text-white
                  sm:text-5xl/tight
                  lg:text-[3.5rem]/tight
                "
              >
                SoIT Annual Magazine
              </h2>

              <p
                className="
                  mt-4 max-w-xl text-base/relaxed text-white/85
                  sm:text-lg
                "
              >
                Student achievements, faculty research, campus events and key
                stories from the academic year.
              </p>

              <div className="mt-8">
                <Link
                  href="/magazine"
                  className="
                    inline-flex items-center justify-center gap-2 rounded-full
                    bg-white px-7 py-3 text-sm font-semibold text-[#5c0b1d]
                    shadow-sm transition-colors duration-200
                    hover:bg-neutral-100
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    focus-visible:outline-white
                  "
                >
                  View Magazine
                  {/* <ArrowUpRight className="size-4" /> */}
                </Link>
              </div>
            </div>
          </div>

          <div
            className="
              relative z-10 mt-12 grid grid-cols-2 gap-6 border-t
              border-white/15 pt-8
              lg:grid-cols-4
            "
          >
            {magazineHighlights.map((item) => (
              <div key={item.title}>
                <h3 className="
                  text-sm font-semibold text-white
                  sm:text-base
                ">
                  {item.title}
                </h3>
                <p
                  className="
                    mt-1 text-xs/relaxed text-white/75
                    sm:text-sm
                  "
                >
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
