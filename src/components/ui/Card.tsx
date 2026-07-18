import clsx from 'clsx';
import type { ReactNode } from 'react';

export default function Card({
  children, className, ticked = true,
}: { children: ReactNode; className?: string; ticked?: boolean }) {
  return (
    <div
      className={clsx(
        'rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-5',
        ticked && 'tick-corners text-gold',
        className,
      )}
    >
      <div className={clsx(ticked && 'text-ink dark:text-paper')}>{children}</div>
    </div>
  );
}
