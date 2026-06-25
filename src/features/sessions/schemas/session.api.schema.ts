import { z } from 'zod';

export const sessaoPlenariaApiSchema = z
  .object({
    id: z.string(),
    titulo: z.string().optional(),
    title: z.string().optional(),
    descricao: z.string().optional(),
    description: z.string().optional(),
    mensagem: z.string().optional(),
    dataInicio: z.string().optional(),
    data: z.string().optional(),
    scheduledAt: z.string().optional(),
    situacao: z.string().optional(),
    status: z.string().optional(),
    presentCount: z.number().optional(),
    totalPresentes: z.number().optional(),
  })
  .passthrough();

export const pautaItemApiSchema = z
  .object({
    id: z.string(),
    titulo: z.string().optional(),
    title: z.string().optional(),
    descricao: z.string().optional(),
    description: z.string().optional(),
    ordem: z.number().optional(),
    order: z.number().optional(),
    fase: z.string().optional(),
    phase: z.string().optional(),
    situacao: z.string().optional(),
    status: z.string().optional(),
    materia: z
      .object({
        titulo: z.string().optional(),
        title: z.string().optional(),
        ementa: z.string().optional(),
      })
      .passthrough()
      .optional(),
  })
  .passthrough();

export const presencaApiSchema = z
  .object({
    id: z.string().optional(),
    sessaoPlenariaId: z.string().optional(),
    sessionId: z.string().optional(),
    parliamentarianId: z.string().optional(),
    parlamentarId: z.string().optional(),
    userId: z.string().optional(),
    situacao: z.string().optional(),
    status: z.string().optional(),
    confirmedAt: z.string().optional(),
    createdAt: z.string().optional(),
    registradoEm: z.string().optional(),
  })
  .passthrough();

export const votacaoApiSchema = z
  .object({
    id: z.string().optional(),
    status: z.string().optional(),
    situacao: z.string().optional(),
    titulo: z.string().optional(),
    title: z.string().optional(),
    aberta: z.boolean().optional(),
    encerrada: z.boolean().optional(),
    openedAt: z.string().optional(),
    closedAt: z.string().optional(),
  })
  .passthrough();

export const votoApiSchema = z
  .object({
    id: z.string().optional(),
    valor: z.string().optional(),
    value: z.string().optional(),
    choice: z.string().optional(),
    parliamentarianId: z.string().optional(),
    parlamentarId: z.string().optional(),
    votedAt: z.string().optional(),
    createdAt: z.string().optional(),
    registradoEm: z.string().optional(),
  })
  .passthrough();

export const valorVotoApiSchema = z
  .object({
    value: z.string().optional(),
    valor: z.string().optional(),
    label: z.string().optional(),
    nome: z.string().optional(),
  })
  .passthrough();
