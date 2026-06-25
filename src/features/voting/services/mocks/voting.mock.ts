import type { Presence, Vote, VoteChoice, Voting } from '@/features/voting/schemas/voting.schema';
import { DEFAULT_VOTE_OPTIONS } from '@/features/voting/schemas/voting.schema';
import { mockUser } from '@/features/auth/services/mocks/auth.mock';
import { sleep } from '@/lib/utils/sleep';

const ACTIVE_SESSION_ID = 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22';
const ACTIVE_PAUTA_ITEM_ID = 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66';
const VOTING_OPEN_DELAY_MS = 8000;

const sessionPollingStart = new Map<string, number>();
const presenceBySession = new Map<string, Presence>();
const votesByPautaItem = new Map<string, Vote>();

const mockActiveVoting: Voting = {
  id: ACTIVE_PAUTA_ITEM_ID,
  sessionId: ACTIVE_SESSION_ID,
  pautaItemId: ACTIVE_PAUTA_ITEM_ID,
  title: 'Projeto de Lei nº 123/2026 — Iluminação pública',
  status: 'aberta',
  options: DEFAULT_VOTE_OPTIONS,
};

export async function mockConfirmPresence(sessionId: string): Promise<Presence> {
  await sleep(400);

  const presence: Presence = {
    sessionId,
    userId: mockUser.id,
    confirmedAt: new Date().toISOString(),
  };

  presenceBySession.set(sessionId, presence);
  return presence;
}

export async function mockGetPresenceStatus(sessionId: string): Promise<boolean> {
  await sleep(200);
  return presenceBySession.has(sessionId);
}

export async function mockGetActiveVoting(sessionId: string): Promise<Voting | null> {
  await sleep(400);

  if (sessionId !== ACTIVE_SESSION_ID) {
    return null;
  }

  if (!sessionPollingStart.has(sessionId)) {
    sessionPollingStart.set(sessionId, Date.now());
  }

  const elapsed = Date.now() - sessionPollingStart.get(sessionId)!;

  if (elapsed < VOTING_OPEN_DELAY_MS) {
    return null;
  }

  const existingVote = votesByPautaItem.get(ACTIVE_PAUTA_ITEM_ID);
  if (existingVote) {
    return { ...mockActiveVoting, status: 'encerrada' };
  }

  return mockActiveVoting;
}

export async function mockVote(pautaItemId: string, choice: VoteChoice): Promise<Vote> {
  await sleep(400);

  if (votesByPautaItem.has(pautaItemId)) {
    throw { message: 'Você já registrou seu voto nesta votação', status: 409 };
  }

  const vote: Vote = {
    pautaItemId,
    choice,
    votedAt: new Date().toISOString(),
  };

  votesByPautaItem.set(pautaItemId, vote);
  return vote;
}

export async function mockGetVote(pautaItemId: string): Promise<Vote | null> {
  await sleep(200);
  return votesByPautaItem.get(pautaItemId) ?? null;
}
