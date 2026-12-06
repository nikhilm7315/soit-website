import { stats } from "@/data/student_achievements/stats";
import { cn } from "@/utils/utils";

export default function AchievementStats() {
  return (
    <section
      id="stats"
      className="
        bg-white py-14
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
        <header className="mx-auto max-w-2xl text-center">
          <h2
            className="
              text-3xl font-bold tracking-tight text-slate-900
              sm:text-4xl
              lg:text-[2.75rem]
            "
          >
            Excellence by Numbers
          </h2>
          <p
            className="
              mt-3 text-sm/relaxed text-slate-500
              sm:text-base
            "
          >
            A testament to our students&apos; dedication and talent.
          </p>
        </header>

        <div
          className="
            mt-10 overflow-hidden rounded-3xl border border-slate-200/80
            bg-white shadow-[0_22px_55px_-24px_rgba(15,23,42,0.2)] ring-1
            ring-slate-900/3
          "
        >
          <div
            className="
              grid grid-cols-2
              lg:grid-cols-4
            "
          >
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className={cn(
                  `
                    px-4 py-7 text-center
                    sm:px-6 sm:py-9
                  `,
                  index % 2 === 1 && "border-l border-slate-200/80",
                  index >= 2 && `
                    border-t border-slate-200/80
                    lg:border-t-0
                  `,
                  index > 0 && "lg:border-l lg:border-slate-200/80",
                )}
              >
                <p
                  className="
                    text-primary text-4xl font-bold tracking-tight
                    sm:text-5xl
                  "
                >
                  {stat.number}
                </p>
                <p className="mt-2.5 text-sm font-semibold text-slate-900">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
