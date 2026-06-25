import type { Session, SessionDetail } from '@/features/sessions/schemas/session.schema';
import { sleep } from '@/lib/utils/sleep';

const now = new Date();
const tomorrow = new Date(now);
tomorrow.setDate(tomorrow.getDate() + 1);
const lastWeek = new Date(now);
lastWeek.setDate(lastWeek.getDate() - 7);

export const mockSessions: Session[] = [
  {
    id: 'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22',
    title: 'Sessão Ordinária — Março 2026',
    date: now.toISOString(),
    status: 'em_andamento',
    description: 'Discussão e votação de projetos de lei em pauta.',
  },
  {
    id: 'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33',
    title: 'Sessão Extraordinária — Orçamento',
    date: tomorrow.toISOString(),
    status: 'agendada',
    description: 'Análise do projeto de lei orçamentária anual.',
  },
  {
    id: 'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44',
    title: 'Sessão Ordinária — Fevereiro 2026',
    date: lastWeek.toISOString(),
    status: 'encerrada',
    description: 'Sessão encerrada com todas as pautas votadas.',
  },
  {
    id: 'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55',
    title: 'Audiência Pública — Mobilidade Urbana',
    date: tomorrow.toISOString(),
    status: 'agendada',
    description: 'Debate público sobre transporte e mobilidade na cidade.',
  },
];

export const mockSessionDetails: Record<string, SessionDetail> = {
  'b1eebc99-9c0b-4ef8-bb6d-6bb9bd380a22': {
    ...mockSessions[0],
    pauta: [
      { id: 'pauta-1', title: 'Leitura da ata da sessão anterior', order: 1 },
      {
        id: 'f5eebc99-9c0b-4ef8-bb6d-6bb9bd380a66',
        title: 'Projeto de Lei nº 123/2026 — Iluminação pública',
        order: 2,
      },
      { id: 'pauta-3', title: 'Projeto de Lei nº 456/2026 — Coleta seletiva', order: 3 },
      { id: 'pauta-4', title: 'Expediente diversos', order: 4 },
    ],
    agenda: [
      'Leitura da ata da sessão anterior',
      'Projeto de Lei nº 123/2026 — Iluminação pública',
      'Projeto de Lei nº 456/2026 — Coleta seletiva',
      'Expediente diversos',
    ],
    presentCount: 12,
  },
  'c2eebc99-9c0b-4ef8-bb6d-6bb9bd380a33': {
    ...mockSessions[1],
    agenda: ['Projeto de Lei Orçamentária Anual 2026'],
    presentCount: 0,
  },
  'd3eebc99-9c0b-4ef8-bb6d-6bb9bd380a44': {
    ...mockSessions[2],
    agenda: ['Encerramento da sessão ordinária de fevereiro'],
    presentCount: 15,
  },
  'e4eebc99-9c0b-4ef8-bb6d-6bb9bd380a55': {
    ...mockSessions[3],
    agenda: ['Apresentação do plano de mobilidade urbana', 'Debates com a população'],
    presentCount: 0,
  },
};

export async function mockListSessions(): Promise<Session[]> {
  await sleep(400);
  return mockSessions;
}

export async function mockGetSessionById(id: string): Promise<SessionDetail> {
  await sleep(400);
  const session = mockSessionDetails[id];

  if (!session) {
    throw { message: 'Sessão não encontrada', status: 404 };
  }

  return session;
}
