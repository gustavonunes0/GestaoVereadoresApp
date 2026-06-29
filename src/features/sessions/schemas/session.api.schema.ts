import { z } from 'zod';

const labeledApiValueSchema = z
  .object({
    id: z.string().optional(),
    value: z.string().optional(),
    label: z.string().optional(),
    codigo: z.string().optional(),
    nome: z.string().optional(),
  })
  .passthrough();

export const sessaoPlenariaApiSchema = z
  .object({
    id: z.string(),
    titulo: z.string().optional(),
    title: z.string().optional(),
    descricao: z.string().optional(),
    description: z.string().optional(),
    mensagem: z.string().nullable().optional(),
    dataInicio: z.string().optional(),
    data: z.string().optional(),
    scheduledAt: z.string().optional(),
    situacao: z.union([z.string(), labeledApiValueSchema]).optional(),
    status: z.string().optional(),
    statusSessao: z.string().optional(),
    tipo: z
      .object({
        nome: z.string().optional(),
        label: z.string().optional(),
        codigo: z.string().optional(),
      })
      .passthrough()
      .optional(),
    sessaoLegislativa: z
      .object({
        numero: z.number().optional(),
      })
      .passthrough()
      .optional(),
    workflow: z
      .object({
        status: labeledApiValueSchema.optional(),
      })
      .passthrough()
      .optional(),
    presentCount: z.number().optional(),
    totalPresentes: z.number().optional(),
    quorumPresente: z.number().nullable().optional(),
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
    fase: z.union([z.string(), labeledApiValueSchema]).optional(),
    phase: z.union([z.string(), labeledApiValueSchema]).optional(),
    situacao: z.union([z.string(), labeledApiValueSchema]).optional(),
    status: z.string().optional(),
    materia: z
      .object({
        titulo: z.string().optional(),
        title: z.string().optional(),
        ementa: z.string().optional(),
        numero: z.number().nullable().optional(),
        tipo: z
          .object({
            sigla: z.string().nullable().optional(),
            nome: z.string().optional(),
          })
          .passthrough()
          .optional(),
        ano: z
          .object({
            valor: z.number().optional(),
          })
          .passthrough()
          .optional(),
      })
      .passthrough()
      .optional(),
  })
  .passthrough();

export const presencaApiSchema = z
  .object({
    id: z.string().optional(),
    sessaoId: z.string().optional(),
    sessaoPlenariaId: z.string().optional(),
    sessionId: z.string().optional(),
    parliamentarianId: z.string().nullable().optional(),
    parlamentarId: z.string().nullable().optional(),
    userId: z.string().nullable().optional(),
    presente: z.boolean().optional(),
    situacao: z.union([z.string(), labeledApiValueSchema]).optional(),
    status: z.string().optional(),
    confirmedAt: z.string().nullable().optional(),
    createdAt: z.string().optional(),
    registradoEm: z.string().nullable().optional(),
    parliamentarian: z
      .object({
        id: z.string().optional(),
      })
      .passthrough()
      .nullable()
      .optional(),
    parlamentar: z
      .object({
        id: z.string().optional(),
      })
      .passthrough()
      .nullable()
      .optional(),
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
