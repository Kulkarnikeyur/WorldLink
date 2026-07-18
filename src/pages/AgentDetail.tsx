import { useState } from 'react';
import { useParams, Navigate, Link } from 'react-router-dom';
import { Bot } from 'lucide-react';
import Header from '../components/layout/Header';
import LockerCard from '../components/agent/LockerCard';
import { getAgent, agentLockers, getWorld } from '../lib/repo';
import { initials } from '../lib/format';

export default function AgentDetail() {
  const { agentId } = useParams();
  const agent = agentId ? getAgent(agentId) : undefined;
  const [openLocker, setOpenLocker] = useState<string | null>(null);
  if (!agent) return <Navigate to="/directory" replace />;

  const world = getWorld(agent.worldId);
  const lockers = agentLockers(agent.id);
  const opened = lockers.find(l => l.id === openLocker);

  return (
    <>
      <Header>
        <Link to="/directory" className="text-ink/50 dark:text-paper/50 hover:text-gold text-sm">Agent Directory</Link>
      </Header>
      <main className="flex-1 px-6 py-8 max-w-4xl w-full mx-auto space-y-8">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo text-paper font-mono text-lg font-semibold dark:bg-gold/15 dark:text-gold">
            {agent.isAI ? <Bot size={22} /> : initials(agent.name)}
          </div>
          <div>
            <h1 className="font-display text-2xl text-ink dark:text-paper">{agent.name}</h1>
            <p className="text-sm text-ink/60 dark:text-paper/60">{agent.title}</p>
            <div className="flex items-center gap-2 mt-1.5 text-[11px] font-mono">
              <span className="rounded-full border border-current/30 px-2 py-0.5 text-ink/60 dark:text-paper/60">{agent.role}</span>
              {world && <Link to={`/worlds/${world.id}`} className="text-gold hover:underline">{world.name}</Link>}
            </div>
          </div>
        </div>

        <section>
          <h2 className="font-display text-lg text-ink dark:text-paper mb-3">Lockers ({lockers.length})</h2>
          {lockers.length === 0 ? (
            <p className="text-sm text-ink/50 dark:text-paper/50 font-mono">This Agent owns no Lockers.</p>
          ) : (
            <div className="space-y-3">
              {lockers.map(l => <LockerCard key={l.id} locker={l} onOpen={() => setOpenLocker(l.id)} />)}
            </div>
          )}
        </section>

        {opened && (
          <div className="fixed inset-0 z-20 flex items-center justify-center bg-ink/50 backdrop-blur-sm p-4" onClick={() => setOpenLocker(null)}>
            <div
              className="max-w-md w-full rounded-md border border-gold/30 bg-paper dark:bg-ink-soft p-6 tick-corners text-gold"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-ink dark:text-paper">
                <p className="text-xs font-mono uppercase text-ink/50 dark:text-paper/50 mb-1">{opened.type} Locker</p>
                <h3 className="font-display text-xl mb-2">{opened.name}</h3>
                <p className="text-sm text-ink/70 dark:text-paper/70 mb-4">{opened.description}</p>
                <p className="text-xs font-mono text-ink/50 dark:text-paper/50 mb-4">{opened.recordCount} records · {opened.hasEndpoint ? 'has a published Connection Endpoint' : 'no endpoint published'}</p>
                <button
                  onClick={() => setOpenLocker(null)}
                  className="text-xs font-mono uppercase border border-gold/40 text-gold rounded px-3 py-1.5 hover:bg-gold hover:text-ink transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </>
  );
}
