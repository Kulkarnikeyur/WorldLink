import clsx from 'clsx';

type Tone = 'go' | 'wait' | 'stop' | 'neutral';

const TONE_MAP: Record<string, Tone> = {
  Established: 'go', Active: 'go', Completed: 'go', online: 'go',
  Pending: 'wait', Requested: 'wait', 'In Progress': 'wait', degraded: 'wait',
  Denied: 'stop', Revoked: 'stop', Failed: 'stop', Expired: 'stop', offline: 'stop', Closed: 'stop',
};

const TONE_STYLES: Record<Tone, string> = {
  go: 'text-signal-go border-signal-go/40 bg-signal-go/10',
  wait: 'text-signal-wait border-signal-wait/40 bg-signal-wait/10',
  stop: 'text-signal-stop border-signal-stop/40 bg-signal-stop/10',
  neutral: 'text-ink-line dark:text-paper-line border-current/30 bg-current/5',
};

export default function StatusBadge({ status }: { status: string }) {
  const tone = TONE_MAP[status] ?? 'neutral';
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-mono font-medium uppercase tracking-wide',
        TONE_STYLES[tone],
      )}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}
