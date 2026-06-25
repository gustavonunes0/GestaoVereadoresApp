import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { presenceService } from '@/features/voting/services/presence.service';
import { presenceQueryKeys } from '@/features/voting/hooks/queryKeys';

export function usePresence(sessionId: string) {
  const queryClient = useQueryClient();

  const { data: hasConfirmed = false, isLoading: isLoadingStatus } = useQuery({
    queryKey: presenceQueryKeys.status(sessionId),
    queryFn: () => presenceService.getStatus(sessionId),
    enabled: !!sessionId,
  });

  const mutation = useMutation({
    mutationFn: () => presenceService.confirm(sessionId),
    onSuccess: () => {
      queryClient.setQueryData(presenceQueryKeys.status(sessionId), true);
    },
  });

  return {
    hasConfirmed,
    isLoadingStatus,
    confirmPresence: mutation.mutate,
    isConfirming: mutation.isPending,
    confirmError: mutation.error,
  };
}
