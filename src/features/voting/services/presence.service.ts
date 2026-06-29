import { apiClient } from '@/lib/api/client';
import { endpoints } from '@/lib/api/endpoints';
import { env } from '@/config/env';
import { parseArray } from '@/lib/api/parse';
import { presenceSchema, type Presence } from '@/features/voting/schemas/voting.schema';
import { presencaApiSchema } from '@/features/sessions/schemas/session.api.schema';
import {
  hasPresencaForParlamentar,
  mapPresenca,
} from '@/features/voting/services/voting.mapper';
import {
  mockConfirmPresence,
  mockGetPresenceStatus,
} from '@/features/voting/services/mocks/voting.mock';
import { useAuthStore } from '@/store/auth.store';

function getParliamentarianId(): string | null {
  return useAuthStore.getState().user?.parliamentarianId ?? useAuthStore.getState().user?.id ?? null;
}

export const presenceService = {
  async getStatus(sessionId: string): Promise<boolean> {
    if (env.USE_MOCKS) {
      return mockGetPresenceStatus(sessionId);
    }

    const parliamentarianId = getParliamentarianId();
    const { data } = await apiClient.get(endpoints.sessoes.presencas(sessionId));

    return hasPresencaForParlamentar(data, parliamentarianId);
  },

  async confirm(sessionId: string): Promise<Presence> {
    if (env.USE_MOCKS) {
      return mockConfirmPresence(sessionId);
    }

    const parliamentarianId = getParliamentarianId();
    const { data } = await apiClient.post(endpoints.sessoes.minhaPresenca(sessionId), {});
    const presence = mapPresenca(data, sessionId, parliamentarianId);

    return presenceSchema.parse(presence);
  },

  async list(sessionId: string): Promise<Presence[]> {
    const { data } = await apiClient.get(endpoints.sessoes.presencas(sessionId));
    const items = parseArray(presencaApiSchema, data);

    return items.map((item) => mapPresenca(item, sessionId));
  },
};
