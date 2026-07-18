import { Globe2, Radio, ShieldCheck, ListTree } from 'lucide-react';
import Header from '../components/layout/Header';
import StatCard from '../components/ui/StatCard';
import WorldTree from '../components/world/WorldTree';
import TransactionRow from '../components/transaction/TransactionRow';
import { worlds, connections, consents, transactions, childWorlds } from '../lib/repo';

export default function Dashboard() {
  const roots = childWorlds(null);
  const established = connections.filter(c => c.status === 'Established').length;
  const activeConsents = consents.filter(c => c.status === 'Active').length;
  const recentTx = [...transactions].sort((a, b) => +new Date(b.timestamp) - +new Date(a.timestamp)).slice(0, 4);

  return (
    <>
      <Header>
        <p className="text-[11px] font-mono uppercase tracking-wider text-ink/50 dark:text-paper/50">Control Tower</p>
        <h1 className="font-display text-xl text-ink dark:text-paper">Exchange Overview</h1>
      </Header>

      <main className="flex-1 px-6 py-8 space-y-10 max-w-7xl w-full mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Worlds" value={worlds.length} sub={`${roots.length} jurisdictions`} icon={Globe2} />
          <StatCard label="Established connections" value={established} sub={`${connections.length} total requests`} icon={Radio} />
          <StatCard label="Active consents" value={activeConsents} sub={`${consents.length} total granted`} icon={ShieldCheck} />
          <StatCard label="Transactions logged" value={transactions.length} sub="across all Gateways" icon={ListTree} />
        </div>

        <section>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-display text-xl text-ink dark:text-paper">Jurisdictional map</h2>
            <p className="text-xs font-mono text-ink/50 dark:text-paper/50">Every boundary crossing passes through the ringed Gateway</p>
          </div>
          <WorldTree roots={roots} />
        </section>

        <section>
          <div className="flex items-baseline justify-between mb-4">
            <h2 className="font-display text-xl text-ink dark:text-paper">Recent crossings</h2>
            <a href="/transactions" className="text-xs font-mono text-gold hover:underline">View all</a>
          </div>
          <div className="space-y-3">
            {recentTx.map(tx => <TransactionRow key={tx.id} tx={tx} />)}
          </div>
        </section>
      </main>
    </>
  );
}
