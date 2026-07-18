import { Link } from 'react-router-dom';
import { Radio, Users, ChevronRight } from 'lucide-react';
import type { World } from '../../types/domain';
import { childWorlds, worldAgents, worldGateway } from '../../lib/repo';
import { KIND_LABEL, KIND_ACCENT } from '../../lib/format';
import StatusBadge from '../ui/StatusBadge';
import clsx from 'clsx';

export default function WorldCard({ world }: { world: World }) {
  const kids = childWorlds(world.id);
  const gw = worldGateway(world.id);
  const agentCount = worldAgents(world.id).length;

  return (
    <Link
      to={`/worlds/${world.id}`}
      className="group block rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-5 tick-corners text-gold hover:border-gold/50 transition-colors"
    >
      <div className="text-ink dark:text-paper">
        <div className="flex items-start justify-between gap-2 mb-3">
          <span className={clsx('text-[10px] font-mono uppercase tracking-wider rounded-full border px-2 py-0.5', KIND_ACCENT[world.kind])}>
            {KIND_LABEL[world.kind]}
          </span>
          {gw && <StatusBadge status={gw.status} />}
        </div>

        <h3 className="font-display text-lg mb-1 group-hover:text-gold transition-colors">{world.name}</h3>
        <p className="text-xs text-ink/60 dark:text-paper/60 mb-1">{world.regulation}</p>
        <p className="text-sm text-ink/70 dark:text-paper/70 leading-relaxed mb-4 line-clamp-2">{world.description}</p>

        <div className="flex items-center justify-between text-xs font-mono text-ink/60 dark:text-paper/60 pt-3 border-t border-ink-line/10 dark:border-paper-line/10">
          <span className="flex items-center gap-1.5"><Users size={13} /> {agentCount} agents</span>
          {kids.length > 0 && <span className="flex items-center gap-1.5">{kids.length} nested</span>}
          {gw && <span className="flex items-center gap-1.5"><Radio size={13} /> 1 gateway</span>}
          <ChevronRight size={14} className="text-gold opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </Link>
  );
}
