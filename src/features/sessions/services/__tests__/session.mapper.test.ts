import { mapPautaItem, mapSessaoToSessionDetail } from '@/features/sessions/services/session.mapper';

describe('session.mapper', () => {
  it('mapeia item de matéria da pauta', () => {
    const item = mapPautaItem({
      id: 'item-1',
      ordem: 1,
      categoria: 'MATERIA',
      materia: {
        ementa: 'Institui programa de iluminação pública',
        numero: 123,
        tipo: { sigla: 'PL' },
        ano: { valor: 2026 },
      },
    });

    expect(item.title).toBe('PL nº 123/2026');
    expect(item.description).toBe('Institui programa de iluminação pública');
    expect(item.order).toBe(1);
  });

  it('aceita materia com tipo e ano nulos vindos da API', () => {
    const item = mapPautaItem({
      id: 'item-1',
      ordem: 1,
      categoria: 'MATERIA',
      materia: {
        ementa: 'Matéria sem tipo cadastrado',
        numero: null,
        tipo: null,
        ano: null,
      },
    });

    expect(item.title).toBe('Matéria');
    expect(item.description).toBe('Matéria sem tipo cadastrado');
  });

  it('usa pautaItens da sessão quando a lista dedicada vem vazia', () => {
    const detail = mapSessaoToSessionDetail(
      {
        id: 'sessao-1',
        dataInicio: '2026-03-01T19:00:00.000Z',
        statusSessao: 'ABERTA',
        tipo: { nome: 'Ordinária' },
        sessaoLegislativa: { numero: 12 },
        pautaItens: [
          {
            id: 'item-1',
            ordem: 1,
            categoria: 'AVISO',
            aviso: {
              titulo: 'Leitura da ata',
              descricao: 'Ata da sessão anterior',
            },
          },
        ],
      },
      [],
    );

    expect(detail.pauta).toHaveLength(1);
    expect(detail.pauta?.[0].title).toBe('Leitura da ata');
    expect(detail.pauta?.[0].description).toBe('Ata da sessão anterior');
  });
});
