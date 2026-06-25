import { isValidCpf, formatCpf, stripCpf } from '@/lib/utils/cpf';

describe('cpf', () => {
  it('rejeita CPF com todos os dígitos iguais', () => {
    expect(isValidCpf('111.111.111-11')).toBe(false);
  });

  it('aceita CPF válido de teste', () => {
    expect(isValidCpf('074.159.143-09')).toBe(true);
  });

  it('formata CPF corretamente', () => {
    expect(formatCpf('07415914309')).toBe('074.159.143-09');
    expect(stripCpf('074.159.143-09')).toBe('07415914309');
  });
});
