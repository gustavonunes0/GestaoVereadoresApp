import { mapVoteChoiceFromApi, mapVoteChoiceToApi } from '@/features/voting/services/voting.mapper';
import type { VoteChoice } from '@/features/voting/schemas/voting.schema';

describe('voting.mapper', () => {
  it('mapeia valores de voto da API', () => {
    expect(mapVoteChoiceFromApi('SIM')).toBe('sim');
    expect(mapVoteChoiceFromApi('NAO')).toBe('nao');
    expect(mapVoteChoiceFromApi('ABSTENCAO')).toBe('abstencao');
  });

  it('mapeia voto do app para API', () => {
    expect(mapVoteChoiceToApi('sim')).toBe('SIM');
    expect(mapVoteChoiceToApi('nao')).toBe('NAO');
    expect(mapVoteChoiceToApi('abstencao')).toBe('ABSTENCAO');
  });
});
