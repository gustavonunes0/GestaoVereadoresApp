import { z } from 'zod';
import { isValidCpf, stripCpf } from '@/lib/utils/cpf';

export const userSchema = z.object({
  id: z.string().min(1),
  parliamentarianId: z.string().optional(),
  name: z.string().min(1),
  fullName: z.string().optional(),
  cpf: z.string().min(11),
  email: z.string().email().optional(),
  party: z.string().min(1),
  role: z.string().min(1),
  status: z.string().optional(),
  officeNumber: z.string().optional(),
  photoUrl: z.string().url().optional(),
});

export const loginSchema = z.object({
  cpf: z
    .string()
    .min(1, 'CPF é obrigatório')
    .refine((value) => isValidCpf(stripCpf(value)), 'CPF inválido'),
  password: z.string().min(8, 'Senha deve ter no mínimo 8 caracteres'),
});

export const authResponseSchema = z.object({
  token: z.string().min(1),
  user: userSchema,
});

export type User = z.infer<typeof userSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type AuthResponse = z.infer<typeof authResponseSchema>;
