import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import Header from '../components/layout/Header';
import GatewayTimeline from '../components/gateway/GatewayTimeline';
import { connections as seedConnections, agents, endpoints, getAgent, getWorld, getGateway, getEndpoint } from '../lib/repo';
import type { Connection, ConnectionStatus } from '../types/domain';

export default function Connections() {
  const [connections, setConnections] = useState<Connection[]>(seedConnections);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ agentId: agents[0].id, endpointId: endpoints[0].id, purpose: '' });

  const submit = () => {
    const endpoint = getEndpoint(form.endpointId);
    const agent = getAgent(form.agentId);
    if (!endpoint || !agent) return;
    const newConn: Connection = {
      id: `c-${Date.now()}`,
      requestingAgentId: agent.id,
      requestingWorldId: agent.worldId,
      targetWorldId: endpoint.worldId,
      targetEndpointId: endpoint.id,
      gatewayId: getWorld(endpoint.worldId)?.gatewayId ?? '',
      status: 'Requested',
      purpose: form.purpose || 'Unspecified purpose',
      requestedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    setConnections(prev => [newConn, ...prev]);
    setShowForm(false);
    setForm({ agentId: agents[0].id, endpointId: endpoints[0].id, purpose: '' });
  };

  const advance = (id: string) => {
    setConnections(prev => prev.map(c => {
      if (c.id !== id) return c;
      const order: ConnectionStatus[] = ['Requested', 'Pending', 'Established'];
      const idx = order.indexOf(c.status);
      const next = idx >= 0 && idx < order.length - 1 ? order[idx + 1] : c.status;
      return { ...c, status: next, updatedAt: new Date().toISOString() };
    }));
  };

  const deny = (id: string) => {
    setConnections(prev => prev.map(c => c.id === id ? { ...c, status: 'Denied', updatedAt: new Date().toISOString() } : c));
  };

  return (
    <>
      <Header>
        <p className="text-[11px] font-mono uppercase tracking-wider text-ink/50 dark:text-paper/50">Boundary Crossings</p>
        <h1 className="font-display text-xl text-ink dark:text-paper">Gateway &amp; Connections</h1>
      </Header>
      <main className="flex-1 px-6 py-8 max-w-5xl w-full mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <p className="text-sm text-ink/60 dark:text-paper/60 max-w-xl">
            An Agent requests entry into another World through that World's Gateway. Advance a request to see it move from Requested → Pending → Established.
          </p>
          <button
            onClick={() => setShowForm(s => !s)}
            className="flex items-center gap-1.5 shrink-0 text-xs font-mono uppercase rounded border border-gold/40 text-gold px-3 py-2 hover:bg-gold hover:text-ink transition-colors"
          >
            {showForm ? <X size={14} /> : <Plus size={14} />}
            {showForm ? 'Cancel' : 'Request connection'}
          </button>
        </div>

        {showForm && (
          <div className="rounded-md border border-gold/30 bg-paper-soft dark:bg-ink-soft p-5 space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <label className="text-xs font-mono uppercase text-ink/50 dark:text-paper/50">
                Requesting Agent
                <select
                  value={form.agentId}
                  onChange={e => setForm(f => ({ ...f, agentId: e.target.value }))}
                  className="mt-1 w-full rounded border border-ink-line/20 dark:border-paper-line/20 bg-paper dark:bg-ink px-2 py-2 text-sm text-ink dark:text-paper normal-case font-sans"
                >
                  {agents.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                </select>
              </label>
              <label className="text-xs font-mono uppercase text-ink/50 dark:text-paper/50">
                Target Connection Endpoint
                <select
                  value={form.endpointId}
                  onChange={e => setForm(f => ({ ...f, endpointId: e.target.value }))}
                  className="mt-1 w-full rounded border border-ink-line/20 dark:border-paper-line/20 bg-paper dark:bg-ink px-2 py-2 text-sm text-ink dark:text-paper normal-case font-sans"
                >
                  {endpoints.map(e => <option key={e.id} value={e.id}>{e.label} — {getWorld(e.worldId)?.name}</option>)}
                </select>
              </label>
            </div>
            <label className="block text-xs font-mono uppercase text-ink/50 dark:text-paper/50">
              Purpose
              <input
                value={form.purpose}
                onChange={e => setForm(f => ({ ...f, purpose: e.target.value }))}
                placeholder="e.g. Verify degree for onboarding"
                className="mt-1 w-full rounded border border-ink-line/20 dark:border-paper-line/20 bg-paper dark:bg-ink px-2 py-2 text-sm text-ink dark:text-paper normal-case font-sans placeholder:text-ink/40 dark:placeholder:text-paper/40"
              />
            </label>
            <button
              onClick={submit}
              className="text-xs font-mono uppercase rounded bg-indigo text-paper dark:bg-gold dark:text-ink px-4 py-2 hover:opacity-90 transition-opacity"
            >
              Submit request through Gateway
            </button>
          </div>
        )}

        <div className="space-y-4">
          {connections.map(c => {
            const agent = getAgent(c.requestingAgentId);
            const targetWorld = getWorld(c.targetWorldId);
            const gateway = getGateway(c.gatewayId);
            const canAdvance = c.status === 'Requested' || c.status === 'Pending';
            return (
              <div key={c.id} className="rounded-md border border-ink-line/15 dark:border-paper-line/15 bg-paper-soft dark:bg-ink-soft p-5">
                <div className="flex items-start justify-between mb-4 gap-3">
                  <div>
                    <h3 className="font-display text-base text-ink dark:text-paper">
                      {agent?.name} <span className="text-ink/40 dark:text-paper/40 font-sans text-sm">requests</span> {targetWorld?.name}
                    </h3>
                    <p className="text-xs text-ink/60 dark:text-paper/60 mt-1">{c.purpose}</p>
                    <p className="text-[11px] font-mono text-ink/40 dark:text-paper/40 mt-1">via {gateway?.name}</p>
                  </div>
                  {canAdvance && (
                    <div className="flex gap-2 shrink-0">
                      <button onClick={() => advance(c.id)} className="text-[11px] font-mono uppercase border border-signal-go/40 text-signal-go rounded px-2.5 py-1 hover:bg-signal-go hover:text-paper transition-colors">Advance</button>
                      <button onClick={() => deny(c.id)} className="text-[11px] font-mono uppercase border border-signal-stop/40 text-signal-stop rounded px-2.5 py-1 hover:bg-signal-stop hover:text-paper transition-colors">Deny</button>
                    </div>
                  )}
                </div>
                <GatewayTimeline status={c.status} />
              </div>
            );
          })}
        </div>
      </main>
    </>
  );
}
