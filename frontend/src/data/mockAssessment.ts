export type Tone = 'neutral' | 'good' | 'warn' | 'danger';

export type Metric = {
  label: string;
  value: string;
  detail: string;
  tone: Tone;
};

export type SectionProgress = {
  key: string;
  title: string;
  href: string;
  summary: string;
  progress: string;
  tone: Tone;
};

export type QuestionItem = {
  prompt: string;
  answer: string;
  state: string;
  guidance: string;
};

export type MockSystem = {
  id: string;
  name: string;
  owner: string;
  status: string;
  sbom: string;
  cbom: string;
  derivedRisk: string;
  recommendation: string;
  quantumWeakness: string;
  impact: string;
  migrationEffort: string;
};

export type MaturityDomain = {
  title: string;
  selfLevel: string;
  verifiedLevel: string;
  evidenceCount: string;
};

export type EvidenceItem = {
  title: string;
  method: string;
  classification: string;
  status: string;
  detail: string;
};

export type ValidationIssue = {
  severity: 'Error' | 'Warning' | 'Info';
  message: string;
  href: string;
  actionLabel: string;
};

export const mockAssessment = {
  entityName: 'Kementerian Contoh Nasional',
  cycleLabel: 'Assessment Cycle 2027',
  instrumentVersion: 'Instrument v1.1',
  ruleSetVersion: 'Rule Set risk-v1.1',
  assessmentStatus: 'Draft in progress',
  completion: '68%',
  primaryCta: 'Continue Assessment',
  metrics: [
    { label: 'Systems Mapped', value: '247', detail: '31 require CBOM follow-up', tone: 'good' },
    { label: 'Evidence Gaps', value: '14', detail: '6 high-priority items still missing', tone: 'warn' },
    { label: 'Risk Review', value: '12 Acute', detail: 'Explainable calculation ready for review', tone: 'danger' },
    { label: 'Revision Threads', value: '0', detail: 'No open revision requests in self-assessment', tone: 'neutral' },
  ] satisfies Metric[],
  sections: [
    {
      key: 'k1',
      title: 'K1 Identity',
      href: '/entity-admin/assessment/k1',
      summary: 'Organization master profile and respondents are mapped.',
      progress: '4 of 5 prompts complete',
      tone: 'good',
    },
    {
      key: 'k2',
      title: 'K2 Organization Profile',
      href: '/entity-admin/assessment/k2',
      summary: 'Supplier profile and migration team details still need confirmation.',
      progress: '11 of 15 prompts complete',
      tone: 'warn',
    },
    {
      key: 'k3',
      title: 'K3 Systems & Crypto Inventory',
      href: '/entity-admin/assessment/k3',
      summary: 'System inventory is broad, but CBOM coverage is uneven.',
      progress: '247 systems, 31 CBOM gaps',
      tone: 'warn',
    },
    {
      key: 'k4',
      title: 'K4 Risk Assessment',
      href: '/entity-admin/assessment/k4',
      summary: 'Derived quantum-risk views are available for priority systems.',
      progress: '87 systems assessed this cycle',
      tone: 'danger',
    },
    {
      key: 'k5',
      title: 'K5 Maturity',
      href: '/entity-admin/assessment/k5',
      summary: 'Maturity ladder shows governance ahead of inventory fidelity.',
      progress: '8 domains reviewed',
      tone: 'good',
    },
  ] satisfies SectionProgress[],
  timeline: [
    'Assessment cycle opened on 14 January 2027',
    '247 systems cloned from 2026 baseline and marked for reconfirmation',
    'SBOM import preview completed for National Identity Gateway',
    'Validation warning raised for incomplete CBOM coverage',
  ],
  blockers: [
    'CBOM remains unavailable for 31 systems in the strategic service group.',
    'Two migration team roles still need legal basis evidence references.',
    'Impact justification for the payment switch has not been attached.',
  ],
  k1Questions: [
    {
      prompt: 'Who is the accountable entity admin for this cycle?',
      answer: 'Directorate of Digital Assurance',
      state: 'Complete',
      guidance: 'Use the formal organizational owner for this assessment cycle.',
    },
    {
      prompt: 'How many assessment-specific respondents are active?',
      answer: '6 respondents across governance, infrastructure, and operations',
      state: 'Complete',
      guidance: 'Respondents can span functions as long as accountability is explicit.',
    },
  ] satisfies QuestionItem[],
  k2Questions: [
    {
      prompt: 'Does the organization maintain a formal migration team?',
      answer: 'Yes, established under CIO decree 07/2026',
      state: 'Complete',
      guidance: 'Show legal basis and scope boundaries when available.',
    },
    {
      prompt: 'How many critical suppliers influence cryptographic migration scope?',
      answer: '4 strategic suppliers are tracked in the dependency list',
      state: 'Draft',
      guidance: 'Supplier entries are dynamic and should not be limited to workbook-style rows.',
    },
  ] satisfies QuestionItem[],
  systems: [
    {
      id: 'SYS-000021',
      name: 'National Identity Gateway',
      owner: 'Directorate Platform Services',
      status: 'Operational',
      sbom: 'Available',
      cbom: 'Partially Available',
      derivedRisk: 'Acute',
      recommendation: 'Prioritize algorithm inventory completion and migration roadmap.',
      quantumWeakness: '3 High',
      impact: '4 Severe',
      migrationEffort: '3 Extended',
    },
    {
      id: 'SYS-000104',
      name: 'Secure Mail Relay',
      owner: 'Government Messaging Unit',
      status: 'Operational',
      sbom: 'Available',
      cbom: 'Available',
      derivedRisk: 'High',
      recommendation: 'Validate hybrid support readiness with the primary vendor.',
      quantumWeakness: '2 Medium',
      impact: '3 Significant',
      migrationEffort: '3 Extended',
    },
    {
      id: 'SYS-000173',
      name: 'Civil Registry Archive',
      owner: 'Archival Services',
      status: 'Modernization Planned',
      sbom: 'Not Available',
      cbom: 'Unknown',
      derivedRisk: 'Medium',
      recommendation: 'Start inventory recovery before risk verification.',
      quantumWeakness: '1 Low',
      impact: '3 Significant',
      migrationEffort: '2 Moderate',
    },
  ] satisfies MockSystem[],
  maturityDomains: [
    { title: 'Collaboration', selfLevel: 'Level 3 Coordinated', verifiedLevel: 'Pending verification', evidenceCount: '2 evidence items' },
    { title: 'Awareness', selfLevel: 'Level 4 Operationalized', verifiedLevel: 'Pending verification', evidenceCount: '3 evidence items' },
    { title: 'Governance', selfLevel: 'Level 4 Operationalized', verifiedLevel: 'Pending verification', evidenceCount: '4 evidence items' },
    { title: 'Policy & Regulation', selfLevel: 'Level 2 Emerging', verifiedLevel: 'Pending verification', evidenceCount: '1 evidence item' },
    { title: 'PQC Availability', selfLevel: 'Level 2 Emerging', verifiedLevel: 'Pending verification', evidenceCount: '2 evidence items' },
    { title: 'Hybrid Approach', selfLevel: 'Level 3 Coordinated', verifiedLevel: 'Pending verification', evidenceCount: '1 evidence item' },
    { title: 'Cryptographic Security Strategy', selfLevel: 'Level 4 Operationalized', verifiedLevel: 'Pending verification', evidenceCount: '2 evidence items' },
    { title: 'PQC Migration Knowledge', selfLevel: 'Level 3 Coordinated', verifiedLevel: 'Pending verification', evidenceCount: '3 evidence items' },
  ] satisfies MaturityDomain[],
  evidenceItems: [
    {
      title: 'Migration Team Decree 07/2026',
      method: 'Referenced',
      classification: 'Internal',
      status: 'Sufficient',
      detail: 'Reference-only evidence linked to the legal basis for migration governance.',
    },
    {
      title: 'Crypto Architecture Workbook',
      method: 'Offline Verification',
      classification: 'Restricted',
      status: 'Partially Sufficient',
      detail: 'Verified offline by internal security lead because the document is limited-access.',
    },
    {
      title: 'SBOM Import Preview - Identity Gateway',
      method: 'Uploaded',
      classification: 'Confidential',
      status: 'Not Verified',
      detail: 'Preview is ready for confirmation before it becomes draft inventory content.',
    },
  ] satisfies EvidenceItem[],
  validationIssues: [
    {
      severity: 'Error',
      message: 'One critical system still lacks an accountable migration owner.',
      href: '/assessment/k1',
      actionLabel: 'Return to K1 Identity',
    },
    {
      severity: 'Warning',
      message: '31 systems have CBOM marked as unknown or partially available.',
      href: '/assessment/k3',
      actionLabel: 'Return to K3 Inventory',
    },
    {
      severity: 'Info',
      message: 'K5 governance maturity claims are ahead of current CBOM coverage.',
      href: '/assessment/k5',
      actionLabel: 'Review K5 Maturity',
    },
  ] satisfies ValidationIssue[],
};
