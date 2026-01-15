export function getDir(p: string): string {
  if (!p) return '/';
  const normalized = p.replace(/\\/g, '/');
  const lastSlash = normalized.lastIndexOf('/');
  if (lastSlash <= 0) return '/';
  return normalized.slice(0, lastSlash);
}

export function getFileNameFromPath(path: string): string {
  return path.split('/').pop() || '';
}
