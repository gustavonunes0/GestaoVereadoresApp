import { z } from 'zod';
import { apiClient } from '@/lib/api/client';
import { endpoints } from '@/lib/api/endpoints';
import { env } from '@/config/env';
import { parseArray } from '@/lib/api/parse';
import {
  sessionSchema,
  sessionDetailSchema,
  SESSION_STATUS_ORDER,
  type Session,
  type SessionDetail,
} from '@/features/sessions/schemas/session.schema';
import { sessaoPlenariaApiSchema, pautaItemApiSchema } from '@/features/sessions/schemas/session.api.schema';
import {
  mapPautaItem,
  mapSessaoToSession,
  mapSessaoToSessionDetail,
} from '@/features/sessions/services/session.mapper';
import { mockGetSessionById, mockListSessions } from '@/features/sessions/services/mocks/sessions.mock';

function sortSessions(sessions: Session[]): Session[] {
  return [...sessions].sort((a, b) => {
    const statusDiff = SESSION_STATUS_ORDER[a.status] - SESSION_STATUS_ORDER[b.status];
    if (statusDiff !== 0) return statusDiff;
    return new Date(b.date).getTime() - new Date(a.date).getTime();
  });
}

async function fetchPauta(sessionId: string) {
  const { data } = await apiClient.get(endpoints.sessoes.pauta(sessionId));
  const items = parseArray(pautaItemApiSchema, data);
  return items.map(mapPautaItem);
}

export const sessionsService = {
  async list(): Promise<Session[]> {
    if (env.USE_MOCKS) {
      const sessions = await mockListSessions();
      return sortSessions(sessions);
    }

    const { data } = await apiClient.get(endpoints.sessoes.list);
    const items = parseArray(sessaoPlenariaApiSchema, data);
    const sessions = items.map(mapSessaoToSession);

    return sortSessions(z.array(sessionSchema).parse(sessions));
  },

  async getById(id: string): Promise<SessionDetail> {
    if (env.USE_MOCKS) {
      return mockGetSessionById(id);
    }

    const { data: sessionData } = await apiClient.get(endpoints.sessoes.byId(id));

    let pauta: Awaited<ReturnType<typeof fetchPauta>> = [];
    try {
      pauta = await fetchPauta(id);
    } catch {
      // Usa pautaItens embutidos na sessão como fallback.
    }

    const detail = mapSessaoToSessionDetail(sessionData, pauta);
    return sessionDetailSchema.parse(detail);
  },

  async getPauta(sessionId: string) {
    if (env.USE_MOCKS) {
      const session = await mockGetSessionById(sessionId);
      return session.pauta ?? [];
    }

    return fetchPauta(sessionId);
  },
};
