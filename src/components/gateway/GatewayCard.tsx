import { Radio } from 'lucide-react';
import type { Gateway } from '../../types/domain';
import { getWorld } from '../../lib/repo';
import StatusBadge from '../ui/StatusBadge';

export default function GatewayCard({ gateway }: { gateway: Gateway }) {
  const world = getWorld(gateway.worldId);
  return (
    <div className="rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-5 tick-corners text-gold">
      <div className="text-ink dark:text-paper">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Radio size={16} className="text-gold" />
            <h3 className="font-display text-base">{gateway.name}</h3>
          </div>
          <StatusBadge status={gateway.status} />
        </div>
        {world && <p className="text-xs text-ink/60 dark:text-paper/60 mb-3">Border control for <span className="font-medium">{world.name}</span></p>}
        <ul className="space-y-1.5 mb-4">
          {gateway.rules.map((r, i) => (
            <li key={i} className="text-xs text-ink/70 dark:text-paper/70 flex gap-2">
              <span className="text-gold">§</span> {r}
            </li>
          ))}
        </ul>
        <p className="text-[11px] font-mono text-ink/50 dark:text-paper/50 pt-3 border-t border-ink-line/10 dark:border-paper-line/10">
          {gateway.throughput24h.toLocaleString()} crossings / 24h
        </p>
      </div>
    </div>
  );
}
