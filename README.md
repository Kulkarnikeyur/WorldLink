# P3DX — Indian Urban Data Exchange Dashboard

A React dashboard for exploring nested, cross-border trust domains ("Worlds"),
crossing their boundaries through Gateways, and managing the Consents and
Transactions that govern data exchange between Agents.

Built for the P3DX Cross-Border Project task.

## Stack

- React 19 + TypeScript + Vite
- React Router (client-side routing)
- Tailwind CSS v4 (design tokens in `src/index.css`)
- lucide-react (icons)

No backend — all data is an in-memory mock dataset (`src/data/mock.ts`) that
models the exact scenario from the brief: an Indian citizen (Dev Shinde) whose
degree sits in IIIT-Bangalore's World, whose medical history sits in Kaveri
Hospital's World, and who now works at Nordwind Systems (a Berlin/EU World)
whose HR Gateway and AI verification agent need to cross into the Indian
Jurisdiction to verify his records.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build to /dist
npm run preview  # serve the production build
```

## Domain model → UI mapping

| Entity | Where it shows up |
|---|---|
| World (Jurisdiction → Institution → Department) | World Explorer, nested `WorldTree` on the Dashboard, `WorldDetail` drill-down page |
| Gateway (exactly one per World) | Ringed badge on every `WorldTree` node, `GatewayCard`, the Connections page |
| Agent | Agent Directory (searchable/filterable), `AgentDetail` |
| Locker | Listed on `AgentDetail`, opens a detail modal |
| Connection Endpoint | Selectable target when requesting a new connection |
| Connection (Requested → Pending → Established / Denied) | Connections page, with a working state-advance/deny flow and a "request new connection" form |
| Consent | Consent Management page — scope, purpose, duration, conditions, with a working Revoke action |
| Transaction | Transaction Feed — who shared what, with whom, through which Gateway(s) |

## Design decisions / assumptions

- **Aesthetic direction**: leaned into "border control / registry office"
  rather than generic SaaS — Fraunces (display serif) for an institutional,
  document-like feel, Inter for UI body text, IBM Plex Mono for IDs,
  timestamps and transaction hashes. A gold "seal" accent marks Gateways and
  status; hairline corner-ticks on cards echo an official form. Jurisdiction /
  Institution / Department each get a distinct accent color (gold / EU-blue /
  saffron) so nesting depth is legible at a glance.
- **Nested World visualization** (the Dashboard's "Jurisdictional map") is the
  signature element: literal nested bordered boxes, each ringed by its
  Gateway as a colored seal (green = online, amber = degraded, red =
  offline) — a direct translation of the brief's own concept diagram (Image 1)
  rather than a generic org-chart or force-directed graph.
- **Connection state machine** is intentionally simplified to
  `Requested → Pending → Established`, with `Denied`/`Closed` as terminal
  side-states, matching the brief's required states exactly. "Advance" /
  "Deny" buttons are local UI actions (no backend) to demonstrate the flow end
  to end.
- **Consent revocation** only allows revoking `Active` consents, per the
  brief's "grant / view / revoke" requirement.
- **Dark mode is the default** (control-tower feel); a light "registry" theme
  is available via the header toggle and persists to `localStorage`.
- Mock data intentionally reuses names from the reference screenshots (Akul,
  Chethana Prasad, Megha TM, LIC, Kaveri Hospital) for continuity with the
  existing Anumati system, alongside the new cross-border characters from the
  scenario (Dev Shinde, Nordwind Systems, the CredVerify AI Agent).

## Structure

```
src/
  components/
    layout/     AppLayout, Sidebar, Header
    world/      WorldCard, WorldTree, WorldBreadcrumb
    gateway/    GatewayCard, GatewayTimeline
    agent/      AgentCard, LockerCard
    consent/    ConsentCard
    transaction/TransactionRow
    ui/         StatusBadge, Card, StatCard
  data/mock.ts  all mock entities
  lib/repo.ts   data-access helpers (lookups, tree traversal)
  lib/format.ts formatting/labeling helpers
  pages/        one file per route
  types/domain.ts  the World / Gateway / Agent / Locker / Connection / Consent / Transaction types
```

## What's not implemented

Per the brief, this is a prototype, not a complete system. No auth, no
persistence, no real Gateway negotiation logic — connection/consent state
changes are client-side only and reset on reload.
