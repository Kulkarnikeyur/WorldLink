import { ArrowRight } from 'lucide-react';
import type { Transaction } from '../../types/domain';
import { getAgent, getLocker, getGateway } from '../../lib/repo';
import { relativeTime } from '../../lib/format';
import StatusBadge from '../ui/StatusBadge';

export default function TransactionRow({ tx }: { tx: Transaction }) {
  const from = getAgent(tx.fromAgentId);
  const to = getAgent(tx.toAgentId);
  const locker = getLocker(tx.lockerId);
  const gws = tx.gatewayIds.map(getGateway).filter(Boolean);

  return (
    <div className="grid grid-cols-[1fr_auto] gap-4 rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-4">
      <div className="min-w-0">
        <div className="flex items-center gap-2 text-sm font-medium text-ink dark:text-paper">
          <span className="truncate">{from?.name}</span>
          <ArrowRight size={13} className="text-gold shrink-0" />
          <span className="truncate">{to?.name}</span>
        </div>
        <p className="text-xs text-ink/60 dark:text-paper/60 mt-1">{tx.purpose} · via {locker?.name}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-2 text-[11px] font-mono text-ink/50 dark:text-paper/50">
          <span>{gws.map(g => g!.name.split(' ')[0]).join(' → ')}</span>
          <span>{relativeTime(tx.timestamp)}</span>
          <span className="text-gold">{tx.hash}</span>
        </div>
        {tx.dataShared.length > 0 && (
          <p className="text-[11px] text-ink/50 dark:text-paper/50 mt-1">Shared: {tx.dataShared.join(', ')}</p>
        )}
      </div>
      <div className="flex items-start">
        <StatusBadge status={tx.status} />
      </div>
    </div>
  );
}
