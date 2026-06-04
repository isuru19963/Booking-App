import { create } from 'zustand';
import { STORAGE_KEYS } from '@/constants/storage';
import type { NotificationPrefs, UserProfile } from '@/types';
import * as storage from '@/utils/storage';

const defaultProfile: UserProfile = {
  name: '',
  phone: '',
  email: '',
};

const defaultNotifications: NotificationPrefs = {
  bookingReminders: true,
  promotions: false,
  smsUpdates: true,
};

interface ProfileState {
  profile: UserProfile;
  notifications: NotificationPrefs;
  hydrated: boolean;
  hydrate: () => Promise<void>;
  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  updateNotifications: (updates: Partial<NotificationPrefs>) => Promise<void>;
}

export const useProfileStore = create<ProfileState>((set, get) => ({
  profile: defaultProfile,
  notifications: defaultNotifications,
  hydrated: false,

  hydrate: async () => {
    try {
      const [profileRaw, notifRaw] = await Promise.all([
        storage.getItem(STORAGE_KEYS.profile),
        storage.getItem(STORAGE_KEYS.notifications),
      ]);
      set({
        profile: profileRaw ? { ...defaultProfile, ...JSON.parse(profileRaw) } : defaultProfile,
        notifications: notifRaw
          ? { ...defaultNotifications, ...JSON.parse(notifRaw) }
          : defaultNotifications,
        hydrated: true,
      });
    } catch {
      set({ hydrated: true });
    }
  },

  updateProfile: async (updates) => {
    const profile = { ...get().profile, ...updates };
    await storage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    set({ profile });
  },

  updateNotifications: async (updates) => {
    const notifications = { ...get().notifications, ...updates };
    await storage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
    set({ notifications });
  },
}));
