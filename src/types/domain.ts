export type WorldKind = 'jurisdiction' | 'institution' | 'department';

export interface Gateway {
  id: string;
  worldId: string;
  name: string;
  status: 'online' | 'degraded' | 'offline';
  rules: string[];
  throughput24h: number;
}

export interface World {
  id: string;
  name: string;
  kind: WorldKind;
  parentId: string | null;
  gatewayId: string;
  country?: string;
  description: string;
  regulation: string; // governing rulebook, e.g. "GDPR", "DPDP Act 2023"
}

export type AgentRole = 'Citizen' | 'Institution' | 'Admin' | 'AI Agent' | 'Hospital' | 'Employer';

export interface Agent {
  id: string;
  name: string;
  role: AgentRole;
  worldId: string;
  title: string;
  lockerIds: string[];
  avatarSeed: string;
  isAI?: boolean;
}

export type LockerType = 'Education' | 'Health' | 'Identity' | 'Employment' | 'Financial';

export interface Locker {
  id: string;
  name: string;
  type: LockerType;
  ownerAgentId: string;
  description: string;
  hasEndpoint: boolean;
  recordCount: number;
}

export interface ConnectionEndpoint {
  id: string;
  lockerId: string;
  worldId: string;
  label: string;
}

export type ConnectionStatus = 'Requested' | 'Pending' | 'Established' | 'Denied' | 'Closed';

export interface Connection {
  id: string;
  requestingAgentId: string;
  requestingWorldId: string;
  targetWorldId: string;
  targetEndpointId: string;
  gatewayId: string;
  status: ConnectionStatus;
  purpose: string;
  requestedAt: string;
  updatedAt: string;
}

export type ConsentStatus = 'Active' | 'Revoked' | 'Expired' | 'Pending';

export interface Consent {
  id: string;
  connectionId: string;
  grantedByAgentId: string;
  grantedToAgentId: string;
  lockerId: string;
  dataScope: string[];
  purpose: string;
  duration: string;
  conditions: string[];
  status: ConsentStatus;
  grantedAt: string;
  expiresAt: string;
}

export type TransactionStatus = 'Completed' | 'Failed' | 'In Progress';

export interface Transaction {
  id: string;
  consentId: string;
  connectionId: string;
  fromAgentId: string;
  toAgentId: string;
  lockerId: string;
  gatewayIds: string[];
  dataShared: string[];
  purpose: string;
  status: TransactionStatus;
  timestamp: string;
  hash: string;
}
