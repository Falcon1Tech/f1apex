# FALCON ONE INSIGHT — Product Redesign Blueprint

## Product direction

FALCON ONE INSIGHT is the business development operating system for Falcon One Technologies. Its primary outcome is a controlled, measurable process for winning and growing business relationships—not a collection of disconnected dashboards.

The interface must be desktop-first for daily sales and research work, fully responsive on mobile, easy to scan, and consistent across every module. The FALCON ONE identity uses the red, blue and white palette with the Falcon emblem. The product name is FALCON ONE INSIGHT; remove legacy APEX naming from user-facing product surfaces as each page is brought into the redesign.

## Experience principles

1. One persistent application shell: navigation remains available on every module; Command Centre is always one click away.
2. Workflow before feature count: every screen should make the next useful action obvious.
3. Progressive disclosure: show the essentials first; expose advanced filters, detail and configuration when requested.
4. One record, one source of truth: a prospect, company, contact, activity, opportunity, quotation and client should be linked records, not duplicated entries.
5. Evidence before confidence: distinguish verified facts, sourced observations, user-entered information, AI hypotheses and illustrative sample data.
6. Clear ownership and next action: every active relationship should have an owner, status, next action and due date.
7. Human approval for external actions: review outreach and quotations before sending; no unapproved mass email or silent background research.
8. Responsive by design: desktop uses the persistent sidebar and multi-column workspaces; mobile uses a compact top bar and slide-out navigation with touch-friendly controls.

## Primary information architecture

- **Overview** — Command Centre, priorities, follow-ups, meetings, pipeline and revenue.
- **Discover** — AI Prospect Discovery, Company Intelligence, market and account research.
- **Relationships** — Prospects & CRM, contacts, referrals and partner relationships.
- **Engage** — Outreach Studio, campaigns, communication history and Templates Library.
- **Convert & Grow** — Sales Pipeline, Quotations, clients, renewals and expansion.
- **Operations** — Tasks & Follow-ups, Automation & Workflows.
- **Intelligence** — Analytics & Revenue, Data & Imports.
- **Administration** — Team & Settings, roles, integrations and audit history.

The shared navigation shell is the first redesign increment. It groups the modules by the way the business operates and keeps the active module, Command Centre and all other destinations accessible on desktop and mobile.

## End-to-end business workflow

1. **Discover:** identify a real organisation in an approved market and capture the search/source context.
2. **Research:** verify its website, sector, footprint, business context, technology signals and relevant decision-making roles.
3. **Qualify:** record fit, need, timing, potential value, evidence and disqualifiers. An AI score is a prioritisation aid, never a verified fact.
4. **Create relationship:** create or update the company, contact and prospect records; classify acquisition channel and relationship category.
5. **Engage:** select the correct direct-client or MSP/technology-partner proposition, personalise a message using verified context, review and approve it, then record the interaction.
6. **Progress:** track response, meeting, discovery, proposal, negotiation, won/lost and the next action in one opportunity record.
7. **Quote:** prepare a scoped, accurate quotation linked to the company and opportunity; track versions, approval and outcome.
8. **Onboard and grow:** convert won opportunities into clients, capture services and recurring revenue, manage renewals, referrals and expansion.

## Acquisition channels

Keep the two propositions distinct throughout discovery, CRM, templates, campaigns and reporting:

- **Direct Business Client:** Falcon One is positioned as a strategic technology partner. Lead with business outcomes, reliability, security, operational improvement and an appropriate discovery conversation. A complimentary IT and Cybersecurity Health Check can be an entry offer where relevant.
- **MSP / Technology Partner:** Falcon One is positioned as an extension of a provider's technical delivery capability. Discuss agreed scope, remote L1/L2 support, Microsoft 365, endpoint and network operations, backup, cybersecurity, project overflow, white-label arrangements, escalation, confidentiality and customer ownership. Do not use direct-client messaging for this channel.

## Standard record lifecycle

- Company: Identified → Researching → Qualified → Active relationship → Client / Partner → Inactive.
- Prospect: New → Researching → Ready for outreach → Contacted → Responded → Meeting booked → Opportunity → Won / Lost / Nurture.
- Opportunity: Lead → Qualified → Discovery → Proposal → Negotiation → Won / Lost.
- Activity: planned → due → completed / overdue / cancelled.

Every stage transition should preserve the timestamp, user, prior value and relevant note. The actual schema and transition rules must be enforced by the backend, not just the browser UI.

## Core workspace layouts

### Command Centre
Prioritised action list, follow-ups due, meetings, prospects awaiting research, outreach requiring approval, active opportunities, quotations awaiting response, pipeline value and recurring revenue. Every metric links to the underlying records. Clearly label demo or unavailable data.

### Discovery and Company Intelligence
Search and filter by market, country, industry, company size and evidence-backed fit. Results show source, source date, verification status and reason for relevance. Company profiles have tabs for overview, evidence, technology/context hypotheses, decision-maker roles, activity and linked CRM records. Do not fabricate people, emails, websites, buying signals or company facts.

### CRM
A usable table/list with saved views, search, filters, bulk import/export, clear ownership, next action and due date. A company detail workspace unifies contacts, opportunities, activities, quotations, referrals and notes. Acquisition channel and relationship category are mandatory classification fields where applicable.

### Outreach
A campaign workspace separated by channel, audience, service proposition and sequence. Drafts must use verified company-specific context, allow review/edit/approval and log every sent message and response. No claim of email delivery until an email provider is connected and confirms it.

### Pipeline and Quotations
A board and table view, with opportunity value, probability, expected close date, owner and next action. Quotations are versioned, linked to opportunities and clients, and have explicit approval and status tracking.

### Analytics
Only calculate from real, linked records. Separate actuals from targets and forecasts; expose filters, definitions and drill-through. Do not present seeded demo numbers as business performance.

## Visual system

- Brand: FALCON ONE INSIGHT with the supplied Falcon emblem.
- Palette: Falcon One blue and red as primary accents, white surfaces, deep navy text, restrained green for positive states, neutral greys for supporting UI.
- Desktop: fixed 252px navigation rail, clear top-level page title, generous content width, consistent 12–16px card spacing and readable typography.
- Mobile: slide-out navigation, stacked cards, compact filters and full-width primary actions; no horizontal page scrolling.
- Accessibility: visible focus, semantic labels, keyboard-operable controls, sufficient contrast, touch targets and scalable text.
- Avoid clutter, excessive KPI cards, tiny text, duplicate navigation and decorative charts without actionable meaning.

## Architecture and delivery sequence

### Phase 1 — Application shell and design foundation
- Shared responsive navigation and grouped information architecture.
- Consistent brand and emblem placement.
- Persistent Command Centre access and active-module indication.
- Desktop-first layout rules and mobile drawer.
- Shared typography, spacing, surfaces, controls and status styles.

### Phase 2 — Workflow-first module redesign
Redesign the Command Centre, Discovery, Company Intelligence and CRM first. Then align Outreach, Pipeline, Quotations, Clients, Tasks, Referrals, Analytics, Imports and Settings to the same interaction patterns. Preserve existing records and export/backup paths during migration.

### Phase 3 — Reliable shared data foundation
Use a central database and authenticated workspace with role-based access, record relationships, audit history, validation, backups and safe migrations. The current static HTML/localStorage prototype is not a shared multi-user production CRM. Do not silently replace or discard browser-stored records.

### Phase 4 — Real intelligence and integrations
Connect approved company-data/search providers and enrichment sources. Store source URLs, retrieval dates and verification states. Add provider integrations for email/calendar only after permissions and account configuration are in place.

### Phase 5 — Controlled automation
Add human-approved outreach, follow-up tasks, stage-based workflows, notifications and scheduled reports. Log actions, failures and retries. No unapproved external communication.

### Phase 6 — Reporting and operational readiness
Validate metrics against source records, test permissions and data migrations, perform desktop/mobile and accessibility checks, and run deployment smoke tests before production release.

## Current implementation boundary

This branch begins Phase 1 by replacing the inconsistent shared navigation with a grouped, persistent, responsive application shell. Existing module business logic and localStorage data remain in place for now. This is a staged redesign, not a claim that backend persistence, live research, authentication, email sending or multi-user operation already exist.

## Acceptance checklist

- [ ] Command Centre is always visible in the main navigation.
- [ ] Navigation and brand are consistent on every module.
- [ ] Desktop screens use available width without unnecessary horizontal scrolling.
- [ ] Mobile navigation opens, closes and returns focus/accessibility state correctly.
- [ ] Each module has one clear primary action and an obvious next step.
- [ ] Direct-client and MSP/technology-partner records and campaigns remain distinct.
- [ ] Sample, inferred and verified data are visibly distinguished.
- [ ] Existing local data can be exported and migrated without loss.
- [ ] Shared backend, permissions, integrations and audit history are tested before production claims.
