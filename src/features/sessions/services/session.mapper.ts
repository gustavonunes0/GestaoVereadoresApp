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

function extractApiLabel(raw: unknown): string | undefined {
  if (typeof raw === 'string') return raw;

  if (raw && typeof raw === 'object') {
    const record = raw as Record<string, unknown>;
    for (const key of ['codigo', 'value', 'nome', 'label']) {
      const value = record[key];
      if (typeof value === 'string' && value.length > 0) {
        return value;
      }
    }
  }

  return undefined;
}

function mapSessionStatus(raw?: unknown): SessionStatus {
  const value = extractApiLabel(raw);
  if (!value) return 'agendada';

  const normalized = value.toUpperCase();

  if (OPEN_SESSION_STATUSES.has(value) || OPEN_SESSION_STATUSES.has(normalized)) {
    return 'em_andamento';
  }

  if (CLOSED_SESSION_STATUSES.has(value) || CLOSED_SESSION_STATUSES.has(normalized)) {
    return 'encerrada';
  }

  return 'agendada';
}

function mapSessionTitle(item: Record<string, unknown>): string {
  const tipo = item.tipo as { label?: string; nome?: string } | undefined;
  const sessaoLegislativa = item.sessaoLegislativa as { numero?: number } | undefined;
  const tipoLabel = tipo?.label ?? tipo?.nome;

  if (tipoLabel && sessaoLegislativa?.numero != null) {
    return `${tipoLabel} nº ${sessaoLegislativa.numero}`;
  }

  if (tipoLabel) return tipoLabel;

  if (typeof item.titulo === 'string') return item.titulo;
  if (typeof item.title === 'string') return item.title;
  if (typeof item.numero === 'string') return `Sessão ${item.numero}`;

  return 'Sessão plenária';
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

  const statusRaw =
    item.situacao ?? item.statusSessao ?? item.workflow?.status ?? item.status;

  return {
    id: item.id,
    title: mapSessionTitle(raw),
    date: mapSessionDate(raw),
    status: mapSessionStatus(statusRaw),
    description: item.descricao ?? item.description ?? item.mensagem ?? undefined,
  };
}

export function mapSessaoToSessionDetail(data: unknown, pauta: PautaItem[] = []): SessionDetail {
  const session = mapSessaoToSession(data);
  const item = parseObject(sessaoPlenariaApiSchema, data);

  return {
    ...session,
    agenda: pauta.map((p) => p.title),
    pauta,
    presentCount: item.presentCount ?? item.totalPresentes ?? item.quorumPresente ?? undefined,
  };
}

export function mapPautaItem(data: unknown): PautaItem {
  const item = parseObject(pautaItemApiSchema, data);

  const materia = item.materia;
  const materiaSigla = materia?.tipo?.sigla ?? materia?.tipo?.nome;
  const materiaNumero = materia?.numero;
  const materiaTitle =
    item.titulo ??
    item.title ??
    materia?.titulo ??
    materia?.title ??
    (materiaSigla && materiaNumero != null
      ? `${materiaSigla} ${materiaNumero}/${materia?.ano?.valor ?? ''}`.trim()
      : undefined) ??
    materia?.ementa;

  return {
    id: item.id,
    title: materiaTitle ?? 'Item de pauta',
    description: item.descricao ?? item.description ?? materia?.ementa,
    order: item.ordem ?? item.order,
    phase: extractApiLabel(item.fase ?? item.phase),
    status: extractApiLabel(item.situacao) ?? item.status,
  };
}
