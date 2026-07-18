import type {
  World, Gateway, Agent, Locker, ConnectionEndpoint,
  Connection, Consent, Transaction,
} from '../types/domain';

export const worlds: World[] = [
  {
    id: 'w-in', name: 'India', kind: 'jurisdiction', parentId: null, gatewayId: 'gw-in',
    country: 'IN', regulation: 'DPDP Act, 2023',
    description: 'Sovereign jurisdictional World for all Indian institutions and citizen Lockers.',
  },
  {
    id: 'w-eu', name: 'European Union', kind: 'jurisdiction', parentId: null, gatewayId: 'gw-eu',
    country: 'EU', regulation: 'GDPR',
    description: 'Sovereign jurisdictional World for EU-registered institutions.',
  },
  {
    id: 'w-iiitb', name: 'IIIT Bangalore', kind: 'institution', parentId: 'w-in', gatewayId: 'gw-iiitb',
    regulation: 'UGC + DPDP Act, 2023',
    description: 'University World. Issues and verifies academic credentials for enrolled students.',
  },
  {
    id: 'w-registrar', name: 'Registrar\'s Office', kind: 'department', parentId: 'w-iiitb', gatewayId: 'gw-registrar',
    regulation: 'Institutional records policy',
    description: 'Departmental World holding degree and transcript records.',
  },
  {
    id: 'w-kaveri', name: 'Kaveri Hospital', kind: 'institution', parentId: 'w-in', gatewayId: 'gw-kaveri',
    regulation: 'Digital Health Data Management Policy',
    description: 'Hospital World holding patient medical history Lockers.',
  },
  {
    id: 'w-lic', name: 'LIC', kind: 'institution', parentId: 'w-in', gatewayId: 'gw-lic',
    regulation: 'IRDAI + DPDP Act, 2023',
    description: 'Life Insurance Corporation World, holds policy and tax-identity linked Lockers.',
  },
  {
    id: 'w-nordwind', name: 'Nordwind Systems GmbH', kind: 'institution', parentId: 'w-eu', gatewayId: 'gw-nordwind',
    regulation: 'GDPR + German Federal Data Protection Act',
    description: 'Company World. Berlin-based employer verifying incoming employees\' records.',
  },
  {
    id: 'w-hr', name: 'HR & Verification', kind: 'department', parentId: 'w-nordwind', gatewayId: 'gw-hr',
    regulation: 'Internal HR data policy',
    description: 'Departmental World 1 — runs the credential-verification AI Agent.',
  },
  {
    id: 'w-payroll', name: 'Payroll & Tax', kind: 'department', parentId: 'w-nordwind', gatewayId: 'gw-payroll',
    regulation: 'German tax code',
    description: 'Departmental World 2 — handles employment and tax-residency records.',
  },
];

export const gateways: Gateway[] = [
  { id: 'gw-in', worldId: 'w-in', name: 'India Jurisdiction Gateway', status: 'online', throughput24h: 1842, rules: ['DPDP consent required for any outbound flow', 'Cross-border transfer logged with MeitY reference'] },
  { id: 'gw-eu', worldId: 'w-eu', name: 'EU Jurisdiction Gateway', status: 'online', throughput24h: 963, rules: ['GDPR Art. 44 adequacy check on inbound data', 'Purpose limitation enforced at boundary'] },
  { id: 'gw-iiitb', worldId: 'w-iiitb', name: 'IIIT-B Institutional Gateway', status: 'online', throughput24h: 214, rules: ['Only Registrar-signed records may exit', 'Requester identity must be verified agent'] },
  { id: 'gw-registrar', worldId: 'w-registrar', name: 'Registrar Gateway', status: 'online', throughput24h: 58, rules: ['Degree records require Consent + duration ≤ 90 days'] },
  { id: 'gw-kaveri', worldId: 'w-kaveri', name: 'Kaveri Hospital Gateway', status: 'online', throughput24h: 132, rules: ['Medical data exit requires two-party consent'] },
  { id: 'gw-lic', worldId: 'w-lic', name: 'LIC Gateway', status: 'degraded', throughput24h: 76, rules: ['Financial identity checks rate-limited'] },
  { id: 'gw-nordwind', worldId: 'w-nordwind', name: 'Nordwind Institutional Gateway', status: 'online', throughput24h: 301, rules: ['Inbound records must carry origin World signature'] },
  { id: 'gw-hr', worldId: 'w-hr', name: 'HR Verification Gateway', status: 'online', throughput24h: 89, rules: ['AI Agent requests capped at 1 Locker per Consent'] },
  { id: 'gw-payroll', worldId: 'w-payroll', name: 'Payroll Gateway', status: 'offline', throughput24h: 0, rules: ['Currently closed for quarterly audit'] },
];

export const agents: Agent[] = [
  { id: 'a-akul', name: 'Akul Sharma', role: 'Citizen', worldId: 'w-iiitb', title: '3rd yr Student, IIIT-B', lockerIds: ['l-akul-edu'], avatarSeed: 'akul' },
  { id: 'a-chethana', name: 'Chethana Prasad', role: 'Citizen', worldId: 'w-in', title: 'Indian Citizen', lockerIds: ['l-chethana-id', 'l-chethana-health'], avatarSeed: 'chethana' },
  { id: 'a-dev', name: 'Dev Shinde', role: 'Citizen', worldId: 'w-nordwind', title: 'Software Engineer, Nordwind Systems', lockerIds: ['l-dev-edu', 'l-dev-health', 'l-dev-id', 'l-dev-employment'], avatarSeed: 'dev' },
  { id: 'a-megha', role: 'Citizen', name: 'Megha TM', worldId: 'w-in', title: 'Indian Citizen', lockerIds: ['l-megha-id'], avatarSeed: 'megha' },
  { id: 'a-registrar-admin', name: 'IIIT-B Registrar', role: 'Institution', worldId: 'w-registrar', title: 'Academic Records Authority', lockerIds: ['l-iiitb-records'], avatarSeed: 'iiitb' },
  { id: 'a-kaveri', name: 'Kaveri Hospital', role: 'Hospital', worldId: 'w-kaveri', title: 'Multi-speciality Hospital', lockerIds: ['l-kaveri-records'], avatarSeed: 'kaveri' },
  { id: 'a-lic', name: 'LIC', role: 'Institution', worldId: 'w-lic', title: 'Life Insurance Corporation', lockerIds: ['l-lic-records'], avatarSeed: 'lic' },
  { id: 'a-nordwind-hr', name: 'Nordwind HR Desk', role: 'Employer', worldId: 'w-hr', title: 'Employer Verification Office', lockerIds: [], avatarSeed: 'nordwind' },
  { id: 'a-verifier-ai', name: 'CredVerify Agent', role: 'AI Agent', worldId: 'w-hr', title: 'Autonomous credential-verification agent', lockerIds: [], avatarSeed: 'credverify', isAI: true },
  { id: 'a-anumati-admin', name: 'Anumati Admin', role: 'Admin', worldId: 'w-in', title: 'Platform Administrator', lockerIds: [], avatarSeed: 'anumati' },
];

export const lockers: Locker[] = [
  { id: 'l-akul-edu', name: 'Academic Records Locker', type: 'Education', ownerAgentId: 'a-akul', description: 'Transcripts, enrollment status, coursework.', hasEndpoint: false, recordCount: 12 },
  { id: 'l-chethana-id', name: 'Identity Locker', type: 'Identity', ownerAgentId: 'a-chethana', description: 'Aadhaar-linked identity attributes.', hasEndpoint: false, recordCount: 4 },
  { id: 'l-chethana-health', name: 'Health Care Locker', type: 'Health', ownerAgentId: 'a-chethana', description: 'Health Care Locker Description — visit history, prescriptions.', hasEndpoint: true, recordCount: 9 },
  { id: 'l-dev-edu', name: 'Degree Locker', type: 'Education', ownerAgentId: 'a-dev', description: 'B.Tech degree, IIIT-B, class of 2019.', hasEndpoint: true, recordCount: 6 },
  { id: 'l-dev-health', name: 'Medical History Locker', type: 'Health', ownerAgentId: 'a-dev', description: 'Held at Kaveri Hospital, Bengaluru.', hasEndpoint: true, recordCount: 15 },
  { id: 'l-dev-id', name: 'Tax Identity Locker', type: 'Identity', ownerAgentId: 'a-dev', description: 'PAN-linked identity, held with LIC/Govt of India.', hasEndpoint: true, recordCount: 5 },
  { id: 'l-dev-employment', name: 'Employment Locker', type: 'Employment', ownerAgentId: 'a-dev', description: 'Current employment contract at Nordwind Systems, Berlin.', hasEndpoint: false, recordCount: 3 },
  { id: 'l-iiitb-records', name: 'Institutional Records Vault', type: 'Education', ownerAgentId: 'a-registrar-admin', description: 'Registrar-signed degree and transcript master records.', hasEndpoint: true, recordCount: 3400 },
  { id: 'l-kaveri-records', name: 'Patient Records Vault', type: 'Health', ownerAgentId: 'a-kaveri', description: 'Hospital-held patient medical histories.', hasEndpoint: true, recordCount: 8120 },
  { id: 'l-lic-records', name: 'Policyholder Records', type: 'Financial', ownerAgentId: 'a-lic', description: 'Tax-identity linked insurance policy records.', hasEndpoint: true, recordCount: 5210 },
  { id: 'l-megha-id', name: 'Identity Locker', type: 'Identity', ownerAgentId: 'a-megha', description: 'Aadhaar-linked identity attributes.', hasEndpoint: false, recordCount: 4 },
];

export const endpoints: ConnectionEndpoint[] = [
  { id: 'ep-dev-edu', lockerId: 'l-dev-edu', worldId: 'w-iiitb', label: 'Degree Verification Endpoint' },
  { id: 'ep-dev-health', lockerId: 'l-dev-health', worldId: 'w-kaveri', label: 'Medical History Endpoint' },
  { id: 'ep-dev-id', lockerId: 'l-dev-id', worldId: 'w-lic', label: 'Tax Identity Endpoint' },
  { id: 'ep-chethana-health', lockerId: 'l-chethana-health', worldId: 'w-kaveri', label: 'Health Record Endpoint' },
];

export const connections: Connection[] = [
  {
    id: 'c-1', requestingAgentId: 'a-verifier-ai', requestingWorldId: 'w-hr', targetWorldId: 'w-iiitb',
    targetEndpointId: 'ep-dev-edu', gatewayId: 'gw-iiitb', status: 'Established',
    purpose: 'Verify B.Tech degree for employment onboarding', requestedAt: '2026-07-10T09:12:00Z', updatedAt: '2026-07-10T09:41:00Z',
  },
  {
    id: 'c-2', requestingAgentId: 'a-nordwind-hr', requestingWorldId: 'w-hr', targetWorldId: 'w-kaveri',
    targetEndpointId: 'ep-dev-health', gatewayId: 'gw-kaveri', status: 'Pending',
    purpose: 'Pre-relocation health insurance underwriting', requestedAt: '2026-07-15T11:02:00Z', updatedAt: '2026-07-16T08:00:00Z',
  },
  {
    id: 'c-3', requestingAgentId: 'a-nordwind-hr', requestingWorldId: 'w-payroll', targetWorldId: 'w-lic',
    targetEndpointId: 'ep-dev-id', gatewayId: 'gw-lic', status: 'Requested',
    purpose: 'Confirm Indian tax residency before payroll cutover', requestedAt: '2026-07-17T14:20:00Z', updatedAt: '2026-07-17T14:20:00Z',
  },
  {
    id: 'c-4', requestingAgentId: 'a-lic', requestingWorldId: 'w-lic', targetWorldId: 'w-kaveri',
    targetEndpointId: 'ep-chethana-health', gatewayId: 'gw-kaveri', status: 'Denied',
    purpose: 'Health-linked premium risk assessment', requestedAt: '2026-07-05T10:00:00Z', updatedAt: '2026-07-05T16:00:00Z',
  },
];

export const consents: Consent[] = [
  {
    id: 'k-1', connectionId: 'c-1', grantedByAgentId: 'a-dev', grantedToAgentId: 'a-verifier-ai',
    lockerId: 'l-dev-edu', dataScope: ['Degree title', 'Graduation year', 'CGPA band'],
    purpose: 'Employment onboarding — credential verification', duration: '30 days, single use',
    conditions: ['No redistribution', 'Read-only', 'Auto-revoke after verification'],
    status: 'Active', grantedAt: '2026-07-10T09:40:00Z', expiresAt: '2026-08-09T09:40:00Z',
  },
  {
    id: 'k-2', connectionId: 'c-2', grantedByAgentId: 'a-dev', grantedToAgentId: 'a-nordwind-hr',
    lockerId: 'l-dev-health', dataScope: ['Vaccination record', 'Chronic conditions flag'],
    purpose: 'Health insurance underwriting', duration: 'Pending grant',
    conditions: ['Excludes mental health notes', 'Insurer-only visibility'],
    status: 'Pending', grantedAt: '', expiresAt: '',
  },
  {
    id: 'k-3', connectionId: 'c-4', grantedByAgentId: 'a-chethana', grantedToAgentId: 'a-lic',
    lockerId: 'l-chethana-health', dataScope: ['Full medical history'],
    purpose: 'Premium risk assessment', duration: 'Revoked before use',
    conditions: ['N/A'], status: 'Revoked', grantedAt: '2026-07-05T10:05:00Z', expiresAt: '2026-07-05T10:06:00Z',
  },
  {
    id: 'k-4', connectionId: 'c-1', grantedByAgentId: 'a-dev', grantedToAgentId: 'a-nordwind-hr',
    lockerId: 'l-dev-edu', dataScope: ['Enrollment status'],
    purpose: 'Historical onboarding — visa sponsorship (2024)', duration: 'Expired',
    conditions: ['One-time read'], status: 'Expired', grantedAt: '2024-03-01T09:00:00Z', expiresAt: '2024-04-01T09:00:00Z',
  },
];

export const transactions: Transaction[] = [
  {
    id: 't-1', consentId: 'k-1', connectionId: 'c-1', fromAgentId: 'a-registrar-admin', toAgentId: 'a-verifier-ai',
    lockerId: 'l-dev-edu', gatewayIds: ['gw-iiitb', 'gw-hr'], dataShared: ['Degree title', 'Graduation year'],
    purpose: 'Credential verification', status: 'Completed', timestamp: '2026-07-10T09:42:11Z', hash: '0x7a2f19e0',
  },
  {
    id: 't-2', consentId: 'k-4', connectionId: 'c-1', fromAgentId: 'a-registrar-admin', toAgentId: 'a-nordwind-hr',
    lockerId: 'l-dev-edu', gatewayIds: ['gw-iiitb', 'gw-hr'], dataShared: ['Enrollment status'],
    purpose: 'Visa sponsorship check', status: 'Completed', timestamp: '2024-03-01T09:05:44Z', hash: '0x1c88ab41',
  },
  {
    id: 't-3', consentId: 'k-3', connectionId: 'c-4', fromAgentId: 'a-kaveri', toAgentId: 'a-lic',
    lockerId: 'l-chethana-health', gatewayIds: ['gw-kaveri', 'gw-lic'], dataShared: [],
    purpose: 'Premium risk assessment', status: 'Failed', timestamp: '2026-07-05T10:06:02Z', hash: '0x0000dead',
  },
  {
    id: 't-4', consentId: 'k-2', connectionId: 'c-2', fromAgentId: 'a-kaveri', toAgentId: 'a-nordwind-hr',
    lockerId: 'l-dev-health', gatewayIds: ['gw-kaveri', 'gw-hr'], dataShared: [],
    purpose: 'Health insurance underwriting', status: 'In Progress', timestamp: '2026-07-16T08:00:00Z', hash: '0x55fe22b9',
  },
];
