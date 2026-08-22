export type RoleKey =
  | 'entity-admin'
  | 'contributor'
  | 'viewer'
  | 'assessor'
  | 'lead-assessor'
  | 'assessment-manager'
  | 'final-approver'
  | 'super-admin';

export type DemoRole = {
  key: RoleKey;
  label: string;
  zone: 'Entity Area' | 'Restricted Internal Area';
  href: string;
  summary: string;
};

export const roleCatalog: DemoRole[] = [
  {
    key: 'entity-admin',
    label: 'Entity Admin',
    zone: 'Entity Area',
    href: '/entity-admin',
    summary: 'Owns self-assessment progress, readiness, and submission preparation.',
  },
  {
    key: 'contributor',
    label: 'Contributor',
    zone: 'Entity Area',
    href: '/contributor',
    summary: 'Handles assigned questionnaire, inventory, and evidence contribution tasks.',
  },
  {
    key: 'viewer',
    label: 'Viewer',
    zone: 'Entity Area',
    href: '/viewer',
    summary: 'Reviews assessment progress and summaries in read-only mode.',
  },
  {
    key: 'assessor',
    label: 'Assessor',
    zone: 'Restricted Internal Area',
    href: '/assessor',
    summary: 'Reviews assigned entities, verifies evidence, and opens revision threads.',
  },
  {
    key: 'lead-assessor',
    label: 'Lead Assessor',
    zone: 'Restricted Internal Area',
    href: '/lead-assessor',
    summary: 'Consolidates technical review completion and sign-off readiness.',
  },
  {
    key: 'assessment-manager',
    label: 'Assessment Manager',
    zone: 'Restricted Internal Area',
    href: '/assessment-manager',
    summary: 'Monitors workload, assignments, and portfolio-level assessment execution.',
  },
  {
    key: 'final-approver',
    label: 'Final Approver',
    zone: 'Restricted Internal Area',
    href: '/final-approver',
    summary: 'Approves or returns assessments for revision without editing results.',
  },
  {
    key: 'super-admin',
    label: 'Super Admin',
    zone: 'Restricted Internal Area',
    href: '/super-admin',
    summary: 'Oversees platform administration, provisioning, and versioned operations.',
  },
];
