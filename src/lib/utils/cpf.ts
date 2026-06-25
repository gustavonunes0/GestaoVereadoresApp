export function stripCpf(cpf: string): string {
  return cpf.replace(/\D/g, '');
}

export function formatCpf(value: string): string {
  const digits = stripCpf(value).slice(0, 11);

  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) {
    return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  }

  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

function calculateVerifierDigit(digits: number[], factor: number): number {
  const sum = digits.reduce((acc, digit, index) => acc + digit * (factor - index), 0);
  const remainder = (sum * 10) % 11;
  return remainder === 10 ? 0 : remainder;
}

export function isValidCpf(cpf: string): boolean {
  const digits = stripCpf(cpf);

  if (digits.length !== 11) return false;
  if (/^(\d)\1{10}$/.test(digits)) return false;

  const numbers = digits.split('').map(Number);
  const firstVerifier = calculateVerifierDigit(numbers.slice(0, 9), 10);
  const secondVerifier = calculateVerifierDigit(numbers.slice(0, 10), 11);

  return firstVerifier === numbers[9] && secondVerifier === numbers[10];
}
