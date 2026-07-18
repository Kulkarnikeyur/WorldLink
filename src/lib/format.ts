import type { WorldKind } from '../types/domain';

export const KIND_LABEL: Record<WorldKind, string> = {
  jurisdiction: 'Jurisdiction',
  institution: 'Institution',
  department: 'Department',
};

export const KIND_ACCENT: Record<WorldKind, string> = {
  jurisdiction: 'text-gold border-gold/40',
  institution: 'text-eu border-eu/40',
  department: 'text-saffron border-saffron/40',
};

export function relativeTime(iso: string): string {
  if (!iso) return '—';
  const then = new Date(iso).getTime();
  const now = Date.now();
  const diffMin = Math.round((now - then) / 60000);
  if (Math.abs(diffMin) < 60) return `${diffMin}m ago`;
  const diffHr = Math.round(diffMin / 60);
  if (Math.abs(diffHr) < 24) return `${diffHr}h ago`;
  const diffDay = Math.round(diffHr / 24);
  return `${diffDay}d ago`;
}

export function initials(name: string): string {
  return name.split(' ').map(p => p[0]).slice(0, 2).join('').toUpperCase();
}
