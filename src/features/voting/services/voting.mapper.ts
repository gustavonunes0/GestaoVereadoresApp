import { parseObject } from '@/lib/api/parse';
import {
  presencaApiSchema,
  votacaoApiSchema,
  votoApiSchema,
  valorVotoApiSchema,
} from '@/features/sessions/schemas/session.api.schema';
import type { Presence, Vote, VoteChoice, VoteOption, Voting } from '@/features/voting/schemas/voting.schema';
import { DEFAULT_VOTE_OPTIONS, VOTE_CHOICE_LABELS } from '@/features/voting/schemas/voting.schema';

const OPEN_VOTING_STATUSES = new Set(['ABERTA', 'OPEN', 'EM_VOTACAO', 'aberta', 'open', 'em_votacao']);
const CLOSED_VOTING_STATUSES = new Set(['ENCERRADA', 'CLOSED', 'FINALIZADA', 'encerrada', 'closed', 'finalizada']);

const API_VOTE_TO_APP: Record<string, VoteChoice> = {
  SIM: 'sim',
  YES: 'sim',
  FAVOR: 'sim',
  NAO: 'nao',
  NO: 'nao',
  CONTRA: 'nao',
  ABSTENCAO: 'abstencao',
  ABSTENTION: 'abstencao',
  ABSTENÇÃO: 'abstencao',
};

const APP_VOTE_TO_API: Record<VoteChoice, string> = {
  sim: 'SIM',
  nao: 'NAO',
  abstencao: 'ABSTENCAO',
};

export function mapVoteChoiceFromApi(value?: string): VoteChoice | null {
  if (!value) return null;

  const normalized = value.toUpperCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
  return API_VOTE_TO_APP[normalized] ?? API_VOTE_TO_APP[value.toUpperCase()] ?? null;
}

export function mapVoteChoiceToApi(choice: VoteChoice): string {
  return APP_VOTE_TO_API[choice];
}

export function mapVoteOptionsFromApi(data: unknown): VoteOption[] {
  if (!Array.isArray(data) || data.length === 0) {
    return DEFAULT_VOTE_OPTIONS;
  }

  const options = data
    .map((item) => {
      const parsed = parseObject(valorVotoApiSchema, item);
      const rawValue = parsed.valor ?? parsed.value;
      const mapped = mapVoteChoiceFromApi(rawValue);

      if (!mapped) return null;

      return {
        value: mapped,
        label: parsed.label ?? parsed.nome ?? VOTE_CHOICE_LABELS[mapped],
      };
    })
    .filter((item): item is VoteOption => item !== null);

  return options.length > 0 ? options : DEFAULT_VOTE_OPTIONS;
}

function mapVotingStatus(raw?: string, payload?: Record<string, unknown>): 'aberta' | 'encerrada' {
  if (payload?.aberta === true) return 'aberta';
  if (payload?.encerrada === true) return 'encerrada';

  if (!raw) return 'encerrada';

  if (OPEN_VOTING_STATUSES.has(raw) || OPEN_VOTING_STATUSES.has(raw.toUpperCase())) {
    return 'aberta';
  }

  if (CLOSED_VOTING_STATUSES.has(raw) || CLOSED_VOTING_STATUSES.has(raw.toUpperCase())) {
    return 'encerrada';
  }

  return 'encerrada';
}

export function mapVotacaoToVoting(
  sessionId: string,
  pautaItemId: string,
  pautaTitle: string,
  data: unknown,
  options: VoteOption[] = DEFAULT_VOTE_OPTIONS,
): Voting | null {
  if (!data || (typeof data === 'object' && Object.keys(data as object).length === 0)) {
    return null;
  }

  const item = parseObject(votacaoApiSchema, data);
  const raw = item as Record<string, unknown>;
  const status = mapVotingStatus(item.status ?? item.situacao, raw);

  if (status === 'encerrada' && !item.id && !raw.aberta) {
    return null;
  }

  return {
    id: item.id ?? pautaItemId,
    sessionId,
    pautaItemId,
    title: item.titulo ?? item.title ?? pautaTitle,
    status,
    options,
  };
}

export function mapPresenca(
  data: unknown,
  sessionId: string,
  fallbackUserId?: string | null,
): Presence {
  const item = parseObject(presencaApiSchema, data);
  const raw = item as Record<string, unknown>;
  const parliamentarian = raw.parliamentarian as { id?: string } | null | undefined;
  const parlamentar = raw.parlamentar as { id?: string } | null | undefined;

  const userId =
    item.parliamentarianId ??
    item.parlamentarId ??
    item.userId ??
    parliamentarian?.id ??
    parlamentar?.id ??
    fallbackUserId ??
    '';

  const confirmedAt =
    item.registradoEm ??
    item.confirmedAt ??
    item.createdAt ??
    new Date().toISOString();

  return {
    sessionId: item.sessaoId ?? item.sessaoPlenariaId ?? item.sessionId ?? sessionId,
    userId,
    confirmedAt,
  };
}

function extractVoteValueFromApi(item: Record<string, unknown>): string | undefined {
  const votoField = item.voto;

  if (typeof votoField === 'string') {
    return votoField;
  }

  if (votoField && typeof votoField === 'object') {
    const nested = votoField as Record<string, unknown>;
    const nestedValue = nested.value ?? nested.valor;
    if (typeof nestedValue === 'string') {
      return nestedValue;
    }
  }

  const flat = item.valor ?? item.value ?? item.choice;
  return typeof flat === 'string' ? flat : undefined;
}

export function mapVoto(data: unknown, pautaItemId: string): Vote | null {
  const item = parseObject(votoApiSchema, data);
  const raw = item as Record<string, unknown>;
  const choice = mapVoteChoiceFromApi(extractVoteValueFromApi(raw));

  if (!choice) return null;

  return {
    pautaItemId,
    choice,
    votedAt: item.votedAt ?? item.createdAt ?? item.registradoEm ?? new Date().toISOString(),
  };
}

export function hasPresencaForParlamentar(
  presencas: unknown,
  parliamentarianId?: string | null,
): boolean {
  if (!parliamentarianId) return false;

  const list = Array.isArray(presencas)
    ? presencas
    : presencas && typeof presencas === 'object' && 'data' in presencas
      ? (presencas as { data: unknown }).data
      : [];

  if (!Array.isArray(list)) return false;

  return list.some((entry) => {
    const item = parseObject(presencaApiSchema, entry);
    const raw = item as Record<string, unknown>;
    const parliamentarian = raw.parliamentarian as { id?: string } | null | undefined;
    const parlamentar = raw.parlamentar as { id?: string } | null | undefined;
    const id =
      item.parliamentarianId ??
      item.parlamentarId ??
      item.userId ??
      parliamentarian?.id ??
      parlamentar?.id;

    if (id !== parliamentarianId) return false;

    if (item.presente === false) return false;

    const situacao = item.situacao;
    if (typeof situacao === 'string') {
      return situacao.toUpperCase() === 'PRESENTE';
    }

    if (situacao && typeof situacao === 'object') {
      const value = (situacao as Record<string, unknown>).value;
      if (typeof value === 'string') {
        return value.toUpperCase() === 'PRESENTE';
      }
    }

    return true;
  });
}

export function findMyVote(votos: unknown, parliamentarianId?: string | null, pautaItemId?: string): Vote | null {
  if (!parliamentarianId) return null;

  const list = Array.isArray(votos)
    ? votos
    : votos && typeof votos === 'object' && 'data' in votos
      ? (votos as { data: unknown }).data
      : [];

  if (!Array.isArray(list)) return null;

  const mine = list.find((entry) => {
    const item = parseObject(votoApiSchema, entry);
    const id = item.parliamentarianId ?? item.parlamentarId ?? item.userId;
    return id === parliamentarianId;
  });

  if (!mine || !pautaItemId) return null;

  return mapVoto(mine, pautaItemId);
}
