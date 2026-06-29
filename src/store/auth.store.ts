import { create } from 'zustand';
import { STORAGE_KEYS } from '@/config/constants';
import { env } from '@/config/env';
import { secureStorage } from '@/lib/storage/secure-storage';
import { authService } from '@/features/auth/services/auth.service';
import type { User } from '@/features/auth/schemas/auth.schema';

type AuthState = {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isHydrated: boolean;
  setSession: (user: User, token: string) => Promise<void>;
  updateUser: (user: User) => void;
  hydrate: () => Promise<void>;
  logout: () => Promise<void>;
};

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  isAuthenticated: false,
  isHydrated: false,

  setSession: async (user, token) => {
    await secureStorage.set(STORAGE_KEYS.ACCESS_TOKEN, token);
    set({
      user,
      token,
      isAuthenticated: true,
    });
  },

  updateUser: (user) => {
    set({ user });
  },

  hydrate: async () => {
    const token = await secureStorage.get(STORAGE_KEYS.ACCESS_TOKEN);

    if (!token) {
      set({
        token: null,
        user: null,
        isAuthenticated: false,
        isHydrated: true,
      });
      return;
    }

    if (env.USE_MOCKS) {
      try {
        const user = await authService.getProfile();
        set({
          token,
          user,
          isAuthenticated: true,
          isHydrated: true,
        });
      } catch {
        await secureStorage.clear([STORAGE_KEYS.ACCESS_TOKEN, STORAGE_KEYS.REFRESH_TOKEN]);
        set({
          token: null,
          user: null,
          isAuthenticated: false,
          isHydrated: true,
        });
      }
      return;
    }

    try {
      const user = await authService.getProfile();
      set({
        token,
        user,
        isAuthenticated: true,
        isHydrated: true,
      });
    } catch {
      await secureStorage.clear([STORAGE_KEYS.ACCESS_TOKEN, STORAGE_KEYS.REFRESH_TOKEN]);
      set({
        token: null,
        user: null,
        isAuthenticated: false,
        isHydrated: true,
      });
    }
  },

  logout: async () => {
    await secureStorage.clear([STORAGE_KEYS.ACCESS_TOKEN, STORAGE_KEYS.REFRESH_TOKEN]);
    set({
      user: null,
      token: null,
      isAuthenticated: false,
    });
  },
}));
