import { Link } from 'react-router-dom';
import { Bot, Lock } from 'lucide-react';
import type { Agent } from '../../types/domain';
import { agentLockers, getWorld } from '../../lib/repo';
import { initials } from '../../lib/format';

export default function AgentCard({ agent }: { agent: Agent }) {
  const world = getWorld(agent.worldId);
  const lockerCount = agentLockers(agent.id).length;

  return (
    <Link
      to={`/directory/${agent.id}`}
      className="group flex items-start gap-3 rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-4 hover:border-gold/50 transition-colors"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo text-paper font-mono text-xs font-semibold dark:bg-gold/15 dark:text-gold">
        {agent.isAI ? <Bot size={16} /> : initials(agent.name)}
      </div>
      <div className="min-w-0">
        <p className="font-medium text-sm text-ink dark:text-paper group-hover:text-gold transition-colors truncate">{agent.name}</p>
        <p className="text-xs text-ink/60 dark:text-paper/60 truncate">{agent.title}</p>
        <div className="mt-2 flex items-center gap-3 text-[11px] font-mono text-ink/50 dark:text-paper/50">
          <span className="rounded-full border border-current/30 px-2 py-0.5">{agent.role}</span>
          <span className="flex items-center gap-1"><Lock size={11} /> {lockerCount}</span>
          {world && <span className="truncate">{world.name}</span>}
        </div>
      </div>
    </Link>
  );
}
