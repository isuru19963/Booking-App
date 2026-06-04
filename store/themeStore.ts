import { create } from 'zustand';
import { STORAGE_KEYS } from '@/constants/storage';
import type { ThemeMode } from '@/types';
import * as storage from '@/utils/storage';

interface ThemeState {
  mode: ThemeMode;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  setMode: (mode: ThemeMode) => Promise<void>;
}

export const useThemeStore = create<ThemeState>((set) => ({
  mode: 'system',
  hydrated: false,

  hydrate: async () => {
    try {
      const raw = await storage.getItem(STORAGE_KEYS.theme);
      const mode = (raw as ThemeMode) || 'system';
      set({ mode, hydrated: true });
    } catch {
      set({ hydrated: true });
    }
  },

  setMode: async (mode) => {
    await storage.setItem(STORAGE_KEYS.theme, mode);
    set({ mode });
  },
}));
