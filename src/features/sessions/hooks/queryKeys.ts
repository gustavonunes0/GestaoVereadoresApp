export const sessionsQueryKeys = {
  all: ['sessions'] as const,
  list: () => [...sessionsQueryKeys.all, 'list'] as const,
  detail: (id: string) => [...sessionsQueryKeys.all, 'detail', id] as const,
};
