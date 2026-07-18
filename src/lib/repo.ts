import { worlds, gateways, agents, lockers, endpoints, connections, consents, transactions } from '../data/mock';
import type { World } from '../types/domain';

export const getWorld = (id: string) => worlds.find(w => w.id === id);
export const getGateway = (id: string) => gateways.find(g => g.id === id);
export const getAgent = (id: string) => agents.find(a => a.id === id);
export const getLocker = (id: string) => lockers.find(l => l.id === id);
export const getEndpoint = (id: string) => endpoints.find(e => e.id === id);

export const childWorlds = (parentId: string | null) => worlds.filter(w => w.parentId === parentId);
export const worldAgents = (worldId: string) => agents.filter(a => a.worldId === worldId);
export const agentLockers = (agentId: string) => lockers.filter(l => l.ownerAgentId === agentId);
export const worldGateway = (worldId: string) => gateways.find(g => g.worldId === worldId);

export const worldPath = (worldId: string): World[] => {
  const path: World[] = [];
  let current = getWorld(worldId);
  while (current) {
    path.unshift(current);
    current = current.parentId ? getWorld(current.parentId) : undefined;
  }
  return path;
};

export const worldConnections = (worldId: string) =>
  connections.filter(c => c.targetWorldId === worldId || c.requestingWorldId === worldId);

export const worldConsents = (worldId: string) => {
  const wLockers = new Set(lockers.filter(l => worldAgents(worldId).some(a => a.id === l.ownerAgentId)).map(l => l.id));
  return consents.filter(k => wLockers.has(k.lockerId) || connections.find(c => c.id === k.connectionId && (c.targetWorldId === worldId || c.requestingWorldId === worldId)));
};

export { worlds, gateways, agents, lockers, endpoints, connections, consents, transactions };
