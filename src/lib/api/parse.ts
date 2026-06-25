import { z } from 'zod';

export function parseArray<T>(schema: z.ZodType<T>, data: unknown): T[] {
  const arraySchema = z.array(schema);
  const parsed = arraySchema.safeParse(data);

  if (parsed.success) {
    return parsed.data;
  }

  if (data && typeof data === 'object' && 'data' in data) {
    const nested = arraySchema.safeParse((data as { data: unknown }).data);
    if (nested.success) {
      return nested.data;
    }
  }

  if (data && typeof data === 'object' && 'items' in data) {
    const nested = arraySchema.safeParse((data as { items: unknown }).items);
    if (nested.success) {
      return nested.data;
    }
  }

  throw parsed.error;
}

export function parseObject<T>(schema: z.ZodType<T>, data: unknown): T {
  const parsed = schema.safeParse(data);

  if (parsed.success) {
    return parsed.data;
  }

  if (data && typeof data === 'object' && 'data' in data) {
    const nested = schema.safeParse((data as { data: unknown }).data);
    if (nested.success) {
      return nested.data;
    }
  }

  throw parsed.error;
}

export function pickString(record: Record<string, unknown>, keys: string[]): string | undefined {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'string' && value.length > 0) {
      return value;
    }
  }

  return undefined;
}

export function pickNumber(record: Record<string, unknown>, keys: string[]): number | undefined {
  for (const key of keys) {
    const value = record[key];
    if (typeof value === 'number') {
      return value;
    }
  }

  return undefined;
}
