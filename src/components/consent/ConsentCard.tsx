import { useState } from 'react';
import type { Consent } from '../../types/domain';
import { getAgent, getLocker } from '../../lib/repo';
import StatusBadge from '../ui/StatusBadge';

export default function ConsentCard({ consent, onRevoke }: { consent: Consent; onRevoke?: (id: string) => void }) {
  const [status, setStatus] = useState(consent.status);
  const grantor = getAgent(consent.grantedByAgentId);
  const grantee = getAgent(consent.grantedToAgentId);
  const locker = getLocker(consent.lockerId);

  return (
    <div className="rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-5 tick-corners text-gold">
      <div className="text-ink dark:text-paper">
        <div className="flex items-start justify-between mb-3">
          <div>
            <p className="text-xs font-mono text-ink/50 dark:text-paper/50">{locker?.name}</p>
            <h3 className="font-display text-base">
              {grantor?.name} → {grantee?.name}
            </h3>
          </div>
          <StatusBadge status={status} />
        </div>

        <p className="text-sm text-ink/70 dark:text-paper/70 mb-3">{consent.purpose}</p>

        <div className="grid grid-cols-2 gap-3 text-xs mb-3">
          <div>
            <p className="text-ink/50 dark:text-paper/50 font-mono uppercase text-[10px] mb-1">Data scope</p>
            <ul className="space-y-0.5">
              {consent.dataScope.length === 0 ? <li className="text-ink/40">—</li> : consent.dataScope.map(d => <li key={d}>· {d}</li>)}
            </ul>
          </div>
          <div>
            <p className="text-ink/50 dark:text-paper/50 font-mono uppercase text-[10px] mb-1">Conditions</p>
            <ul className="space-y-0.5">
              {consent.conditions.map(c => <li key={c}>· {c}</li>)}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-ink-line/10 dark:border-paper-line/10 text-[11px] font-mono text-ink/50 dark:text-paper/50">
          <span>{consent.duration}</span>
          {status === 'Active' && (
            <button
              onClick={() => { setStatus('Revoked'); onRevoke?.(consent.id); }}
              className="text-signal-stop border border-signal-stop/40 rounded px-2 py-1 hover:bg-signal-stop hover:text-paper transition-colors"
            >
              Revoke
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
