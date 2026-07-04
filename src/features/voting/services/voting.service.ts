import { apiClient } from '@/lib/api/client';
import { endpoints } from '@/lib/api/endpoints';
import { env } from '@/config/env';
import { parseArray } from '@/lib/api/parse';
import {
  voteSchema,
  type Vote,
  type VoteChoice,
  type VoteOption,
  type Voting,
} from '@/features/voting/schemas/voting.schema';
import { sessionsService } from '@/features/sessions/services/sessions.service';
import {
  findMyVote,
  mapVoteChoiceToApi,
  mapVoteOptionsFromApi,
  mapVotacaoToVoting,
  mapVoto,
} from '@/features/voting/services/voting.mapper';
import {
  mockGetActiveVoting,
  mockGetVote,
  mockVote,
} from '@/features/voting/services/mocks/voting.mock';
import { useAuthStore } from '@/store/auth.store';

function getParliamentarianId(): string | null {
  return useAuthStore.getState().user?.parliamentarianId ?? useAuthStore.getState().user?.id ?? null;
}

async function getVoteOptions(): Promise<VoteOption[]> {
  try {
    const { data } = await apiClient.get(endpoints.votacoes.valoresVoto);
    return mapVoteOptionsFromApi(data);
  } catch {
    return mapVoteOptionsFromApi([]);
  }
}

async function fetchVotacaoForPautaItem(
  sessionId: string,
  pautaItemId: string,
  pautaTitle: string,
  options: VoteOption[],
): Promise<Voting | null> {
  try {
    const { data, status } = await apiClient.get(
      endpoints.sessoes.votacao(sessionId, pautaItemId),
    );

    if (status === 204 || data == null) {
      return null;
    }

    return mapVotacaoToVoting(sessionId, pautaItemId, pautaTitle, data, options);
  } catch {
    return null;
  }
}

export const votingService = {
  async getActive(sessionId: string): Promise<Voting | null> {
    if (env.USE_MOCKS) {
      return mockGetActiveVoting(sessionId);
    }

    const [pauta, options] = await Promise.all([
      sessionsService.getPauta(sessionId),
      getVoteOptions(),
    ]);

    for (const item of pauta) {
      const voting = await fetchVotacaoForPautaItem(sessionId, item.id, item.title, options);

      if (voting?.status === 'aberta') {
        return voting;
      }
    }

    for (const item of pauta) {
      const voting = await fetchVotacaoForPautaItem(sessionId, item.id, item.title, options);

      if (voting?.status === 'encerrada') {
        return voting;
      }
    }

    return null;
  },

  async getVote(sessionId: string, pautaItemId: string): Promise<Vote | null> {
    if (env.USE_MOCKS) {
      return mockGetVote(pautaItemId);
    }

    const parliamentarianId = getParliamentarianId();
    const { data } = await apiClient.get(endpoints.sessoes.votos(sessionId, pautaItemId));

    return findMyVote(data, parliamentarianId, pautaItemId);
  },

  async vote(sessionId: string, pautaItemId: string, choice: VoteChoice): Promise<Vote> {
    if (env.USE_MOCKS) {
      return mockVote(pautaItemId, choice);
    }

    const parliamentarianId = getParliamentarianId();
    if (!parliamentarianId) {
      throw { message: 'Parlamentar não identificado', status: 401 };
    }

    const { data } = await apiClient.post(endpoints.sessoes.votos(sessionId, pautaItemId), {
      parlamentarId: parliamentarianId,
      voto: mapVoteChoiceToApi(choice),
    });

    const vote = mapVoto(data, pautaItemId);

    if (!vote) {
      throw { message: 'Resposta de voto inválida', status: 500 };
    }

    return voteSchema.parse(vote);
  },
};
