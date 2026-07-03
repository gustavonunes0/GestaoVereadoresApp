import { parseArray } from '@/lib/api/parse';
import { pautaItemApiSchema, sessaoPlenariaApiSchema } from '@/features/sessions/schemas/session.api.schema';

describe('session.api.schema', () => {
  it('aceita lista de sessões com pautaItens parcialmente preenchidos', () => {
    const sessions = parseArray(sessaoPlenariaApiSchema, [
      {
        id: 'sessao-1',
        dataInicio: '2026-03-01T19:00:00.000Z',
        statusSessao: 'ABERTA',
        tipo: { nome: 'Ordinária' },
        pautaItens: [
          {
            id: 'item-1',
            ordem: 1,
            materia: {
              ementa: 'Matéria sem tipo',
              numero: null,
              tipo: null,
              ano: null,
            },
          },
        ],
      },
    ]);

    expect(sessions).toHaveLength(1);
    expect(sessions[0].id).toBe('sessao-1');
  });

  it('aceita item de pauta com campos nulos', () => {
    const items = parseArray(pautaItemApiSchema, [
      {
        id: 'item-1',
        ordem: 1,
        fase: null,
        materia: {
          ementa: 'Matéria sem tipo',
          numero: null,
          tipo: null,
          ano: null,
        },
      },
    ]);

    expect(items).toHaveLength(1);
    expect(items[0].id).toBe('item-1');
  });
});
