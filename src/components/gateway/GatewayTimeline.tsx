import clsx from 'clsx';
import type { ConnectionStatus } from '../../types/domain';

const STEPS: ConnectionStatus[] = ['Requested', 'Pending', 'Established'];

export default function GatewayTimeline({ status }: { status: ConnectionStatus }) {
  const terminal = status === 'Denied' || status === 'Closed';
  const activeIdx = terminal ? STEPS.length : STEPS.indexOf(status);

  return (
    <div className="flex items-center">
      {STEPS.map((step, i) => (
        <div key={step} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center gap-1.5">
            <div
              className={clsx(
                'h-3 w-3 rounded-full border-2',
                i <= activeIdx && !terminal ? 'bg-signal-go border-signal-go' : terminal && i < STEPS.length ? 'bg-ink-line/30 border-ink-line/30' : 'border-ink-line/30 dark:border-paper-line/30',
              )}
            />
            <span className="text-[10px] font-mono uppercase text-ink/50 dark:text-paper/50">{step}</span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={clsx('h-0.5 flex-1 mx-1 mb-4', i < activeIdx && !terminal ? 'bg-signal-go' : 'bg-ink-line/20 dark:bg-paper-line/20')} />
          )}
        </div>
      ))}
      {terminal && (
        <span className="ml-3 mb-4 text-[10px] font-mono uppercase text-signal-stop">{status}</span>
      )}
    </div>
  );
}
