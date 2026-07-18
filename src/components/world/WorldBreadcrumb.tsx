import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { worldPath } from '../../lib/repo';

export default function WorldBreadcrumb({ worldId }: { worldId: string }) {
  const path = worldPath(worldId);
  return (
    <nav className="flex items-center flex-wrap gap-1 text-sm">
      <Link to="/worlds" className="text-ink/50 dark:text-paper/50 hover:text-gold">World Explorer</Link>
      {path.map((w) => (
        <span key={w.id} className="flex items-center gap-1">
          <ChevronRight size={13} className="text-ink/30 dark:text-paper/30" />
          <Link
            to={`/worlds/${w.id}`}
            className="text-ink/80 dark:text-paper/80 hover:text-gold font-medium"
          >
            {w.name}
          </Link>
        </span>
      ))}
    </nav>
  );
}
