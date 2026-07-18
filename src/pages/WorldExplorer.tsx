import Header from '../components/layout/Header';
import WorldCard from '../components/world/WorldCard';
import { childWorlds } from '../lib/repo';

export default function WorldExplorer() {
  const roots = childWorlds(null);
  return (
    <>
      <Header>
        <p className="text-[11px] font-mono uppercase tracking-wider text-ink/50 dark:text-paper/50">World Explorer</p>
        <h1 className="font-display text-xl text-ink dark:text-paper">Jurisdictional Worlds</h1>
      </Header>
      <main className="flex-1 px-6 py-8 max-w-7xl w-full mx-auto">
        <p className="text-sm text-ink/60 dark:text-paper/60 mb-6 max-w-2xl">
          Each card is a bounded trust domain. Drill in to see the Institutional and Departmental Worlds nested inside, along with their Agents, Lockers, and Gateway.
        </p>
        <div className="grid md:grid-cols-2 gap-4">
          {roots.map(w => <WorldCard key={w.id} world={w} />)}
        </div>
      </main>
    </>
  );
}
