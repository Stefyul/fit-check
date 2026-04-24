'use client';

import Link from 'next/link';
import { useStore } from '@/lib/store';
import { Wordmark } from '@/components/Wordmark';
import { findCatalogCity } from '@/lib/catalog';
import { defaultTripName, formatDateRange } from '@/lib/tripBuilder';

export default function HomePage() {
  const { profile, trips } = useStore();
  const profileReady = !!profile.completedAt;
  const hasTrips = trips.length > 0;

  return (
    <main className="flex min-h-screen flex-col bg-cream text-ink">
      <header className="flex items-center justify-between px-6 py-5 md:px-10">
        <Wordmark size="sm" />
        <div className="mono-label-sm text-ink/55">ISSUE N&deg;01</div>
      </header>

      <section className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center md:px-10">
        <div className="mono-label-sm mb-5 text-maroon">A PRE-TRIP STYLE DOSSIER</div>
        <h1 className="font-display text-[88px] leading-[0.88] tracking-[-0.03em] md:text-[128px]">
          fit<span className="inline-block px-[0.08em] font-normal italic text-maroon">/</span>check
        </h1>
        <p className="editorial mt-5 max-w-[420px] text-[20px] italic leading-snug text-ink/70 md:text-[24px]">
          Check the fit. Drip the trip.
        </p>

        <div className="mt-10 flex flex-col items-center gap-3">
          {!profileReady ? (
            <Link href="/start" className="btn-pill">
              begin your first saga <span className="btn-arrow">&rarr;</span>
            </Link>
          ) : (
            <>
              <Link href="/trip/new" className="btn-pill">
                start a new saga <span className="btn-arrow">&rarr;</span>
              </Link>
              {hasTrips && (
                <div className="mt-4 flex flex-col items-center gap-2">
                  <div className="mono-label-sm text-ink/55">YOUR SAGAS</div>
                  {trips.map((t) => {
                    const firstStop = t.stops[0];
                    const firstCity = firstStop ? findCatalogCity(firstStop.citySlug) : null;
                    const lastStop = t.stops[t.stops.length - 1];
                    const dateRange =
                      firstStop && lastStop
                        ? formatDateRange(firstStop.startDate, lastStop.endDate)
                        : '';
                    return (
                      <Link
                        key={t.id}
                        href={`/trip/${t.id}/${firstStop?.citySlug || ''}`}
                        className="group flex items-center gap-3 rounded-pill border border-ink/15 bg-cream-warm px-4 py-2.5 transition-colors hover:border-maroon hover:bg-blush"
                      >
                        <span className="editorial text-[15px]">
                          {t.name || defaultTripName(t)}
                        </span>
                        <span className="mono-label-sm text-ink/50 group-hover:text-maroon-deep">
                          {dateRange}
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
              <Link
                href="/start"
                className="mt-2 text-[12px] text-ink/50 underline-offset-2 hover:text-maroon hover:underline"
              >
                edit your profile
              </Link>
            </>
          )}
        </div>

        <p className="mono-label-sm mt-16 max-w-[440px] text-ink/50">
          WEATHER &middot; CULTURE &middot; CAPSULE WARDROBE &middot; MOODBOARD <br />
          CITY BY CITY. NO ADS. NO FLUFF.
        </p>
      </section>

      <footer className="border-t border-ink/10 px-6 py-5 text-center md:px-10">
        <p className="mono-label-sm text-ink/50">
          &copy; 2026 FIT / CHECK &middot; PORTFOLIO PROJECT
        </p>
      </footer>
    </main>
  );
}
