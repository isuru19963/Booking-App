import { create } from 'zustand';
import { STORAGE_KEYS } from '@/constants/storage';
import * as storage from '@/utils/storage';

interface OnboardingState {
  onboarded: boolean;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setOnboarded: () => Promise<void>;
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  onboarded: false,
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await storage.getItem(STORAGE_KEYS.onboarded);
      set({ onboarded: raw === 'true', hydrated: true });
    } catch {
      set({ hydrated: true });
    }
  },

  setOnboarded: async () => {
    await storage.setItem(STORAGE_KEYS.onboarded, 'true');
    set({ onboarded: true });
  },
}));
