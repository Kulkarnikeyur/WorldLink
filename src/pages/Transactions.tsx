import Header from '../components/layout/Header';
import TransactionRow from '../components/transaction/TransactionRow';
import { transactions } from '../lib/repo';

export default function Transactions() {
  const sorted = [...transactions].sort((a, b) => +new Date(b.timestamp) - +new Date(a.timestamp));
  return (
    <>
      <Header>
        <p className="text-[11px] font-mono uppercase tracking-wider text-ink/50 dark:text-paper/50">Ledger</p>
        <h1 className="font-display text-xl text-ink dark:text-paper">Transaction Feed</h1>
      </Header>
      <main className="flex-1 px-6 py-8 max-w-4xl w-full mx-auto space-y-6">
        <p className="text-sm text-ink/60 dark:text-paper/60 max-w-2xl">
          Every governed data exchange, across every Gateway it passed through, permanently recorded.
        </p>
        <div className="space-y-3">
          {sorted.map(tx => <TransactionRow key={tx.id} tx={tx} />)}
        </div>
      </main>
    </>
  );
}
