export const placeholderImg =
  'https://images.pexels.com/photos/4144923/pexels-photo-4144923.jpeg?auto=compress&cs=tinysrgb&w=1200';

export function safeParseImages(raw: unknown): string[] {
  const isNonEmptyStr = (v: unknown): v is string => typeof v === 'string' && v.trim().length > 0;

  if (Array.isArray(raw)) return raw.filter(isNonEmptyStr);

  if (typeof raw === 'string') {
    const s = raw.trim();
    try {
      const parsed = JSON.parse(s);
      if (Array.isArray(parsed)) return parsed.filter(isNonEmptyStr);
      if (isNonEmptyStr(parsed)) return [parsed];
    } catch {
      if (isNonEmptyStr(s)) return [s];
    }
  }

  return [];
}
