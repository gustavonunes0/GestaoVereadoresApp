export const APP_NAME = 'CâmaraGest';
export const APP_TAGLINE = 'Gestão Inteligente para Câmaras de Vereadores';

export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'access_token',
  REFRESH_TOKEN: 'refresh_token',
} as const;

export const QUERY_STALE_TIME = 1000 * 60 * 5; // 5 minutos
export const QUERY_GC_TIME = 1000 * 60 * 30; // 30 minutos
