import { apiClient } from '@/lib/api/client';
import { endpoints } from '@/lib/api/endpoints';
import { env } from '@/config/env';
import { stripCpf } from '@/lib/utils/cpf';
import {
  authResponseSchema,
  type LoginInput,
  type AuthResponse,
  type User,
} from '@/features/auth/schemas/auth.schema';
import { mockLogin } from '@/features/auth/services/mocks/auth.mock';
import { sleep } from '@/lib/utils/sleep';
import {
  mapAuthResponse,
  mapParlamentarProfileToUser,
} from '@/features/auth/services/auth.mapper';

async function fetchProfileWithToken(token: string): Promise<User> {
  const [{ data: profileData }, { data: meData }] = await Promise.all([
    apiClient.get(endpoints.parlamentares.myProfile, {
      headers: { Authorization: `Bearer ${token}` },
    }),
    apiClient.get(endpoints.auth.me, {
      headers: { Authorization: `Bearer ${token}` },
    }),
  ]);

  return mapParlamentarProfileToUser(profileData, meData);
}

export const authService = {
  async login(input: LoginInput): Promise<AuthResponse> {
    const cpf = stripCpf(input.cpf);

    if (env.USE_MOCKS) {
      return mockLogin(cpf, input.password);
    }

    const { data: loginData } = await apiClient.post(endpoints.auth.loginCamara, {
      cpf,
      password: input.password,
    });

    const mapped = mapAuthResponse(loginData);
    const profile = await fetchProfileWithToken(mapped.token);
    const auth = { token: mapped.token, user: profile };

    return authResponseSchema.parse(auth);
  },

  async getProfile(): Promise<User> {
    if (env.USE_MOCKS) {
      await sleep(200);
      const { mockUser } = await import('@/features/auth/services/mocks/auth.mock');
      return mockUser;
    }

    const [{ data: profileData }, { data: meData }] = await Promise.all([
      apiClient.get(endpoints.parlamentares.myProfile),
      apiClient.get(endpoints.auth.me),
    ]);

    return mapParlamentarProfileToUser(profileData, meData);
  },
};
