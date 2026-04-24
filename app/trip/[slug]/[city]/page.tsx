'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { useStore } from '@/lib/store';
import { resolveCityPage, type CityPageData } from '@/lib/tripBuilder';
import { TopNav } from '@/components/TopNav';
import { EditorialText } from '@/components/EditorialText';
import { WeatherIcon } from '@/components/WeatherIcon';
import { CapsuleHeroArt } from '@/components/CapsuleHeroArt';

// Next.js 15 passes params as a Promise
export default function CityPage({
  params,
}: {
  params: Promise<{ slug: string; city: string }>;
}) {
  const { slug, city: citySlug } = use(params);
  const { trips } = useStore();
  const [data, setData] = useState<CityPageData | null | 'loading'>('loading');

  useEffect(() => {
    const trip = trips.find((t) => t.id === slug);
    if (!trip) {
      setData(null);
      return;
    }
    setData(resolveCityPage(trip, citySlug));
  }, [slug, citySlug, trips]);

  if (data === 'loading') {
    return (
      <main className="flex min-h-screen items-center justify-center bg-cream text-ink">
        <div className="mono-label-sm text-ink/50">LOADING\u2026</div>
      </main>
    );
  }
  if (data === null) return notFound();

  const c = data.content!;

  return (
    <main className="min-h-screen bg-cream text-ink">
      <TopNav
        crumb={
          <>
            {data.tripName.toUpperCase()} &middot;{' '}
            <span className="text-ink">{data.cityName.toUpperCase()}</span> &middot; STOP{' '}
            {String(data.stopNumber).padStart(2, '0')} /{' '}
            {String(data.totalStops).padStart(2, '0')}
          </>
        }
      />

      {/* HERO */}
      <section className="px-6 py-12 md:px-10 md:py-14">
        <div className="mono-label mb-4 text-maroon">{data.arriving.toUpperCase()}</div>
        <h1 className="font-display text-[80px] leading-[0.88] tracking-[-0.03em] md:text-[104px]">
          {data.cityName}
        </h1>
        <p className="editorial mt-3 max-w-[500px] text-[22px] italic leading-snug text-ink/78">
          {c.epithet.includes('*') ? <EditorialText text={c.epithet} emClassName="italic text-maroon" /> : c.epithet}
        </p>
        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 border-t border-ink/20 pt-4">
          <HeroStat label="TYPICAL" value={`${c.typical.low}\u00b0 \u2013 ${c.typical.high}\u00b0C`} />
          <HeroStat label="RAIN" value={c.rain} />
          <HeroStat label="HUMIDITY" value={`${c.humidity}%`} />
          <HeroStat label="DAYLIGHT" value={c.daylight} />
          <HeroStat label="DRESS" value={c.dressCode} />
        </div>
      </section>

      {/* 01 LEDE */}
      <Section label="01 \u2014 THE LEDE">
        <p className="editorial max-w-[560px] text-[21px] leading-[1.45]">
          <EditorialText text={c.lede} emClassName="text-maroon italic" />
        </p>
      </Section>

      {/* 02 FORECAST */}
      <Section label="02 \u2014 THE WEEK YOU'RE THERE">
        <div className="mb-6 grid grid-cols-5 gap-1.5">
          {c.forecast.map((d, i) => (
            <div
              key={i}
              className={`rounded-lg border px-2 py-3 text-center ${
                d.condition === 'rain'
                  ? 'border-ink/10 bg-[#E8D5CA]'
                  : 'border-ink/10 bg-cream-warm'
              }`}
            >
              <div className="mono-label-sm text-ink/55">{d.dayOfWeek}</div>
              <div className="my-1.5 flex justify-center">
                <WeatherIcon condition={d.condition} />
              </div>
              <div className="font-display text-[20px] font-bold leading-none">{d.high}&deg;</div>
              <div className="mt-1 text-[10px] text-ink/55">low {d.low}&deg;</div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-2.5">
          {c.alerts.map((alert, i) => {
            const styles =
              alert.tone === 'rain'
                ? 'bg-[#E8D5CA] border-l-[#6B3A55]'
                : alert.tone === 'cold'
                ? 'bg-[#F0DCC6] border-l-[#A35E1F]'
                : 'bg-cream-warm border-l-maroon';
            const dayColor =
              alert.tone === 'rain'
                ? 'text-[#6B3A55]'
                : alert.tone === 'cold'
                ? 'text-[#A35E1F]'
                : 'text-maroon';
            return (
              <div key={i} className={`flex gap-3.5 rounded border-l-2 px-4 py-3.5 ${styles}`}>
                <div className={`mono-label-sm flex-shrink-0 pt-0.5 min-w-[56px] ${dayColor}`}>
                  {alert.day}
                </div>
                <div className="editorial not-italic text-[16px] leading-[1.4]">
                  <EditorialText text={alert.text} emClassName="italic text-maroon" />
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 03 WHAT TO WEAR */}
      <Section label="03 \u2014 WHAT TO WEAR">
        <p className="editorial mb-7 max-w-[560px] text-[19px] leading-[1.55]">
          <EditorialText text={c.wearIntro} emClassName="italic text-maroon" />
        </p>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          {c.outfits.map((o, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-[10px] border border-ink/10 bg-cream-warm"
            >
              <div className="h-[240px]" style={{ background: o.gradient }} />
              <div className="p-3.5">
                <div className="editorial text-[15px] italic leading-tight">{o.name}</div>
                <p className="mt-1 text-[11px] leading-snug text-ink/62">{o.desc}</p>
                <div className="mono-label-sm mt-2 text-ink/40">PLACEHOLDER \u00b7 UNSPLASH</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 04 MOODBOARD */}
      <Section label="04 \u2014 THE MOODBOARD">
        <h2 className="font-display text-display-sm mb-2">
          {data.cityName}, the mood.
        </h2>
        <p className="editorial mb-5 text-[14px] italic leading-snug text-ink/62">
          {c.moodboardNote}
        </p>
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
          {c.moodboard.map((t, i) => (
            <div key={i} className="overflow-hidden rounded-lg">
              <div className="h-[150px]" style={{ background: t.gradient }} />
              <div className="editorial px-1 pt-2 text-[13px] leading-tight">{t.caption}</div>
              <div className="mono-label-sm mt-0.5 px-1 text-ink/50">UNSPLASH PLACEHOLDER</div>
            </div>
          ))}
        </div>
      </Section>

      {/* 05 QUIET RULES */}
      <Section label="05 \u2014 QUIET RULES">
        <h2 className="font-display text-display-sm mb-6">How not to disturb it.</h2>
        <div className="flex flex-col gap-4 max-w-[560px]">
          {c.rules.map((r, i) => (
            <div key={i} className="flex gap-4 items-baseline">
              <div className="font-display italic text-[22px] text-maroon min-w-[26px]">
                {toRoman(i + 1)}.
              </div>
              <div className="editorial not-italic text-[16px] leading-[1.4]">
                <EditorialText text={r.text} emClassName="italic text-maroon" />
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 06 CAPSULE */}
      <Section label={`06 \u2014 YOUR ${data.cityName.toUpperCase()} CAPSULE`}>
        <h2 className="font-display text-display-sm mb-6">How it all comes together.</h2>

        {/* Hero */}
        <div className="mb-7 grid grid-cols-1 gap-6 rounded-[12px] border border-ink/10 bg-cream-warm p-6 sm:grid-cols-2">
          <div className="relative aspect-[3/4] overflow-hidden rounded-[10px] bg-cream-deep">
            <div className="absolute left-2.5 top-2.5 z-10 rounded bg-cream-warm/90 px-2 py-1 text-[9px] tracking-[0.1em] text-ink/40 font-mono">
              PLACEHOLDER \u00b7 FLAT-LAY
            </div>
            <CapsuleHeroArt legend={c.capsuleHero.legend} />
          </div>
          <div className="flex flex-col justify-between py-1">
            <div>
              <div className="mono-label-sm text-maroon">THE {data.cityName.toUpperCase()} LOOK</div>
              <p className="editorial mt-2 text-[22px] italic leading-[1.35]">
                {c.capsuleHero.caption}
              </p>
            </div>
            <div className="mt-4 flex flex-col gap-2">
              {c.capsuleHero.legend.map((p, i) => (
                <div key={i} className="flex items-center gap-2.5 text-[12px]">
                  <div
                    className="h-[10px] w-[10px] flex-shrink-0 rounded-sm"
                    style={{ backgroundColor: p.color, opacity: p.opacity ?? 1 }}
                  />
                  <div className="editorial text-[13px] italic">{p.label}</div>
                  <div className="ml-auto text-ink/55">{p.role}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Math */}
        <div className="mb-6 rounded-[10px] bg-blush px-5 py-4">
          <div className="mono-label-sm text-maroon-deep">THE SUITCASE MATH</div>
          <div className="font-display mt-1 text-[22px] font-bold tracking-[-0.015em]">
            {c.capsuleMath.pieces} pieces, {c.capsuleMath.days} days
          </div>
          <p className="editorial mt-1 max-w-[480px] text-[13px] italic leading-[1.45]">
            {c.capsuleMath.note}
          </p>
        </div>

        {/* Pieces grid */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {c.capsulePieces.map((p, i) => (
            <div key={i} className="overflow-hidden rounded-lg border border-ink/10 bg-cream-warm">
              <div className="flex h-[110px] items-center justify-center bg-cream-deep">
                <svg viewBox="0 0 80 80" width="64" height="64">
                  <path
                    d="M20 20 L60 20 L66 34 L58 38 L58 70 L22 70 L22 38 L14 34 Z"
                    fill={p.color}
                  />
                </svg>
              </div>
              <div className="p-3">
                <div className="editorial not-italic text-[13px] leading-tight">{p.name}</div>
                <div className="mono-label-sm mt-1 text-maroon">&times; {p.qty}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* NEXT STOP */}
      {data.nextStop && (
        <section className="flex flex-col gap-4 bg-coffee px-8 py-8 text-cream sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="mono-label-sm text-blush">
              NEXT STOP \u00b7 STOP {String(data.stopNumber + 1).padStart(2, '0')} /{' '}
              {String(data.totalStops).padStart(2, '0')}
            </div>
            <div className="font-display mt-1.5 text-[38px] font-bold tracking-[-0.02em]">
              {data.nextStop.name}
            </div>
          </div>
          <Link href={`/trip/${data.trip.id}/${data.nextStop.slug}`} className="btn-pill-cream">
            continue the saga <span className="btn-arrow">&rarr;</span>
          </Link>
        </section>
      )}

      {!data.nextStop && (
        <section className="bg-coffee px-8 py-8 text-cream">
          <div className="mono-label-sm text-blush">END OF SAGA</div>
          <div className="font-display mt-1.5 text-[38px] font-bold tracking-[-0.02em]">
            You&apos;re packed.
          </div>
          <p className="editorial mt-2 max-w-[520px] text-[17px] italic leading-[1.45] text-cream/80">
            That&apos;s the full dossier. Safe travels \u2014 and come back when it&apos;s time for the next
            one.
          </p>
          <Link href="/" className="btn-pill-cream mt-5">
            back to start <span className="btn-arrow">&rarr;</span>
          </Link>
        </section>
      )}
    </main>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="border-b border-ink/10 px-6 py-10 md:px-10 md:py-11">
      <div className="mono-label mb-4 text-maroon">{label}</div>
      {children}
    </section>
  );
}

function HeroStat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="mono-label-sm text-ink/55">{label}</div>
      <div className="text-[13px] font-medium">{value}</div>
    </div>
  );
}

function toRoman(n: number): string {
  const map: [number, string][] = [
    [5, 'v'],
    [4, 'iv'],
    [1, 'i'],
  ];
  let out = '';
  let rem = n;
  for (const [val, sym] of map) {
    while (rem >= val) {
      out += sym;
      rem -= val;
    }
  }
  return out;
}
