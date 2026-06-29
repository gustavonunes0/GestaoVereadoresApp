export const endpoints = {
  auth: {
    loginCamara: '/auth/login-camara',
    me: '/auth/me',
  },
  parlamentares: {
    myProfile: '/legislative/parlamentares/me/perfil',
  },
  sessoes: {
    list: '/legislative/sessoes-plenarias',
    byId: (id: string) => `/legislative/sessoes-plenarias/${id}`,
    situacoes: '/legislative/sessoes-plenarias/situacoes',
    pauta: (id: string) => `/legislative/sessoes-plenarias/${id}/pauta`,
    presencas: (id: string) => `/legislative/sessoes-plenarias/${id}/presencas`,
    minhaPresenca: (id: string) => `/legislative/sessoes-plenarias/${id}/minha-presenca`,
    presencaSituacoes: '/legislative/sessoes-plenarias/presenca/situacoes',
    votacao: (sessionId: string, pautaItemId: string) =>
      `/legislative/sessoes-plenarias/${sessionId}/pauta/${pautaItemId}/votacao`,
    votos: (sessionId: string, pautaItemId: string) =>
      `/legislative/sessoes-plenarias/${sessionId}/pauta/${pautaItemId}/votacao/votos`,
    votacaoResultado: (sessionId: string, pautaItemId: string) =>
      `/legislative/sessoes-plenarias/${sessionId}/pauta/${pautaItemId}/votacao/resultado`,
  },
  votacoes: {
    valoresVoto: '/legislative/votacoes/votos/valores',
  },
} as const;
