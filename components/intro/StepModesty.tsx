'use client';

import { MODESTY_LABELS, MODESTY_DESCRIPTIONS } from '@/lib/options';
import { useProfile } from '@/lib/store';

export function StepModesty() {
  const { profile, setModesty } = useProfile();
  const v = profile.modesty;
  return (
    <div>
      <h2 className="font-display text-display-md">How do you like to dress?</h2>
      <p className="editorial mt-2 text-[17px] leading-snug text-ink/70">
        We&apos;ll balance this with each city&apos;s cultural norms &mdash; never override it.
      </p>
      <div className="mt-8">
        <div className="editorial text-center text-[28px] italic text-maroon min-h-[34px]">
          {MODESTY_LABELS[v - 1]}
        </div>
        <p className="mx-auto mt-3 max-w-[420px] text-center text-[13px] leading-normal text-ink/70 min-h-[40px]">
          {MODESTY_DESCRIPTIONS[v - 1]}
        </p>
        <input
          type="range"
          min={1}
          max={5}
          step={1}
          value={v}
          onChange={(e) => setModesty(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)}
          className="mt-5 w-full accent-maroon"
          style={{ height: 2 }}
        />
        <div className="mono-label-sm mt-3 flex justify-between text-ink/55">
          <span>BARE IT</span>
          <span>FULLY COVERED</span>
        </div>
      </div>
    </div>
  );
}
