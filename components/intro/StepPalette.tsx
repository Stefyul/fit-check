'use client';

import { PALETTE_OPTIONS } from '@/lib/options';
import { useProfile } from '@/lib/store';

export function StepPalette() {
  const { profile, setPalette } = useProfile();
  return (
    <div>
      <h2 className="font-display text-display-md">Pick your palette.</h2>
      <p className="editorial mt-2 text-[17px] leading-snug text-ink/70">
        The colors you actually reach for, not the ones you admire.
      </p>
      <div className="mt-6 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {PALETTE_OPTIONS.map((p) => {
          const selected = profile.palette === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setPalette(p.id)}
              className={`flex items-center gap-3 rounded-[10px] border px-4 py-3 text-left transition-all ${
                selected
                  ? 'border-maroon bg-maroon'
                  : 'border-ink/15 bg-cream-warm hover:border-ink/40'
              }`}
            >
              <div className="flex flex-shrink-0">
                {p.swatches.map((hex, i) => (
                  <div
                    key={i}
                    className={`-ml-1.5 h-[18px] w-[18px] rounded-full border first:ml-0 ${
                      selected ? 'border-maroon' : 'border-cream-warm'
                    }`}
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <div
                  className={`editorial not-italic text-[15px] leading-tight ${
                    selected ? 'text-cream' : 'text-ink'
                  }`}
                >
                  {p.label}
                </div>
                <div
                  className={`mt-0.5 text-[10.5px] leading-snug ${
                    selected ? 'text-blush' : 'text-ink/60'
                  }`}
                >
                  {p.desc}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
