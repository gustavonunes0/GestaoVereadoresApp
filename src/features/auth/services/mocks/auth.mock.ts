import type { User, AuthResponse } from '@/features/auth/schemas/auth.schema';
import { sleep } from '@/lib/utils/sleep';

export const MOCK_CPF = '07415914309';
export const MOCK_PASSWORD = '12345678';

export const mockUser: User = {
  id: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  parliamentarianId: 'a0eebc99-9c0b-4ef8-bb6d-6bb9bd380a11',
  name: 'João Silva',
  cpf: MOCK_CPF,
  party: 'Partido Democrático',
  role: 'Vereador',
};

export async function mockLogin(cpf: string, password: string): Promise<AuthResponse> {
  await sleep(400);

  if (cpf !== MOCK_CPF || password !== MOCK_PASSWORD) {
    throw { message: 'CPF ou senha inválidos', status: 401 };
  }

  return {
    token: 'mock-jwt-token-vereador',
    user: mockUser,
  };
}
