import { normalizeApiError } from '@/lib/utils/error';

describe('normalizeApiError', () => {
  it('deve normalizar Error genérico', () => {
    const result = normalizeApiError(new Error('Falha de teste'));
    expect(result.message).toBe('Falha de teste');
  });

  it('deve normalizar erro desconhecido', () => {
    const result = normalizeApiError('erro');
    expect(result.message).toBe('Erro inesperado');
  });
});
