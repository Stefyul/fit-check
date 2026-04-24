'use client';

import { SKIN_OPTIONS } from '@/lib/options';
import { useProfile } from '@/lib/store';

export function StepSkin() {
  const { profile, setSkinTone } = useProfile();
  return (
    <div>
      <h2 className="font-display text-display-md">What&apos;s your skin tone?</h2>
      <p className="editorial mt-2 text-[17px] leading-snug text-ink/70">
        We&apos;ll show fit inspiration from people whose coloring&apos;s close to yours.
      </p>
      <div className="mt-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {SKIN_OPTIONS.map((s) => {
          const selected = profile.skinTone === s.id;
          const isSkip = s.id === 'na';
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setSkinTone(s.id)}
              className={`flex flex-col items-center rounded-[10px] border p-3 transition-all ${
                selected
                  ? 'border-maroon bg-maroon text-cream'
                  : 'border-ink/15 bg-cream-warm text-ink hover:border-ink/40 hover:bg-cream'
              }`}
            >
              {isSkip ? (
                <div
                  className={`flex aspect-square w-[68%] items-center justify-center rounded-full border border-dashed ${
                    selected ? 'border-cream text-cream' : 'border-ink/35 text-ink/40'
                  } editorial italic text-[22px]`}
                >
                  &mdash;
                </div>
              ) : (
                <div
                  className="aspect-square w-[68%] rounded-full"
                  style={{
                    background: s.swatch || undefined,
                    boxShadow: selected ? '0 0 0 2px #F3EADE' : 'none',
                  }}
                />
              )}
              <div className="editorial not-italic mt-2 text-[13px] leading-tight">
                {s.label}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
