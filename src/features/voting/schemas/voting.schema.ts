import { z } from 'zod';

export const voteChoiceSchema = z.enum(['sim', 'nao', 'abstencao']);

export const presenceSchema = z.object({
  sessionId: z.string().min(1),
  userId: z.string().min(1),
  confirmedAt: z.string().datetime(),
});

export const voteOptionSchema = z.object({
  value: voteChoiceSchema,
  label: z.string().min(1),
});

export const votingSchema = z.object({
  id: z.string().min(1),
  sessionId: z.string().min(1),
  pautaItemId: z.string().min(1),
  title: z.string().min(1),
  status: z.enum(['aberta', 'encerrada']),
  options: z.array(voteOptionSchema),
});

export const voteSchema = z.object({
  pautaItemId: z.string().min(1),
  choice: voteChoiceSchema,
  votedAt: z.string().datetime(),
});

export type VoteChoice = z.infer<typeof voteChoiceSchema>;
export type Presence = z.infer<typeof presenceSchema>;
export type VoteOption = z.infer<typeof voteOptionSchema>;
export type Voting = z.infer<typeof votingSchema>;
export type Vote = z.infer<typeof voteSchema>;

export const VOTE_CHOICE_LABELS: Record<VoteChoice, string> = {
  sim: 'Sim',
  nao: 'Não',
  abstencao: 'Abstenção',
};

export const DEFAULT_VOTE_OPTIONS: VoteOption[] = [
  { value: 'sim', label: 'Sim' },
  { value: 'nao', label: 'Não' },
  { value: 'abstencao', label: 'Abstenção' },
];
