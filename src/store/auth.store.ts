import { create } from 'zustand';
import { STORAGE_KEYS } from '@/config/constants';
import { secureStorage } from '@/lib/storage/secure-storage';
import type { User } from '@/features/auth/schemas/auth.schema';

type AuthState = {
  user: User | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  setUser: (user: User | null) => void;
  setTokens: (accessToken: string, refreshToken?: string) => Promise<void>;
  hydrate: () => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  isAuthenticated: false,
  isHydrated: false,

  setUser: (user) =>
    set({
      user,
      isAuthenticated: user !== null,
    }),

  setTokens: async (accessToken, refreshToken) => {
    await secureStorage.set(STORAGE_KEYS.ACCESS_TOKEN, accessToken);
    if (refreshToken) {
      await secureStorage.set(STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    }
  },

  hydrate: async () => {
    const token = await secureStorage.get(STORAGE_KEYS.ACCESS_TOKEN);
    set({
      isAuthenticated: token !== null,
      isHydrated: true,
    });
  },

  logout: async () => {
    await secureStorage.clear([STORAGE_KEYS.ACCESS_TOKEN, STORAGE_KEYS.REFRESH_TOKEN]);
    set({
      user: null,
      isAuthenticated: false,
    });
  },
}));
