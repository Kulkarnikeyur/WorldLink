import { Link } from 'react-router-dom';
import { Radio } from 'lucide-react';
import type { World } from '../../types/domain';
import { childWorlds, worldGateway } from '../../lib/repo';
import { KIND_ACCENT } from '../../lib/format';
import clsx from 'clsx';

function Node({ world, depth }: { world: World; depth: number }) {
  const kids = childWorlds(world.id);
  const gw = worldGateway(world.id);

  return (
    <div
      className={clsx(
        'relative rounded-md border-2 p-4',
        depth === 0 ? 'border-gold/50' : depth === 1 ? 'border-eu/40' : 'border-saffron/40',
      )}
      style={{ background: depth % 2 === 0 ? 'transparent' : 'rgba(201,162,39,0.03)' }}
    >
      <Link
        to={`/worlds/${world.id}`}
        className="absolute -top-3 left-3 bg-paper dark:bg-ink px-2 text-xs font-mono uppercase tracking-wide hover:text-gold"
      >
        <span className={clsx('border-b', KIND_ACCENT[world.kind])}>{world.name}</span>
      </Link>

      {gw && (
        <Link
          to="/connections"
          title={`${gw.name} — ${gw.status}`}
          className={clsx(
            'absolute -right-3 -top-3 flex h-7 w-7 items-center justify-center rounded-full border-2 bg-paper dark:bg-ink',
            gw.status === 'online' ? 'border-signal-go text-signal-go' : gw.status === 'degraded' ? 'border-signal-wait text-signal-wait' : 'border-signal-stop text-signal-stop',
          )}
        >
          <Radio size={13} />
        </Link>
      )}

      <div className="mt-3 flex flex-wrap gap-4">
        {kids.length === 0 ? (
          <p className="text-xs text-ink/40 dark:text-paper/40 font-mono py-2">No nested Worlds — leaf World.</p>
        ) : (
          kids.map(k => (
            <div key={k.id} className="flex-1 min-w-[220px]">
              <Node world={k} depth={depth + 1} />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default function WorldTree({ roots }: { roots: World[] }) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {roots.map(r => (
        <Node key={r.id} world={r} depth={0} />
      ))}
    </div>
  );
}
