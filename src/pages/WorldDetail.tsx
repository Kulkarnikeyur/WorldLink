import { useParams, Navigate } from 'react-router-dom';
import Header from '../components/layout/Header';
import WorldBreadcrumb from '../components/world/WorldBreadcrumb';
import WorldCard from '../components/world/WorldCard';
import AgentCard from '../components/agent/AgentCard';
import GatewayCard from '../components/gateway/GatewayCard';
import { getWorld, childWorlds, worldAgents, worldGateway } from '../lib/repo';
import { KIND_LABEL, KIND_ACCENT } from '../lib/format';
import clsx from 'clsx';

export default function WorldDetail() {
  const { worldId } = useParams();
  const world = worldId ? getWorld(worldId) : undefined;
  if (!world) return <Navigate to="/worlds" replace />;

  const kids = childWorlds(world.id);
  const agentsHere = worldAgents(world.id);
  const gateway = worldGateway(world.id);

  return (
    <>
      <Header>
        <WorldBreadcrumb worldId={world.id} />
      </Header>
      <main className="flex-1 px-6 py-8 max-w-7xl w-full mx-auto space-y-10">
        <div>
          <span className={clsx('text-[10px] font-mono uppercase tracking-wider rounded-full border px-2 py-0.5', KIND_ACCENT[world.kind])}>
            {KIND_LABEL[world.kind]}
          </span>
          <h1 className="font-display text-3xl text-ink dark:text-paper mt-3">{world.name}</h1>
          <p className="text-sm text-ink/60 dark:text-paper/60 mt-2 max-w-2xl">{world.description}</p>
          <p className="text-xs font-mono text-gold mt-2">Governed by: {world.regulation}</p>
        </div>

        {gateway && (
          <section>
            <h2 className="font-display text-lg text-ink dark:text-paper mb-3">Gateway</h2>
            <div className="max-w-xl">
              <GatewayCard gateway={gateway} />
            </div>
          </section>
        )}

        {kids.length > 0 && (
          <section>
            <h2 className="font-display text-lg text-ink dark:text-paper mb-3">Nested Worlds ({kids.length})</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {kids.map(k => <WorldCard key={k.id} world={k} />)}
            </div>
          </section>
        )}

        <section>
          <h2 className="font-display text-lg text-ink dark:text-paper mb-3">Agents in this World ({agentsHere.length})</h2>
          {agentsHere.length === 0 ? (
            <p className="text-sm text-ink/50 dark:text-paper/50 font-mono">No Agents reside directly in this World.</p>
          ) : (
            <div className="grid md:grid-cols-2 gap-3">
              {agentsHere.map(a => <AgentCard key={a.id} agent={a} />)}
            </div>
          )}
        </section>
      </main>
    </>
  );
}
