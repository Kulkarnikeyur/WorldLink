import { useState } from 'react';
import Header from '../components/layout/Header';
import ConsentCard from '../components/consent/ConsentCard';
import { consents as seedConsents } from '../lib/repo';
import type { ConsentStatus } from '../types/domain';

const FILTERS: (ConsentStatus | 'all')[] = ['all', 'Active', 'Pending', 'Revoked', 'Expired'];

export default function Consents() {
  const [filter, setFilter] = useState<ConsentStatus | 'all'>('all');
  const consents = seedConsents;
  const filtered = filter === 'all' ? consents : consents.filter(c => c.status === filter);

  return (
    <>
      <Header>
        <p className="text-[11px] font-mono uppercase tracking-wider text-ink/50 dark:text-paper/50">Data Exchange</p>
        <h1 className="font-display text-xl text-ink dark:text-paper">Consent Management</h1>
      </Header>
      <main className="flex-1 px-6 py-8 max-w-5xl w-full mx-auto space-y-6">
        <p className="text-sm text-ink/60 dark:text-paper/60 max-w-2xl">
          Once a connection is Established, the data owner grants a scoped Consent: exactly what data, for what purpose, for how long, under what conditions.
        </p>
        <div className="flex gap-2 flex-wrap">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`text-[11px] font-mono uppercase rounded-full border px-3 py-1 transition-colors ${
                filter === f ? 'bg-indigo text-paper border-indigo dark:bg-gold dark:text-ink dark:border-gold' : 'border-ink-line/25 dark:border-paper-line/25 text-ink/60 dark:text-paper/60 hover:border-gold/50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map(c => <ConsentCard key={c.id} consent={c} />)}
        </div>
      </main>
    </>
  );
}
