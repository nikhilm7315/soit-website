import Image from "next/image";

export default function AchievementsHero() {
  return (
    <section
      className="
        bg-white pt-6 pb-4
        sm:pt-8 sm:pb-6
      "
    >
      <div
        className="
          mx-auto max-w-7xl px-4
          sm:px-6
          lg:px-8
        "
      >
        <div
          className="
            relative flex min-h-80 items-end overflow-hidden rounded-3xl
            bg-neutral-950 shadow-[0_24px_60px_-28px_rgba(15,23,42,0.45)]
            sm:min-h-115
            lg:min-h-135
          "
        >
          <Image
            src="/images/achievments-bg.jpeg"
            alt="SOIT RGPV student achievements and award ceremony"
            fill
            priority
            unoptimized
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />

          <div
            className="
              pointer-events-none absolute inset-0 bg-linear-to-t from-black/75
              via-black/25 to-transparent
            "
            aria-hidden="true"
          />

          <div
            className="
              relative z-10 w-full p-6
              sm:p-12
              lg:p-16
            "
          >
            <div className="max-w-xl">
              <h1
                className="
                  text-4xl/none font-bold tracking-tight text-white
                  sm:text-5xl/none
                  lg:text-[4rem]/none
                "
              >
                Achievements
                <span className="mt-1.5 block">@SoIT</span>
              </h1>

              <p
                className="
                  mt-4 max-w-md text-sm/relaxed text-white/85
                  sm:text-base
                "
              >
                Awards, research and certifications from people who compete and
                build at the highest levels.
              </p>

              <div className="mt-6">
                <a
                  href="#achievements-content"
                  className="
                    inline-flex items-center justify-center rounded-full
                    bg-white px-6 py-2.5 text-sm font-semibold text-neutral-900
                    shadow-sm transition-colors duration-200
                    hover:bg-neutral-100
                    focus-visible:outline-2 focus-visible:outline-offset-2
                    focus-visible:outline-white
                  "
                >
                  Explore achievements
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
