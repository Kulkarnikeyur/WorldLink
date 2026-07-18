import type { LucideIcon } from 'lucide-react';

export default function StatCard({
  label, value, sub, icon: Icon,
}: { label: string; value: string | number; sub?: string; icon: LucideIcon }) {
  return (
    <div className="rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-5">
      <div className="flex items-center justify-between mb-3">
        <p className="text-[11px] font-mono uppercase tracking-wide text-ink/50 dark:text-paper/50">{label}</p>
        <Icon size={15} className="text-gold" />
      </div>
      <p className="font-display text-3xl text-ink dark:text-paper">{value}</p>
      {sub && <p className="text-xs text-ink/50 dark:text-paper/50 mt-1">{sub}</p>}
    </div>
  );
}
