export const presenceQueryKeys = {
  all: ['presence'] as const,
  status: (sessionId: string) => [...presenceQueryKeys.all, sessionId] as const,
};

export const votingQueryKeys = {
  all: ['voting'] as const,
  active: (sessionId: string) => [...votingQueryKeys.all, 'active', sessionId] as const,
  vote: (sessionId: string, pautaItemId: string) =>
    [...votingQueryKeys.all, 'vote', sessionId, pautaItemId] as const,
};
