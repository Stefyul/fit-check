'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useProfile } from '@/lib/store';
import { Wordmark } from '../Wordmark';
import { StepGender } from './StepGender';
import { StepTraveler } from './StepTraveler';
import { StepSkin } from './StepSkin';
import { StepStyle } from './StepStyle';
import { StepPalette } from './StepPalette';
import { StepModesty } from './StepModesty';

const TOTAL = 6;

export function IntroFlow() {
  const [step, setStep] = useState(1);
  const router = useRouter();
  const { profile, markComplete } = useProfile();

  const canProceed = (() => {
    if (step === 1) return !!profile.gender;
    if (step === 2) return profile.travelerTypes.length > 0;
    if (step === 3) return !!profile.skinTone;
    if (step === 4) return !!profile.styleDNA;
    if (step === 5) return !!profile.palette;
    return true;
  })();

  const handleNext = () => {
    if (!canProceed) return;
    if (step < TOTAL) {
      setStep(step + 1);
    } else {
      markComplete();
      router.push('/trip/new');
    }
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <div className="mx-auto max-w-[640px]">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 pt-5 md:px-8">
          <Wordmark size="sm" />
          <div className="mono-label-sm text-ink/60">
            {step} / {TOTAL}
          </div>
        </div>

        {/* Progress dots */}
        <div className="mt-5 flex gap-1 px-6 md:px-8">
          {Array.from({ length: TOTAL }).map((_, i) => {
            const n = i + 1;
            const done = n < step;
            const active = n === step;
            return (
              <div
                key={i}
                className={`h-[2px] flex-1 rounded-full transition-colors ${
                  done ? 'bg-ink' : active ? 'bg-maroon' : 'bg-ink/10'
                }`}
              />
            );
          })}
        </div>

        {/* Panels */}
        <div className="min-h-[420px] px-6 py-6 md:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
            >
              {step === 1 && <StepGender />}
              {step === 2 && <StepTraveler />}
              {step === 3 && <StepSkin />}
              {step === 4 && <StepStyle />}
              {step === 5 && <StepPalette />}
              {step === 6 && <StepModesty />}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Nav */}
        <div className="flex items-center justify-between border-t border-ink/10 bg-cream-edge px-6 py-5 md:px-8">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(1, s - 1))}
            className={`text-[13px] text-ink/70 transition-opacity hover:text-ink ${
              step === 1 ? 'invisible' : ''
            }`}
          >
            &larr; back
          </button>
          <button type="button" onClick={handleNext} disabled={!canProceed} className="btn-pill">
            {step === TOTAL ? 'start your first saga' : 'continue'}
            <span className="btn-arrow">&rarr;</span>
          </button>
        </div>
      </div>
    </div>
  );
}
