'use client';

import { GENDER_OPTIONS } from '@/lib/options';
import { useProfile } from '@/lib/store';

export function StepGender() {
  const { profile, setGender } = useProfile();
  return (
    <div>
      <h2 className="font-display text-display-md">Who&apos;s packing?</h2>
      <p className="editorial mt-2 text-[17px] leading-snug text-ink/70">
        So we know which moodboard to build for you.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        {GENDER_OPTIONS.map((g) => {
          const selected = profile.gender === g.id;
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => setGender(g.id)}
              className={`rounded-[10px] border px-4 py-5 text-left transition-all ${
                selected
                  ? 'border-maroon bg-maroon text-cream'
                  : 'border-ink/15 bg-cream-warm text-ink hover:border-ink/40 hover:bg-cream'
              }`}
            >
              <div className="editorial not-italic text-[20px] leading-tight">{g.label}</div>
              <div
                className={`mono-label-sm mt-1.5 ${selected ? 'text-blush' : 'text-ink/55'}`}
              >
                {g.sub}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
