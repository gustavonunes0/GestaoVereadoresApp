import { stripCpf } from '@/lib/utils/cpf';
import { parseObject } from '@/lib/api/parse';
import {
  authApiResponseSchema,
  parlamentarProfileApiSchema,
} from '@/features/auth/schemas/auth.api.schema';
import type { User } from '@/features/auth/schemas/auth.schema';

function extractToken(payload: Record<string, unknown>): string {
  const token =
    (typeof payload.accessToken === 'string' && payload.accessToken) ||
    (typeof payload.access_token === 'string' && payload.access_token) ||
    (typeof payload.token === 'string' && payload.token);

  if (!token) {
    throw { message: 'Token não retornado pela API', status: 500 };
  }

  return token;
}

export function mapParlamentarProfileToUser(data: unknown): User {
  const profile = parseObject(parlamentarProfileApiSchema, data);

  const id = profile.id ?? '00000000-0000-0000-0000-000000000000';
  const name =
    profile.parliamentaryName ?? profile.nome ?? profile.name ?? 'Vereador';
  const cpf = stripCpf(profile.cpf ?? '');
  const party =
    profile.politicalParty?.name ??
    profile.politicalParty?.acronym ??
    profile.partido?.nome ??
    profile.partido?.sigla ??
    profile.party ??
    '—';

  return {
    id,
    parliamentarianId: profile.id,
    name,
    cpf: cpf || '00000000000',
    party,
    role: profile.role ?? 'Vereador',
  };
}

export function mapAuthResponse(data: unknown): { token: string } {
  const payload = parseObject(authApiResponseSchema, data);
  const token = extractToken(payload as Record<string, unknown>);

  return { token };
}
