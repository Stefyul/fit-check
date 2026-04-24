'use client';

import { TRAVELER_OPTIONS } from '@/lib/options';
import { useProfile } from '@/lib/store';

export function StepTraveler() {
  const { profile, toggleTravelerType } = useProfile();
  return (
    <div>
      <h2 className="font-display text-display-md">What kind of traveler are you?</h2>
      <p className="editorial mt-2 text-[17px] leading-snug text-ink/70">
        Pick as many as fit. This shapes the activities we suggest.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {TRAVELER_OPTIONS.map((t) => {
          const selected = profile.travelerTypes.includes(t.id);
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => toggleTravelerType(t.id)}
              className={`rounded-pill border px-4 py-2.5 text-[13px] transition-all ${
                selected
                  ? 'border-maroon bg-maroon font-medium text-cream'
                  : 'border-ink/20 bg-cream-warm text-ink hover:border-ink/40 hover:bg-cream'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
