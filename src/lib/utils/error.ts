import { isAxiosError } from 'axios';
import type { AppError } from '@/types';

export function normalizeApiError(error: unknown): AppError {
  if (isAxiosError(error)) {
    const status = error.response?.status;
    const data = error.response?.data as { message?: string; code?: string } | undefined;

    return {
      message: data?.message ?? error.message ?? 'Erro inesperado',
      code: data?.code,
      status,
    };
  }

  if (error instanceof Error) {
    return { message: error.message };
  }

  return { message: 'Erro inesperado' };
}
