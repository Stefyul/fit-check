'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Wordmark } from '@/components/Wordmark';
import { CATALOG_CITIES } from '@/lib/catalog';
import { countNights } from '@/lib/tripBuilder';
import { useStore, type TripStop } from '@/lib/store';

function emptyStop(): TripStop {
  return { citySlug: '', startDate: '', endDate: '' };
}

function genId() {
  return 'trip-' + Math.random().toString(36).slice(2, 9) + '-' + Date.now().toString(36);
}

export function TripPlanner() {
  const router = useRouter();
  const { saveTrip } = useStore();
  const [name, setName] = useState('');
  const [stops, setStops] = useState<TripStop[]>([emptyStop()]);

  const updateStop = (i: number, patch: Partial<TripStop>) => {
    setStops((prev) => prev.map((s, idx) => (idx === i ? { ...s, ...patch } : s)));
  };
  const addStop = () => setStops((prev) => [...prev, emptyStop()]);
  const removeStop = (i: number) =>
    setStops((prev) => (prev.length > 1 ? prev.filter((_, idx) => idx !== i) : prev));

  const validStops = stops.filter((s) => s.citySlug && s.startDate && s.endDate);
  const totalNights = validStops.reduce(
    (acc, s) => acc + countNights(s.startDate, s.endDate),
    0
  );
  const canGenerate = validStops.length > 0;

  const handleGenerate = () => {
    if (!canGenerate) return;
    const id = genId();
    saveTrip({
      id,
      name: name.trim(),
      stops: validStops,
      createdAt: new Date().toISOString(),
    });
    router.push(`/trip/${id}/${validStops[0].citySlug}`);
  };

  return (
    <main className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-[720px]">
        <div className="flex items-center justify-between px-6 pt-5 md:px-8">
          <Link href="/" className="transition-opacity hover:opacity-70">
            <Wordmark size="sm" />
          </Link>
          <Link href="/" className="text-[13px] text-ink/70 hover:text-ink">
            &larr; back
          </Link>
        </div>

        <div className="px-6 pt-6 md:px-8">
          <div className="mono-label text-maroon">NEW SAGA</div>
          <h1 className="font-display mt-2.5 text-[44px] leading-none tracking-[-0.02em] md:text-[52px]">
            Plan your saga.
          </h1>
          <p className="editorial mt-3 max-w-[500px] text-[18px] italic leading-snug text-ink/70">
            Add the cities you&apos;re visiting, in the order you&apos;ll visit them. We&apos;ll build a
            dossier for each.
          </p>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Name your trip (optional) — e.g. Japan in November"
            className="editorial mt-5 w-full border-0 border-b border-ink/25 bg-transparent pb-2 pt-2.5 text-[22px] text-ink outline-none transition-colors placeholder:italic placeholder:text-ink/38 focus:border-maroon"
          />
        </div>

        <div className="px-6 pb-6 pt-4 md:px-8">
          <div className="mono-label-sm mb-3 flex items-center justify-between text-ink/55">
            <span>STOPS</span>
            <span>
              {validStops.length} CIT{validStops.length === 1 ? 'Y' : 'IES'} &middot;{' '}
              {totalNights} NIGHT{totalNights === 1 ? '' : 'S'}
            </span>
          </div>

          <div className="flex flex-col gap-2.5">
            {stops.map((stop, i) => {
              const n = countNights(stop.startDate, stop.endDate);
              return (
                <div
                  key={i}
                  className="rounded-[10px] border border-ink/15 bg-cream-warm p-4"
                >
                  <div className="mb-3 flex items-center justify-between">
                    <div className="mono-label-sm text-maroon">
                      STOP {String(i + 1).padStart(2, '0')}
                    </div>
                    {stops.length > 1 && (
                      <button
                        onClick={() => removeStop(i)}
                        className="text-[12px] text-ink/50 hover:text-maroon"
                      >
                        remove
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-[1.4fr_1fr_1fr]">
                    <div>
                      <label className="mono-label-sm mb-1 block text-ink/55">CITY</label>
                      <select
                        value={stop.citySlug}
                        onChange={(e) => updateStop(i, { citySlug: e.target.value })}
                        className="w-full rounded-md border border-ink/15 bg-cream px-3 py-2.5 text-[13px] text-ink outline-none focus:border-maroon"
                      >
                        <option value="">Select a city...</option>
                        {CATALOG_CITIES.map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.name} &middot; {c.country}
                            {c.authored ? '' : ' \u2014 coming soon'}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="mono-label-sm mb-1 block text-ink/55">ARRIVE</label>
                      <input
                        type="date"
                        value={stop.startDate}
                        onChange={(e) => updateStop(i, { startDate: e.target.value })}
                        className="w-full rounded-md border border-ink/15 bg-cream px-3 py-2.5 text-[13px] text-ink outline-none focus:border-maroon"
                      />
                    </div>
                    <div>
                      <label className="mono-label-sm mb-1 block text-ink/55">DEPART</label>
                      <input
                        type="date"
                        value={stop.endDate}
                        onChange={(e) => updateStop(i, { endDate: e.target.value })}
                        className="w-full rounded-md border border-ink/15 bg-cream px-3 py-2.5 text-[13px] text-ink outline-none focus:border-maroon"
                      />
                    </div>
                  </div>
                  {n > 0 && (
                    <div className="mono-label-sm mt-2 text-right text-maroon">
                      {n} NIGHT{n === 1 ? '' : 'S'}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            onClick={addStop}
            className="mt-2.5 flex w-full items-center justify-center gap-2 rounded-[10px] border border-dashed border-ink/30 bg-transparent py-3.5 text-[13px] text-ink/70 transition-colors hover:border-maroon hover:text-maroon"
          >
            <span className="font-display italic text-[18px]">+</span> add another city
          </button>

          {validStops.length > 0 && (
            <div className="mt-6 flex items-center justify-between rounded-[10px] bg-blush px-5 py-4">
              <div>
                <div className="mono-label-sm text-maroon-deep">YOUR SAGA</div>
                <div className="editorial mt-0.5 text-[17px] italic">
                  {validStops.length} cit{validStops.length === 1 ? 'y' : 'ies'} &middot;{' '}
                  {totalNights} night{totalNights === 1 ? '' : 's'} &middot; one suitcase
                </div>
              </div>
              <div className="font-display text-[28px] font-bold tracking-[-0.015em]">
                {totalNights}
              </div>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-ink/10 bg-cream-edge px-6 py-5 md:px-8">
          <Link href="/" className="text-[13px] text-ink/70 hover:text-ink">
            &larr; back
          </Link>
          <button onClick={handleGenerate} disabled={!canGenerate} className="btn-pill">
            generate my saga <span className="btn-arrow">&rarr;</span>
          </button>
        </div>
      </div>
    </main>
  );
}
