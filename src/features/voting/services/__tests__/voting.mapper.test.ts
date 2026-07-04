import {
  mapVoteChoiceFromApi,
  mapVoteChoiceToApi,
  mapVoto,
} from '@/features/voting/services/voting.mapper';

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

  it('mapeia voto da API com objeto aninhado voto.value', () => {
    expect(
      mapVoto(
        {
          id: 'v1',
          parliamentarianId: 'p1',
          voto: { value: 'SIM', label: 'Sim' },
        },
        'pauta-1',
      ),
    ).toEqual(
      expect.objectContaining({
        pautaItemId: 'pauta-1',
        choice: 'sim',
      }),
    );
  });
});
