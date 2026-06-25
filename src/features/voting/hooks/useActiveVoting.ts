import { useQuery } from '@tanstack/react-query';
import { votingService } from '@/features/voting/services/voting.service';
import { votingQueryKeys } from '@/features/voting/hooks/queryKeys';

const POLLING_INTERVAL_MS = 4000;

export function useActiveVoting(sessionId: string) {
  return useQuery({
    queryKey: votingQueryKeys.active(sessionId),
    queryFn: () => votingService.getActive(sessionId),
    enabled: !!sessionId,
    refetchInterval: POLLING_INTERVAL_MS,
  });
}
