import { Car, ExternalLink, MapPin, Plane, TrainFront } from "lucide-react";
import {
  GOOGLE_MAPS_NALKHEDA_URL,
  type ContactPageContent,
} from "@/lib/contact-data";
import { LotusEmblem } from "@/components/ui/VedicIcons";

interface TravelRoutesSectionProps {
  routes: ContactPageContent["routes"];
  mapLabel: string;
}

/**
 * Editorial travel guide explaining how to reach Maa Baglamukhi Temple, Nalkheda
 * by road, train, and air with approximate verified distances.
 */
export function TravelRoutesSection({
  routes,
  mapLabel,
}: TravelRoutesSectionProps) {
  const modes = [
    {
      id: "road",
      icon: Car,
      title: routes.byRoadTitle,
      desc: routes.byRoadDesc,
    },
    {
      id: "train",
      icon: TrainFront,
      title: routes.byTrainTitle,
      desc: routes.byTrainDesc,
    },
    {
      id: "air",
      icon: Plane,
      title: routes.byAirTitle,
      desc: routes.byAirDesc,
    },
  ] as const;

  return (
    <section
      id="routes"
      aria-labelledby="routes-heading"
      className="scroll-mt-20 border-t border-line bg-surface-alt/45 py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-12">
        {/* Left-Aligned Editorial Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-[760px] text-left">
            <div className="flex items-center gap-2.5">
              <LotusEmblem className="h-5 w-7 shrink-0 text-gold-bronze" />
              <span className="text-[13px] font-bold tracking-wide text-gold-ink sm:text-[14px]">
                {routes.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-16 bg-gold-bronze/55 sm:w-28"
              />
            </div>

            <h2
              id="routes-heading"
              className="mt-2 font-heading text-[26px] font-bold leading-snug tracking-tight text-brand sm:text-[34px] lg:text-[38px]"
            >
              {routes.heading}
            </h2>

            <p className="mt-2 text-[15px] leading-[1.7] text-muted sm:text-[16px]">
              {routes.subtitle}
            </p>
          </div>

          <a
            href={GOOGLE_MAPS_NALKHEDA_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-brand/45 bg-surface px-5 py-2.5 text-[14px] font-semibold text-brand transition-colors hover:border-brand hover:bg-surface-alt"
          >
            <MapPin aria-hidden="true" className="h-4 w-4 text-gold-ink" />
            <span>{mapLabel}</span>
            <ExternalLink aria-hidden="true" className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* 3 Mode Cards: Road, Train, Air */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {modes.map((mode) => {
            const Icon = mode.icon;
            return (
              <article
                key={mode.id}
                className="flex h-full flex-col rounded-2xl border border-line bg-surface p-6 shadow-soft"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand text-gold-light">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-heading text-[20px] font-bold text-brand">
                  {mode.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.72] text-ink/85">
                  {mode.desc}
                </p>
              </article>
            );
          })}
        </div>

        {/* Distance Tables Side-by-Side */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Major Cities Road Distance Table */}
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft lg:col-span-7">
            <div className="border-b border-gold-bronze/35 bg-brand-deep px-5 py-3.5 text-on-dark">
              <h3 className="font-heading text-[18px] font-bold text-gold-light">
                {routes.tableHeading}
              </h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[14px]">
                <thead className="border-b border-line bg-surface-alt/55 text-[12.5px] font-bold text-brand-deep uppercase">
                  <tr>
                    <th className="px-5 py-3">{routes.colPlace}</th>
                    <th className="px-4 py-3 whitespace-nowrap">
                      {routes.colDistance}
                    </th>
                    <th className="px-5 py-3">{routes.colNote}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {routes.distances.map((row) => (
                    <tr key={row.place} className="hover:bg-surface-alt/30">
                      <td className="px-5 py-3 font-semibold text-ink">
                        {row.place}
                      </td>
                      <td className="px-4 py-3 font-ui font-bold tabular-nums text-brand whitespace-nowrap">
                        {row.distance}
                      </td>
                      <td className="px-5 py-3 text-muted">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Nearest Railway Stations & Airport */}
          <div className="overflow-hidden rounded-2xl border border-line bg-surface shadow-soft lg:col-span-5">
            <div className="border-b border-gold-bronze/35 bg-brand px-5 py-3.5 text-on-dark">
              <h3 className="font-heading text-[18px] font-bold text-gold-light">
                {routes.stationsHeading}
              </h3>
            </div>
            <ul className="divide-y divide-line">
              {routes.stations.map((st) => (
                <li
                  key={st.place}
                  className="flex items-start justify-between gap-3 px-5 py-3.5"
                >
                  <div>
                    <p className="font-semibold text-[14.5px] text-ink">
                      {st.place}
                    </p>
                    <p className="mt-0.5 text-[13px] text-muted">{st.note}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-gold-bronze/45 bg-surface-alt/70 px-3 py-1 font-ui text-[12.5px] font-bold tabular-nums text-brand">
                    {st.distance}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="mt-4 text-[12.5px] font-medium text-gold-ink">
          {routes.airportNote}
        </p>
      </div>
    </section>
  );
}
