import { z } from 'zod';
import { stripCpf } from '@/lib/utils/cpf';
import { parseObject } from '@/lib/api/parse';
import { resolveAssetUrl } from '@/lib/utils/media';
import {
  authApiResponseSchema,
  authMeApiSchema,
  parlamentarProfileApiSchema,
} from '@/features/auth/schemas/auth.api.schema';
import type { User } from '@/features/auth/schemas/auth.schema';

const PARLIAMENTARIAN_STATUS_LABELS: Record<string, string> = {
  ACTIVE: 'Ativo',
  INACTIVE: 'Inativo',
};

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

function mapParty(profile: z.infer<typeof parlamentarProfileApiSchema>): string {
  return (
    profile.partido?.nome ??
    profile.partido?.sigla ??
    profile.politicalParty?.name ??
    profile.politicalParty?.acronym ??
    profile.party ??
    '—'
  );
}

function mapStatus(profile: z.infer<typeof parlamentarProfileApiSchema>): string | undefined {
  if (profile.status) {
    return PARLIAMENTARIAN_STATUS_LABELS[profile.status] ?? profile.status;
  }

  const mandateStatus = profile.mandatos?.[0]?.status;
  if (typeof mandateStatus === 'string') {
    return PARLIAMENTARIAN_STATUS_LABELS[mandateStatus] ?? mandateStatus;
  }

  return undefined;
}

export function mapAuthMeToUserFields(data: unknown): Partial<User> {
  const me = parseObject(authMeApiSchema, data);

  return {
    id: me.id,
    parliamentarianId: me.parliamentarianId,
    fullName: me.name,
    cpf: me.cpf ? stripCpf(me.cpf) : undefined,
    email: me.email,
  };
}

export function mapParlamentarProfileToUser(data: unknown, meData?: unknown): User {
  const profile = parseObject(parlamentarProfileApiSchema, data);
  const meFields = meData ? mapAuthMeToUserFields(meData) : {};

  const id = profile.id ?? meFields.id ?? '00000000-0000-0000-0000-000000000000';
  const name = profile.parliamentaryName ?? profile.nome ?? profile.name ?? 'Vereador';
  const cpf = stripCpf(profile.cpf ?? meFields.cpf ?? '');
  const photoUrl = resolveAssetUrl(profile.photoUrl);

  return {
    id,
    parliamentarianId: profile.id ?? meFields.parliamentarianId,
    name,
    fullName: profile.nomeCompleto ?? meFields.fullName,
    cpf: cpf || '00000000000',
    email: profile.email ?? meFields.email,
    party: mapParty(profile),
    role: profile.role ?? 'Vereador',
    status: mapStatus(profile),
    officeNumber: profile.officeNumber ?? undefined,
    photoUrl,
  };
}

export function mapAuthResponse(data: unknown): { token: string } {
  const payload = parseObject(authApiResponseSchema, data);
  const token = extractToken(payload as Record<string, unknown>);

  return { token };
}
