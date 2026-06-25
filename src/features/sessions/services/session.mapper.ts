import { parseObject } from '@/lib/api/parse';
import { sessaoPlenariaApiSchema, pautaItemApiSchema } from '@/features/sessions/schemas/session.api.schema';
import type {
  Session,
  SessionDetail,
  SessionStatus,
  PautaItem,
} from '@/features/sessions/schemas/session.schema';

const OPEN_SESSION_STATUSES = new Set([
  'EM_ANDAMENTO',
  'ABERTA',
  'INICIADA',
  'em_andamento',
  'aberta',
  'iniciada',
]);

const CLOSED_SESSION_STATUSES = new Set([
  'ENCERRADA',
  'FINALIZADA',
  'CANCELADA',
  'encerrada',
  'finalizada',
  'cancelada',
]);

function mapSessionStatus(raw?: string): SessionStatus {
  if (!raw) return 'agendada';

  const normalized = raw.toUpperCase();

  if (OPEN_SESSION_STATUSES.has(raw) || OPEN_SESSION_STATUSES.has(normalized)) {
    return 'em_andamento';
  }

  if (CLOSED_SESSION_STATUSES.has(raw) || CLOSED_SESSION_STATUSES.has(normalized)) {
    return 'encerrada';
  }

  return 'agendada';
}

function mapSessionDate(raw: Record<string, unknown>): string {
  const date =
    (typeof raw.dataInicio === 'string' && raw.dataInicio) ||
    (typeof raw.data === 'string' && raw.data) ||
    (typeof raw.scheduledAt === 'string' && raw.scheduledAt);

  if (date) {
    const parsed = new Date(date);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.toISOString();
    }
  }

  return new Date().toISOString();
}

export function mapSessaoToSession(data: unknown): Session {
  const item = parseObject(sessaoPlenariaApiSchema, data);
  const raw = item as Record<string, unknown>;

  return {
    id: item.id,
    title:
      item.titulo ??
      item.title ??
      (typeof raw.numero === 'string' ? `Sessão ${raw.numero}` : 'Sessão plenária'),
    date: mapSessionDate(raw),
    status: mapSessionStatus(item.situacao ?? item.status),
    description: item.descricao ?? item.description ?? item.mensagem,
  };
}

export function mapSessaoToSessionDetail(data: unknown, pauta: PautaItem[] = []): SessionDetail {
  const session = mapSessaoToSession(data);
  const item = parseObject(sessaoPlenariaApiSchema, data);

  return {
    ...session,
    agenda: pauta.map((p) => p.title),
    pauta,
    presentCount: item.presentCount ?? item.totalPresentes,
  };
}

export function mapPautaItem(data: unknown): PautaItem {
  const item = parseObject(pautaItemApiSchema, data);

  const materiaTitle = item.materia?.titulo ?? item.materia?.title ?? item.materia?.ementa;

  return {
    id: item.id,
    title: item.titulo ?? item.title ?? materiaTitle ?? 'Item de pauta',
    description: item.descricao ?? item.description,
    order: item.ordem ?? item.order,
    phase: item.fase ?? item.phase,
    status: item.situacao ?? item.status,
  };
}
