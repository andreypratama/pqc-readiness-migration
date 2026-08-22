import type { RoleKey } from './mockRoles';

export type WorkspaceLink = {
  label: string;
  href: string;
};

export type RoleWorkspace = {
  roleKey: RoleKey;
  title: string;
  zoneLabel: string;
  statusLabel: string;
  primaryAction: WorkspaceLink | null;
  navHeading: string;
  navItems: WorkspaceLink[];
  supportItems: WorkspaceLink[];
  insightHeading: string;
  insightItems: string[];
};

export const roleWorkspaces: Record<RoleKey, RoleWorkspace> = {
  'entity-admin': {
    roleKey: 'entity-admin',
    title: 'Entity Admin Workspace',
    zoneLabel: 'Entity Area',
    statusLabel: 'In progress',
    primaryAction: { label: 'Continue Assessment', href: '/entity-admin/assessment' },
    navHeading: 'Assessment sections',
    navItems: [
      { label: 'Dashboard', href: '/entity-admin' },
      { label: 'Assessment Overview', href: '/entity-admin/assessment' },
      { label: 'K1 Identity', href: '/entity-admin/assessment/k1' },
      { label: 'K2 Organization Profile', href: '/entity-admin/assessment/k2' },
      { label: 'K3 Systems & Crypto Inventory', href: '/entity-admin/assessment/k3' },
      { label: 'K4 Risk Assessment', href: '/entity-admin/assessment/k4' },
      { label: 'K5 Maturity', href: '/entity-admin/assessment/k5' },
    ],
    supportItems: [
      { label: 'Evidence Hub', href: '/entity-admin/assessment/evidence' },
      { label: 'Review & Validation', href: '/entity-admin/assessment/review' },
      { label: 'Submit Preview', href: '/entity-admin/assessment/submit' },
    ],
    insightHeading: 'Submission blockers',
    insightItems: [
      'CBOM remains unavailable for 31 systems in the strategic service group.',
      'Two migration team roles still need legal basis evidence references.',
      'Impact justification for the payment switch has not been attached.',
    ],
  },
  contributor: {
    roleKey: 'contributor',
    title: 'Contributor Workspace',
    zoneLabel: 'Entity Area',
    statusLabel: 'Assigned tasks open',
    primaryAction: { label: 'Open Assigned Tasks', href: '/contributor/tasks' },
    navHeading: 'Contribution workspace',
    navItems: [
      { label: 'Dashboard', href: '/contributor' },
      { label: 'Assigned Tasks', href: '/contributor/tasks' },
      { label: 'Evidence Contribution', href: '/contributor/evidence' },
    ],
    supportItems: [{ label: 'Return to Role Landing', href: '/' }],
    insightHeading: 'Assigned review queue',
    insightItems: [
      '3 questionnaire updates need response before resubmission.',
      '2 evidence requests are marked high priority.',
      '1 system inventory record is waiting for owner clarification.',
    ],
  },
  viewer: {
    roleKey: 'viewer',
    title: 'Viewer Workspace',
    zoneLabel: 'Entity Area',
    statusLabel: 'Read-only',
    primaryAction: { label: 'Open Assessment Summary', href: '/viewer/summary' },
    navHeading: 'Read-only workspace',
    navItems: [
      { label: 'Dashboard', href: '/viewer' },
      { label: 'Assessment Summary', href: '/viewer/summary' },
    ],
    supportItems: [{ label: 'Return to Role Landing', href: '/' }],
    insightHeading: 'Summary highlights',
    insightItems: [
      'Self-assessment remains in progress for the active 2027 cycle.',
      'K3 and K4 contain the highest number of unresolved items.',
    ],
  },
  assessor: {
    roleKey: 'assessor',
    title: 'Assessor Workspace',
    zoneLabel: 'Restricted Internal Area',
    statusLabel: 'Queue active',
    primaryAction: { label: 'Open Review Queue', href: '/assessor/reviews' },
    navHeading: 'Assigned review queue',
    navItems: [
      { label: 'Dashboard', href: '/assessor' },
      { label: 'Review Queue', href: '/assessor/reviews' },
      { label: 'Evidence Verification', href: '/assessor/evidence' },
    ],
    supportItems: [{ label: 'Return to Role Landing', href: '/' }],
    insightHeading: 'Review priorities',
    insightItems: [
      '5 assigned assessments are waiting for evidence verification.',
      '2 revision threads remain unresolved beyond due date.',
    ],
  },
  'lead-assessor': {
    roleKey: 'lead-assessor',
    title: 'Lead Assessor Workspace',
    zoneLabel: 'Restricted Internal Area',
    statusLabel: 'Sign-off pending',
    primaryAction: { label: 'Open Review Completion Board', href: '/lead-assessor/board' },
    navHeading: 'Technical sign-off',
    navItems: [
      { label: 'Dashboard', href: '/lead-assessor' },
      { label: 'Review Completion Board', href: '/lead-assessor/board' },
    ],
    supportItems: [{ label: 'Return to Role Landing', href: '/' }],
    insightHeading: 'Technical readiness',
    insightItems: [
      '1 entity is blocked by unresolved mandatory verification.',
      '3 assessments are ready for lead review consolidation.',
    ],
  },
  'assessment-manager': {
    roleKey: 'assessment-manager',
    title: 'Assessment Manager Workspace',
    zoneLabel: 'Restricted Internal Area',
    statusLabel: 'Portfolio active',
    primaryAction: { label: 'Open Workload View', href: '/assessment-manager/workload' },
    navHeading: 'Program operations',
    navItems: [
      { label: 'Dashboard', href: '/assessment-manager' },
      { label: 'Workload & Assignment', href: '/assessment-manager/workload' },
    ],
    supportItems: [{ label: 'Return to Role Landing', href: '/' }],
    insightHeading: 'Portfolio watchlist',
    insightItems: [
      '12 entities remain under active review this cycle.',
      'Assessor workload imbalance is visible across two regions.',
    ],
  },
  'final-approver': {
    roleKey: 'final-approver',
    title: 'Final Approver Workspace',
    zoneLabel: 'Restricted Internal Area',
    statusLabel: 'Decision queue',
    primaryAction: { label: 'Open Approval Queue', href: '/final-approver/queue' },
    navHeading: 'Approval decisions',
    navItems: [
      { label: 'Approval Queue', href: '/final-approver/queue' },
      { label: 'Decision Detail', href: '/final-approver/decision' },
    ],
    supportItems: [{ label: 'Return to Role Landing', href: '/' }],
    insightHeading: 'Executive review notes',
    insightItems: [
      'Approval actions are limited to approve or return for revision.',
      'Technical scoring remains read-only at this stage.',
    ],
  },
  'super-admin': {
    roleKey: 'super-admin',
    title: 'Super Admin Workspace',
    zoneLabel: 'Restricted Internal Area',
    statusLabel: 'Platform overview',
    primaryAction: { label: 'Open Platform Dashboard', href: '/super-admin' },
    navHeading: 'Platform administration',
    navItems: [
      { label: 'Dashboard', href: '/super-admin' },
      { label: 'Provisioning Summary', href: '/super-admin/provisioning' },
    ],
    supportItems: [{ label: 'Return to Role Landing', href: '/' }],
    insightHeading: 'Operational status',
    insightItems: [
      '4 new entity workspaces are pending provisioning review.',
      'Instrument publishing remains stable for v1.1.',
    ],
  },
};

export function getRoleWorkspace(roleKey: RoleKey): RoleWorkspace {
  return roleWorkspaces[roleKey];
}
