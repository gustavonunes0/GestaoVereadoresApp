import { useQuery } from '@tanstack/react-query';
import { authService } from '@/features/auth/services/auth.service';
import { authQueryKeys } from '@/features/auth/hooks/queryKeys';
import { useAuthStore } from '@/store/auth.store';
import type { User } from '@/features/auth/schemas/auth.schema';
import type { AppError } from '@/types';

export function useProfile() {
  const updateUser = useAuthStore((state) => state.updateUser);
  const user = useAuthStore((state) => state.user);

  const query = useQuery<User, AppError>({
    queryKey: authQueryKeys.profile(),
    queryFn: async () => {
      const profile = await authService.getProfile();
      updateUser(profile);
      return profile;
    },
    initialData: user ?? undefined,
    staleTime: 1000 * 60,
  });

  return {
    user: query.data ?? user,
    ...query,
  };
}
