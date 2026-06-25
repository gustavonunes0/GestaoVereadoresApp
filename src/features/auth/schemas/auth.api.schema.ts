import { z } from 'zod';

export const loginCamaraRequestSchema = z.object({
  cpf: z.string().min(11),
  password: z.string().min(8),
});

export const authApiResponseSchema = z
  .object({
    accessToken: z.string().optional(),
    access_token: z.string().optional(),
    token: z.string().optional(),
    user: z.unknown().optional(),
  })
  .passthrough();

export const authMeApiSchema = z.record(z.unknown());

export const parlamentarProfileApiSchema = z
  .object({
    id: z.string().optional(),
    cpf: z.string().optional(),
    parliamentaryName: z.string().optional(),
    nome: z.string().optional(),
    name: z.string().optional(),
    politicalParty: z
      .object({
        name: z.string().optional(),
        acronym: z.string().optional(),
      })
      .passthrough()
      .optional(),
    partido: z
      .object({
        nome: z.string().optional(),
        sigla: z.string().optional(),
      })
      .passthrough()
      .optional(),
    party: z.string().optional(),
    role: z.string().optional(),
  })
  .passthrough();
