'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Gender = 'woman' | 'man' | 'na';
export type TravelerType =
  | 'business'
  | 'student'
  | 'foodie'
  | 'culture'
  | 'adventure'
  | 'beach'
  | 'nightlife'
  | 'photo'
  | 'shopping'
  | 'leisure';
export type SkinTone = 'fair' | 'light' | 'medium' | 'tan' | 'deep' | 'na';
export type StyleDNA =
  | 'minimalist'
  | 'denim'
  | 'smart'
  | 'sporty'
  | 'formal'
  | 'streetwear'
  | 'feminine'
  | 'muslim'
  | 'korean';
export type Palette =
  | 'beige'
  | 'minimal'
  | 'earth'
  | 'pastel'
  | 'dark'
  | 'jewel'
  | 'colorblock'
  | 'bold';

export interface Profile {
  gender: Gender | null;
  travelerTypes: TravelerType[];
  skinTone: SkinTone | null;
  styleDNA: StyleDNA | null;
  palette: Palette | null;
  modesty: 1 | 2 | 3 | 4 | 5;
  completedAt: string | null;
}

export interface TripStop {
  citySlug: string;
  startDate: string;
  endDate: string;
}

export interface UserTrip {
  id: string;
  name: string;
  stops: TripStop[];
  createdAt: string;
}

interface Store {
  profile: Profile;
  trips: UserTrip[];
  setGender: (v: Gender) => void;
  toggleTravelerType: (v: TravelerType) => void;
  setSkinTone: (v: SkinTone) => void;
  setStyleDNA: (v: StyleDNA) => void;
  setPalette: (v: Palette) => void;
  setModesty: (v: 1 | 2 | 3 | 4 | 5) => void;
  markProfileComplete: () => void;
  resetProfile: () => void;
  saveTrip: (trip: UserTrip) => void;
  deleteTrip: (id: string) => void;
}

const emptyProfile: Profile = {
  gender: null,
  travelerTypes: [],
  skinTone: null,
  styleDNA: null,
  palette: null,
  modesty: 3,
  completedAt: null,
};

export const useStore = create<Store>()(
  persist(
    (set) => ({
      profile: emptyProfile,
      trips: [],
      setGender: (v) => set((s) => ({ profile: { ...s.profile, gender: v } })),
      toggleTravelerType: (v) =>
        set((s) => {
          const arr = s.profile.travelerTypes;
          const next = arr.includes(v) ? arr.filter((t) => t !== v) : [...arr, v];
          return { profile: { ...s.profile, travelerTypes: next } };
        }),
      setSkinTone: (v) => set((s) => ({ profile: { ...s.profile, skinTone: v } })),
      setStyleDNA: (v) => set((s) => ({ profile: { ...s.profile, styleDNA: v } })),
      setPalette: (v) => set((s) => ({ profile: { ...s.profile, palette: v } })),
      setModesty: (v) => set((s) => ({ profile: { ...s.profile, modesty: v } })),
      markProfileComplete: () =>
        set((s) => ({ profile: { ...s.profile, completedAt: new Date().toISOString() } })),
      resetProfile: () => set({ profile: emptyProfile }),
      saveTrip: (trip) =>
        set((s) => {
          const existing = s.trips.findIndex((t) => t.id === trip.id);
          if (existing >= 0) {
            const next = [...s.trips];
            next[existing] = trip;
            return { trips: next };
          }
          return { trips: [...s.trips, trip] };
        }),
      deleteTrip: (id) => set((s) => ({ trips: s.trips.filter((t) => t.id !== id) })),
    }),
    {
      name: 'fitcheck-store',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

// Keep the legacy hook shape so existing intro-flow components still work
export const useProfile = () => {
  const s = useStore();
  return {
    profile: s.profile,
    setGender: s.setGender,
    toggleTravelerType: s.toggleTravelerType,
    setSkinTone: s.setSkinTone,
    setStyleDNA: s.setStyleDNA,
    setPalette: s.setPalette,
    setModesty: s.setModesty,
    markComplete: s.markProfileComplete,
    reset: s.resetProfile,
  };
};
