import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'expo-router';
import { authService } from '@/features/auth/services/auth.service';
import { useAuthStore } from '@/store/auth.store';
import type { LoginInput } from '@/features/auth/schemas/auth.schema';
import type { AppError } from '@/types';

export function useLogin() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);

  return useMutation({
    mutationFn: (input: LoginInput) => authService.login(input),
    onSuccess: async (data) => {
      await setSession(data.user, data.token);
      router.replace('/(tabs)');
    },
  });
}

export function useLogout() {
  const router = useRouter();
  const logout = useAuthStore((state) => state.logout);

  return async () => {
    await logout();
    router.replace('/(auth)/login');
  };
}

export function getMutationError(error: unknown): AppError {
  if (error && typeof error === 'object' && 'message' in error) {
    return error as AppError;
  }
  return { message: 'Erro inesperado' };
}
