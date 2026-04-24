'use client';

import { STYLE_OPTIONS } from '@/lib/options';
import { useProfile } from '@/lib/store';

export function StepStyle() {
  const { profile, setStyleDNA } = useProfile();
  return (
    <div>
      <h2 className="font-display text-display-md">Find your style DNA.</h2>
      <p className="editorial mt-2 text-[17px] leading-snug text-ink/70">
        Which one feels most like you on a good day?
      </p>
      <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
        {STYLE_OPTIONS.map((s) => {
          const selected = profile.styleDNA === s.id;
          return (
            <button
              key={s.id}
              type="button"
              onClick={() => setStyleDNA(s.id)}
              className={`relative overflow-hidden rounded-[10px] border transition-all ${
                selected
                  ? 'border-2 border-maroon shadow-[0_0_0_3px_rgba(139,58,58,0.15)]'
                  : 'border-ink/15 hover:border-ink/40'
              }`}
            >
              {selected && (
                <div className="absolute right-2 top-2 z-10 flex h-[22px] w-[22px] items-center justify-center rounded-full bg-maroon text-[12px] font-medium text-cream">
                  &#10003;
                </div>
              )}
              <div className="h-[64px]" style={{ background: s.gradient }} />
              <div
                className={`p-2.5 transition-colors ${
                  selected ? 'bg-maroon text-cream' : 'bg-cream-warm text-ink'
                }`}
              >
                <div className="editorial not-italic text-[14px] leading-tight">{s.label}</div>
                <div
                  className={`mt-1 text-[10px] leading-snug ${
                    selected ? 'text-blush' : 'text-ink/60'
                  }`}
                >
                  {s.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
