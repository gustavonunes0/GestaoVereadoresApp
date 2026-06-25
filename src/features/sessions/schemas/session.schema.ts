import { z } from 'zod';

export const sessionStatusSchema = z.enum(['agendada', 'em_andamento', 'encerrada']);

export const pautaItemSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().optional(),
  order: z.number().optional(),
  phase: z.string().optional(),
  status: z.string().optional(),
});

export const sessionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  date: z.string().datetime(),
  status: sessionStatusSchema,
  description: z.string().optional(),
});

export const sessionDetailSchema = sessionSchema.extend({
  agenda: z.array(z.string()).optional(),
  pauta: z.array(pautaItemSchema).optional(),
  presentCount: z.number().int().nonnegative().optional(),
});

export type SessionStatus = z.infer<typeof sessionStatusSchema>;
export type PautaItem = z.infer<typeof pautaItemSchema>;
export type Session = z.infer<typeof sessionSchema>;
export type SessionDetail = z.infer<typeof sessionDetailSchema>;

export const SESSION_STATUS_ORDER: Record<SessionStatus, number> = {
  em_andamento: 0,
  agendada: 1,
  encerrada: 2,
};

export const SESSION_STATUS_LABELS: Record<SessionStatus, string> = {
  agendada: 'Agendada',
  em_andamento: 'Em andamento',
  encerrada: 'Encerrada',
};
