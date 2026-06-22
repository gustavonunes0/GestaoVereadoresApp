import { apiClient } from '@/lib/api/client';
import {
  authResponseSchema,
  userSchema,
  type LoginInput,
  type RegisterInput,
  type AuthResponse,
  type User,
} from '@/features/auth/schemas/auth.schema';

export const authService = {
  async login(input: LoginInput): Promise<AuthResponse> {
    const { data } = await apiClient.post('/auth/login', input);
    return authResponseSchema.parse(data);
  },

  async register(input: RegisterInput): Promise<AuthResponse> {
    const { name, email, password } = input;
    const { data } = await apiClient.post('/auth/register', { name, email, password });
    return authResponseSchema.parse(data);
  },

  async getProfile(): Promise<User> {
    const { data } = await apiClient.get('/auth/me');
    return userSchema.parse(data);
  },
};
