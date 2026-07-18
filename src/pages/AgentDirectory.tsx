import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import Header from '../components/layout/Header';
import AgentCard from '../components/agent/AgentCard';
import { agents, worlds } from '../lib/repo';
import type { AgentRole } from '../types/domain';

const ROLES: AgentRole[] = ['Citizen', 'Institution', 'Admin', 'AI Agent', 'Hospital', 'Employer'];

export default function AgentDirectory() {
  const [query, setQuery] = useState('');
  const [role, setRole] = useState<AgentRole | 'all'>('all');
  const [worldId, setWorldId] = useState<string | 'all'>('all');

  const filtered = useMemo(() => {
    return agents.filter(a => {
      const q = query.trim().toLowerCase();
      const matchesQuery = !q || a.name.toLowerCase().includes(q) || a.title.toLowerCase().includes(q);
      const matchesRole = role === 'all' || a.role === role;
      const matchesWorld = worldId === 'all' || a.worldId === worldId;
      return matchesQuery && matchesRole && matchesWorld;
    });
  }, [query, role, worldId]);

  return (
    <>
      <Header>
        <p className="text-[11px] font-mono uppercase tracking-wider text-ink/50 dark:text-paper/50">Directory</p>
        <h1 className="font-display text-xl text-ink dark:text-paper">Agent &amp; Locker Directory</h1>
      </Header>
      <main className="flex-1 px-6 py-8 max-w-7xl w-full mx-auto">
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink/40 dark:text-paper/40" />
            <input
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search by name or title…"
              className="w-full rounded-md border border-ink-line/20 dark:border-paper-line/20 bg-paper-soft dark:bg-ink-soft pl-9 pr-3 py-2 text-sm text-ink dark:text-paper placeholder:text-ink/40 dark:placeholder:text-paper/40 outline-none focus:border-gold/60"
            />
          </div>
          <select
            value={role}
            onChange={e => setRole(e.target.value as AgentRole | 'all')}
            className="rounded-md border border-ink-line/20 dark:border-paper-line/20 bg-paper-soft dark:bg-ink-soft px-3 py-2 text-sm text-ink dark:text-paper outline-none focus:border-gold/60"
          >
            <option value="all">All roles</option>
            {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <select
            value={worldId}
            onChange={e => setWorldId(e.target.value)}
            className="rounded-md border border-ink-line/20 dark:border-paper-line/20 bg-paper-soft dark:bg-ink-soft px-3 py-2 text-sm text-ink dark:text-paper outline-none focus:border-gold/60"
          >
            <option value="all">All Worlds</option>
            {worlds.map(w => <option key={w.id} value={w.id}>{w.name}</option>)}
          </select>
        </div>

        <p className="text-xs font-mono text-ink/50 dark:text-paper/50 mb-4">{filtered.length} of {agents.length} agents</p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
          {filtered.map(a => <AgentCard key={a.id} agent={a} />)}
        </div>
      </main>
    </>
  );
}
