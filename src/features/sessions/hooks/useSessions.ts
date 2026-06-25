import { useQuery } from '@tanstack/react-query';
import { sessionsService } from '@/features/sessions/services/sessions.service';
import { sessionsQueryKeys } from '@/features/sessions/hooks/queryKeys';
import type { Session, SessionDetail } from '@/features/sessions/schemas/session.schema';
import type { AppError } from '@/types';

export function useSessions() {
  return useQuery<Session[], AppError>({
    queryKey: sessionsQueryKeys.list(),
    queryFn: () => sessionsService.list(),
  });
}

export function useSession(id: string) {
  return useQuery<SessionDetail, AppError>({
    queryKey: sessionsQueryKeys.detail(id),
    queryFn: () => sessionsService.getById(id),
    enabled: !!id,
  });
}
