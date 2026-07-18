import { GraduationCap, HeartPulse, Fingerprint, Briefcase, Landmark, Radio } from 'lucide-react';
import type { Locker, LockerType } from '../../types/domain';

const ICONS: Record<LockerType, typeof GraduationCap> = {
  Education: GraduationCap,
  Health: HeartPulse,
  Identity: Fingerprint,
  Employment: Briefcase,
  Financial: Landmark,
};

export default function LockerCard({ locker, onOpen }: { locker: Locker; onOpen?: () => void }) {
  const Icon = ICONS[locker.type];
  return (
    <div className="flex items-center justify-between gap-3 rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-4">
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded border border-gold/40 text-gold">
          <Icon size={16} />
        </div>
        <div className="min-w-0">
          <p className="text-sm font-medium text-ink dark:text-paper">{locker.name}</p>
          <p className="text-xs text-ink/60 dark:text-paper/60 truncate">{locker.description}</p>
          <p className="text-[11px] font-mono text-ink/40 dark:text-paper/40 mt-0.5">{locker.recordCount} records</p>
        </div>
      </div>
      <div className="flex flex-col items-end gap-2 shrink-0">
        {locker.hasEndpoint && (
          <span className="flex items-center gap-1 text-[10px] font-mono uppercase text-eu border border-eu/40 rounded-full px-2 py-0.5">
            <Radio size={10} /> endpoint
          </span>
        )}
        <button
          onClick={onOpen}
          className="text-xs font-mono uppercase tracking-wide text-indigo dark:text-gold border border-indigo/30 dark:border-gold/40 rounded px-2.5 py-1 hover:bg-indigo hover:text-paper dark:hover:bg-gold dark:hover:text-ink transition-colors"
        >
          Open
        </button>
      </div>
    </div>
  );
}
