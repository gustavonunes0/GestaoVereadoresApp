import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { votingService } from '@/features/voting/services/voting.service';
import { votingQueryKeys } from '@/features/voting/hooks/queryKeys';
import type { Vote, VoteChoice } from '@/features/voting/schemas/voting.schema';

export function useVote(sessionId: string, pautaItemId: string) {
  const queryClient = useQueryClient();

  const { data: registeredVote, isLoading: isLoadingVote } = useQuery<Vote | null>({
    queryKey: votingQueryKeys.vote(sessionId, pautaItemId),
    queryFn: () => votingService.getVote(sessionId, pautaItemId),
    enabled: !!sessionId && !!pautaItemId,
  });

  const mutation = useMutation({
    mutationFn: (choice: VoteChoice) => votingService.vote(sessionId, pautaItemId, choice),
    onSuccess: (vote) => {
      queryClient.setQueryData(votingQueryKeys.vote(sessionId, pautaItemId), vote);
      void queryClient.invalidateQueries({ queryKey: votingQueryKeys.active(sessionId) });
    },
  });

  return {
    registeredVote,
    hasVoted: registeredVote != null,
    isLoadingVote,
    submitVote: mutation.mutate,
    isVoting: mutation.isPending,
    voteError: mutation.error,
  };
}
