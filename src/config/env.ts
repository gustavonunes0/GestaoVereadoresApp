import { z } from 'zod';
import Constants from 'expo-constants';

const envSchema = z.object({
  EXPO_PUBLIC_API_URL: z.string().url().default('http://localhost:3000/api'),
  EXPO_PUBLIC_USE_MOCKS: z
    .enum(['true', 'false'])
    .default('true')
    .transform((value) => value === 'true'),
});

const parsed = envSchema.safeParse({
  EXPO_PUBLIC_API_URL:
    process.env.EXPO_PUBLIC_API_URL ??
    (Constants.expoConfig?.extra?.apiUrl as string | undefined),
  EXPO_PUBLIC_USE_MOCKS:
    process.env.EXPO_PUBLIC_USE_MOCKS ??
    (Constants.expoConfig?.extra?.useMocks as string | undefined),
});

if (!parsed.success) {
  console.error('❌ Variáveis de ambiente inválidas:', parsed.error.flatten().fieldErrors);
  throw new Error('Configuração de ambiente inválida');
}

export const env = {
  EXPO_PUBLIC_API_URL: parsed.data.EXPO_PUBLIC_API_URL,
  USE_MOCKS: parsed.data.EXPO_PUBLIC_USE_MOCKS,
};
