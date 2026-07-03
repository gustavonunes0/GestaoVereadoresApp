import { z } from 'zod';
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

type PautaReferencia = {
  titulo?: string;
  title?: string;
  descricao?: string;
  ementa?: string | null;
  numero?: number | string | null;
  tipo?: { sigla?: string | null; nome?: string };
  ano?: number | { valor?: number };
};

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

function resolveAnoValor(ano?: PautaReferencia['ano']): number | undefined {
  if (typeof ano === 'number') return ano;
  return ano?.valor;
}

function referenciaRotulo(ref: PautaReferencia | null | undefined, fallback: string): string {
  if (!ref) return fallback;

  const base = ref.tipo?.sigla ?? ref.tipo?.nome ?? ref.titulo ?? ref.title ?? fallback;
  const anoVal = resolveAnoValor(ref.ano);

  if (ref.numero != null && ref.numero !== '') {
    return `${base} nº ${ref.numero}/${anoVal ?? '?'}`;
  }

  return base;
}

function pautaMateriaRotulo(materia: PautaReferencia): string {
  const sigla = materia.tipo?.sigla ?? materia.tipo?.nome ?? 'Matéria';
  const anoVal = resolveAnoValor(materia.ano);

  if (materia.numero != null && materia.numero !== '') {
    return `${sigla} nº ${materia.numero}/${anoVal ?? '?'}`;
  }

  return sigla;
}

function resolvePautaCategoria(item: z.infer<typeof pautaItemApiSchema>): string {
  if (item.categoria) return item.categoria.toUpperCase();
  if (item.aviso) return 'AVISO';
  if (item.comissao) return 'COMISSAO';
  if (item.ato) return 'ATO';
  if (item.norma) return 'NORMA';
  return 'MATERIA';
}

function mapPautaItemTitle(item: z.infer<typeof pautaItemApiSchema>): string {
  if (item.titulo) return item.titulo;
  if (item.title) return item.title;

  switch (resolvePautaCategoria(item)) {
    case 'ATO':
      return referenciaRotulo(item.ato, 'Ato administrativo');
    case 'NORMA':
      return referenciaRotulo(item.norma, 'Norma jurídica');
    case 'AVISO':
      return item.aviso?.titulo ?? referenciaRotulo(item.aviso, 'Aviso');
    case 'COMISSAO': {
      const comissao = item.comissao?.tipo?.nome ?? item.comissao?.titulo ?? 'Comissão';
      const materia = item.materia ? pautaMateriaRotulo(item.materia) : 'matéria';
      return `Parecer ${comissao} — ${materia}`;
    }
    case 'MATERIA':
    default:
      return item.materia ? pautaMateriaRotulo(item.materia) : 'Item de pauta';
  }
}

function mapPautaItemDescription(item: z.infer<typeof pautaItemApiSchema>): string | undefined {
  if (item.descricao) return item.descricao;
  if (item.description) return item.description;

  switch (resolvePautaCategoria(item)) {
    case 'ATO':
      return item.ato?.descricao ?? item.ato?.ementa ?? item.ato?.titulo ?? undefined;
    case 'NORMA':
      return item.norma?.titulo ?? item.norma?.ementa ?? item.norma?.descricao ?? undefined;
    case 'AVISO':
      return item.aviso?.descricao ?? undefined;
    case 'COMISSAO':
      return item.materia?.ementa ?? item.comissao?.descricao ?? undefined;
    case 'MATERIA':
    default:
      return item.materia?.ementa ?? undefined;
  }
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

export function mapPautaItem(data: unknown): PautaItem {
  const item = parseObject(pautaItemApiSchema, data);

  return {
    id: item.id,
    title: mapPautaItemTitle(item),
    description: mapPautaItemDescription(item),
    order: item.ordem ?? item.order ?? undefined,
    phase: extractApiLabel(item.fase ?? item.phase),
    status: extractApiLabel(item.situacao) ?? item.status,
  };
}

function mapEmbeddedPautaItens(items: unknown[] | undefined): PautaItem[] {
  if (!items?.length) return [];

  return items
    .map((item) => {
      try {
        return mapPautaItem(item);
      } catch {
        return null;
      }
    })
    .filter((item): item is PautaItem => item != null)
    .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export function mapSessaoToSessionDetail(data: unknown, pauta: PautaItem[] = []): SessionDetail {
  const session = mapSessaoToSession(data);
  const item = parseObject(sessaoPlenariaApiSchema, data);
  const resolvedPauta = pauta.length > 0 ? pauta : mapEmbeddedPautaItens(item.pautaItens);

  return {
    ...session,
    agenda: resolvedPauta.map((p) => p.title),
    pauta: resolvedPauta,
    presentCount: item.presentCount ?? item.totalPresentes ?? item.quorumPresente ?? undefined,
  };
}
