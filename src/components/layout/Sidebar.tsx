import { NavLink } from 'react-router-dom';
import clsx from 'clsx';
import { LayoutGrid, Globe2, Users, Radio, ShieldCheck, ListTree, Landmark } from 'lucide-react';

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutGrid, end: true },
  { to: '/worlds', label: 'World Explorer', icon: Globe2 },
  { to: '/directory', label: 'Agent Directory', icon: Users },
  { to: '/connections', label: 'Gateway & Connections', icon: Radio },
  { to: '/consents', label: 'Consent Management', icon: ShieldCheck },
  { to: '/transactions', label: 'Transactions', icon: ListTree },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex w-64 shrink-0 flex-col border-r border-ink-line/15 dark:border-paper-line/10 bg-paper-soft dark:bg-ink-soft">
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-ink-line/10 dark:border-paper-line/10">
        <div className="flex h-9 w-9 items-center justify-center rounded border border-gold/50 text-gold">
          <Landmark size={18} strokeWidth={1.75} />
        </div>
        <div>
          <p className="font-display text-[15px] leading-tight text-ink dark:text-paper">P3DX</p>
          <p className="text-[11px] font-mono uppercase tracking-wider text-ink-line dark:text-paper-line">Urban Data Exchange</p>
        </div>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              clsx(
                'flex items-center gap-3 rounded px-3 py-2 text-sm transition-colors',
                isActive
                  ? 'bg-indigo text-paper dark:bg-gold/15 dark:text-gold border border-indigo/0 dark:border-gold/30'
                  : 'text-ink/70 dark:text-paper/70 hover:bg-ink/5 dark:hover:bg-paper/5 hover:text-ink dark:hover:text-paper',
              )
            }
          >
            <Icon size={16} strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="px-5 py-4 border-t border-ink-line/10 dark:border-paper-line/10 text-[11px] font-mono text-ink-line dark:text-paper-line">
        <p>Every crossing is mediated,</p>
        <p>negotiated, and recorded.</p>
      </div>
    </aside>
  );
}
