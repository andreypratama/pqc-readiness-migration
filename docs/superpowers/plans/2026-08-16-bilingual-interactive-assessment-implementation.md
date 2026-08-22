# Bilingual Interactive Assessment Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a bilingual PQC assessment demo with interactive K1-K5, Evidence, Review, and Submit workflows that persist draft data in `localStorage`, while upgrading the PRD for backend implementation readiness.

**Architecture:** Add two shared frontend layers: a language provider for Indonesian/English copy and an assessment draft provider for normalized local persistence. Replace static assessment display cards with form-driven pages that read and write a shared draft model, then expand `prd.md` with backend-facing domain, lifecycle, validation, and API guidance.

**Tech Stack:** React, TypeScript, React Router, Vitest, Testing Library, Vite, Docker Compose, browser `localStorage`

## Global Constraints

- The workbook remains an operational reference, not the final rules authority.
- The demo must remain runnable as a static frontend and via Docker Compose.
- Persistence is local only and must work without a backend service.
- The resulting frontend model should be easy to map into future backend contracts.
- Do not execute workbook macros or VBA.
- Do not present demo preview logic as canonical scoring truth.

---

## File Structure

### Shared app infrastructure

- Create: `frontend/src/i18n/messages.ts`
- Create: `frontend/src/i18n/types.ts`
- Create: `frontend/src/context/LanguageContext.tsx`
- Create: `frontend/src/context/AssessmentDraftContext.tsx`
- Create: `frontend/src/data/assessmentDraft.ts`
- Create: `frontend/src/data/assessmentFormCatalog.ts`
- Create: `frontend/src/utils/localStorage.ts`

### Shared form and page building blocks

- Create: `frontend/src/components/forms/LanguageSwitcher.tsx`
- Create: `frontend/src/components/forms/FormField.tsx`
- Create: `frontend/src/components/forms/FormSection.tsx`
- Create: `frontend/src/components/forms/RepeatableTableField.tsx`
- Create: `frontend/src/components/forms/AutosaveBadge.tsx`
- Create: `frontend/src/components/forms/ValidationSummary.tsx`

### Existing app shell and route integration

- Modify: `frontend/src/main.tsx`
- Modify: `frontend/src/app/App.tsx`
- Modify: `frontend/src/app/routes.tsx`
- Modify: `frontend/src/components/layout/AppShell.tsx`
- Modify: `frontend/src/components/layout/TopBar.tsx`
- Modify: `frontend/src/components/layout/ProgressNav.tsx`
- Modify: `frontend/src/components/layout/InsightRail.tsx`
- Modify: `frontend/src/components/ui/SectionCard.tsx`
- Modify: `frontend/src/styles/layout.css`
- Modify: `frontend/src/styles/base.css`

### Assessment pages and section-specific components

- Create: `frontend/src/components/assessment/K1IdentityForm.tsx`
- Create: `frontend/src/components/assessment/K21ProfileForm.tsx`
- Create: `frontend/src/components/assessment/K22SupplierForm.tsx`
- Create: `frontend/src/components/assessment/K23MigrationTeamForm.tsx`
- Create: `frontend/src/components/assessment/K31SystemInventoryForm.tsx`
- Create: `frontend/src/components/assessment/K32SbomForm.tsx`
- Create: `frontend/src/components/assessment/K33CbomForm.tsx`
- Create: `frontend/src/components/assessment/K41QuantumWeaknessForm.tsx`
- Create: `frontend/src/components/assessment/K42ImpactAnalysisForm.tsx`
- Create: `frontend/src/components/assessment/K43MigrationEffortForm.tsx`
- Create: `frontend/src/components/assessment/K5MaturityForm.tsx`
- Create: `frontend/src/components/assessment/EvidenceManagerForm.tsx`
- Create: `frontend/src/components/assessment/SubmitChecklistForm.tsx`
- Modify: `frontend/src/pages/AssessmentOverviewPage.tsx`
- Modify: `frontend/src/pages/K1Page.tsx`
- Modify: `frontend/src/pages/K2Page.tsx`
- Modify: `frontend/src/pages/K3Page.tsx`
- Modify: `frontend/src/pages/K4Page.tsx`
- Modify: `frontend/src/pages/K5Page.tsx`
- Modify: `frontend/src/pages/EvidencePage.tsx`
- Modify: `frontend/src/pages/ReviewPage.tsx`
- Modify: `frontend/src/pages/SubmitPage.tsx`

### Bilingualization of role-based demo pages

- Modify: `frontend/src/pages/RoleLandingPage.tsx`
- Modify: `frontend/src/pages/EntityDashboardPage.tsx`
- Modify: `frontend/src/pages/ContributorDashboardPage.tsx`
- Modify: `frontend/src/pages/ContributorTaskPage.tsx`
- Modify: `frontend/src/pages/ViewerDashboardPage.tsx`
- Modify: `frontend/src/pages/ViewerSummaryPage.tsx`
- Modify: `frontend/src/pages/AssessorDashboardPage.tsx`
- Modify: `frontend/src/pages/AssessorReviewPage.tsx`
- Modify: `frontend/src/pages/LeadAssessorDashboardPage.tsx`
- Modify: `frontend/src/pages/AssessmentManagerDashboardPage.tsx`
- Modify: `frontend/src/pages/FinalApproverQueuePage.tsx`
- Modify: `frontend/src/pages/FinalApproverDecisionPage.tsx`
- Modify: `frontend/src/pages/SuperAdminDashboardPage.tsx`
- Modify: `frontend/src/components/roles/RoleCard.tsx`
- Modify: `frontend/src/data/mockRoleWorkspaces.ts`
- Modify: `frontend/src/data/mockRoles.ts`

### Tests and docs

- Create: `frontend/src/context/LanguageContext.test.tsx`
- Create: `frontend/src/context/AssessmentDraftContext.test.tsx`
- Create: `frontend/src/pages/AssessmentFlow.test.tsx`
- Modify: `frontend/src/app/App.test.tsx`
- Modify: `frontend/src/pages/RolePages.test.tsx`
- Modify: `prd.md`

---

### Task 1: Shared Language and Draft Persistence Infrastructure

**Files:**
- Create: `frontend/src/i18n/types.ts`
- Create: `frontend/src/i18n/messages.ts`
- Create: `frontend/src/utils/localStorage.ts`
- Create: `frontend/src/data/assessmentDraft.ts`
- Create: `frontend/src/context/LanguageContext.tsx`
- Create: `frontend/src/context/AssessmentDraftContext.tsx`
- Modify: `frontend/src/main.tsx`
- Test: `frontend/src/context/LanguageContext.test.tsx`
- Test: `frontend/src/context/AssessmentDraftContext.test.tsx`

**Interfaces:**
- Consumes: React app entry from `frontend/src/main.tsx`
- Produces: `type AppLanguage = 'id' | 'en'`
- Produces: `type AssessmentDraft`
- Produces: `function createInitialAssessmentDraft(): AssessmentDraft`
- Produces: `function LanguageProvider(props: { children: ReactNode }): JSX.Element`
- Produces: `function useLanguage(): { language: AppLanguage; setLanguage: (language: AppLanguage) => void; t: (key: TranslationKey) => string }`
- Produces: `function AssessmentDraftProvider(props: { children: ReactNode }): JSX.Element`
- Produces: `function useAssessmentDraft(): { draft: AssessmentDraft; updateDraft: (updater: (current: AssessmentDraft) => AssessmentDraft) => void; resetDraft: () => void; lastSavedAt: string | null }`

- [ ] **Step 1: Write the failing language and persistence tests**

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { LanguageProvider, useLanguage } from './LanguageContext';

function Probe() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <>
      <span>{language}</span>
      <button onClick={() => setLanguage('en')}>{t('common.language.english')}</button>
    </>
  );
}

describe('LanguageContext', () => {
  it('persists the selected language to localStorage', () => {
    render(
      <LanguageProvider>
        <Probe />
      </LanguageProvider>,
    );

    fireEvent.click(screen.getByRole('button', { name: /english/i }));

    expect(screen.getByText('en')).toBeInTheDocument();
    expect(window.localStorage.getItem('pqc-demo-language')).toBe('en');
  });
});
```

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { AssessmentDraftProvider, useAssessmentDraft } from './AssessmentDraftContext';

function DraftProbe() {
  const { draft, updateDraft } = useAssessmentDraft();
  return (
    <>
      <span>{draft.k1Identity.organizationName}</span>
      <button
        onClick={() =>
          updateDraft((current) => ({
            ...current,
            k1Identity: { ...current.k1Identity, organizationName: 'BSSN Demo' },
          }))
        }
      >
        change
      </button>
    </>
  );
}

describe('AssessmentDraftContext', () => {
  it('saves edited draft values to localStorage', () => {
    render(
      <AssessmentDraftProvider>
        <DraftProbe />
      </AssessmentDraftProvider>,
    );

    screen.getByRole('button', { name: /change/i }).click();

    expect(screen.getByText('BSSN Demo')).toBeInTheDocument();
    expect(window.localStorage.getItem('pqc-demo-assessment-draft')).toContain('BSSN Demo');
  });
});
```

- [ ] **Step 2: Run tests to verify they fail**

Run: `npm test -- --run frontend/src/context/LanguageContext.test.tsx frontend/src/context/AssessmentDraftContext.test.tsx`

Expected: FAIL because `LanguageContext.tsx`, `AssessmentDraftContext.tsx`, and the exposed hooks do not exist yet.

- [ ] **Step 3: Write the minimal infrastructure implementation**

```tsx
// frontend/src/i18n/types.ts
export type AppLanguage = 'id' | 'en';
export type TranslationKey =
  | 'common.language.indonesia'
  | 'common.language.english'
  | 'common.autosave.saved'
  | 'landing.title';
```

```tsx
// frontend/src/context/LanguageContext.tsx
const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<AppLanguage>(() => loadLanguage());

  const setLanguage = (next: AppLanguage) => {
    setLanguageState(next);
    saveLanguage(next);
  };

  const t = (key: TranslationKey) => messages[language][key];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
```

```tsx
// frontend/src/context/AssessmentDraftContext.tsx
const AssessmentDraftContext = createContext<AssessmentDraftContextValue | null>(null);

export function AssessmentDraftProvider({ children }: { children: ReactNode }) {
  const [draft, setDraft] = useState<AssessmentDraft>(() => loadDraft() ?? createInitialAssessmentDraft());
  const [lastSavedAt, setLastSavedAt] = useState<string | null>(null);

  const updateDraft = (updater: (current: AssessmentDraft) => AssessmentDraft) => {
    setDraft((current) => {
      const next = updater(current);
      saveDraft(next);
      setLastSavedAt(new Date().toISOString());
      return next;
    });
  };

  return (
    <AssessmentDraftContext.Provider value={{ draft, updateDraft, resetDraft, lastSavedAt }}>
      {children}
    </AssessmentDraftContext.Provider>
  );
}
```

```tsx
// frontend/src/main.tsx
root.render(
  <StrictMode>
    <LanguageProvider>
      <AssessmentDraftProvider>
        <App />
      </AssessmentDraftProvider>
    </LanguageProvider>
  </StrictMode>,
);
```

- [ ] **Step 4: Run tests to verify they pass**

Run: `npm test -- --run frontend/src/context/LanguageContext.test.tsx frontend/src/context/AssessmentDraftContext.test.tsx`

Expected: PASS with both provider tests green and no TypeScript errors.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/i18n/types.ts frontend/src/i18n/messages.ts frontend/src/utils/localStorage.ts frontend/src/data/assessmentDraft.ts frontend/src/context/LanguageContext.tsx frontend/src/context/AssessmentDraftContext.tsx frontend/src/context/LanguageContext.test.tsx frontend/src/context/AssessmentDraftContext.test.tsx frontend/src/main.tsx
git commit -m "feat: add language and draft persistence infrastructure"
```

### Task 2: Shell Integration, Shared Form Primitives, and Assessment Navigation

**Files:**
- Create: `frontend/src/components/forms/LanguageSwitcher.tsx`
- Create: `frontend/src/components/forms/FormField.tsx`
- Create: `frontend/src/components/forms/FormSection.tsx`
- Create: `frontend/src/components/forms/RepeatableTableField.tsx`
- Create: `frontend/src/components/forms/AutosaveBadge.tsx`
- Create: `frontend/src/components/forms/ValidationSummary.tsx`
- Create: `frontend/src/data/assessmentFormCatalog.ts`
- Modify: `frontend/src/components/layout/AppShell.tsx`
- Modify: `frontend/src/components/layout/TopBar.tsx`
- Modify: `frontend/src/components/layout/ProgressNav.tsx`
- Modify: `frontend/src/components/layout/InsightRail.tsx`
- Modify: `frontend/src/components/ui/SectionCard.tsx`
- Modify: `frontend/src/pages/AssessmentOverviewPage.tsx`
- Modify: `frontend/src/styles/layout.css`
- Modify: `frontend/src/styles/base.css`
- Test: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes: `useLanguage()`, `useAssessmentDraft()`
- Produces: `function LanguageSwitcher(): JSX.Element`
- Produces: `function FormField(props: { label: string; hint?: string; children: ReactNode }): JSX.Element`
- Produces: `type AssessmentSectionKey = 'k1' | 'k21' | 'k22' | 'k23' | 'k31' | 'k32' | 'k33' | 'k41' | 'k42' | 'k43' | 'k5' | 'evidence' | 'review' | 'submit'`
- Produces: `const assessmentFormCatalog: AssessmentFormMeta[]`

- [ ] **Step 1: Write the failing shell/navigation test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App', () => {
  it('shows a language switcher on the landing page and expanded assessment navigation labels', () => {
    render(<App />);

    expect(screen.getByRole('button', { name: /indonesia/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /english/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run frontend/src/app/App.test.tsx`

Expected: FAIL because the language switcher and new shell plumbing do not exist yet.

- [ ] **Step 3: Implement shared form primitives and shell integration**

```tsx
// frontend/src/components/forms/LanguageSwitcher.tsx
export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className="language-switcher" role="group" aria-label="Language switcher">
      <button type="button" className={language === 'id' ? 'is-active' : ''} onClick={() => setLanguage('id')}>
        {t('common.language.indonesia')}
      </button>
      <button type="button" className={language === 'en' ? 'is-active' : ''} onClick={() => setLanguage('en')}>
        {t('common.language.english')}
      </button>
    </div>
  );
}
```

```tsx
// frontend/src/components/layout/TopBar.tsx
<div className="top-bar-meta">
  <LanguageSwitcher />
  <AutosaveBadge />
  {workspace?.primaryAction ? <Link className="primary-link" to={workspace.primaryAction.href}>{workspace.primaryAction.label}</Link> : null}
</div>
```

```ts
// frontend/src/data/assessmentFormCatalog.ts
export const assessmentFormCatalog = [
  { key: 'k1', href: '/entity-admin/assessment/k1' },
  { key: 'k21', href: '/entity-admin/assessment/k2' },
  { key: 'k31', href: '/entity-admin/assessment/k3' },
  { key: 'k41', href: '/entity-admin/assessment/k4' },
  { key: 'k5', href: '/entity-admin/assessment/k5' },
  { key: 'evidence', href: '/entity-admin/assessment/evidence' },
  { key: 'review', href: '/entity-admin/assessment/review' },
  { key: 'submit', href: '/entity-admin/assessment/submit' },
] as const;
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run frontend/src/app/App.test.tsx`

Expected: PASS with the language switcher present on the landing page.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/components/forms/LanguageSwitcher.tsx frontend/src/components/forms/FormField.tsx frontend/src/components/forms/FormSection.tsx frontend/src/components/forms/RepeatableTableField.tsx frontend/src/components/forms/AutosaveBadge.tsx frontend/src/components/forms/ValidationSummary.tsx frontend/src/data/assessmentFormCatalog.ts frontend/src/components/layout/AppShell.tsx frontend/src/components/layout/TopBar.tsx frontend/src/components/layout/ProgressNav.tsx frontend/src/components/layout/InsightRail.tsx frontend/src/components/ui/SectionCard.tsx frontend/src/pages/AssessmentOverviewPage.tsx frontend/src/styles/layout.css frontend/src/styles/base.css frontend/src/app/App.test.tsx
git commit -m "feat: add bilingual shell and shared form scaffolding"
```

### Task 3: Convert K1 and K2 into Interactive Workbook-Aligned Forms

**Files:**
- Create: `frontend/src/components/assessment/K1IdentityForm.tsx`
- Create: `frontend/src/components/assessment/K21ProfileForm.tsx`
- Create: `frontend/src/components/assessment/K22SupplierForm.tsx`
- Create: `frontend/src/components/assessment/K23MigrationTeamForm.tsx`
- Modify: `frontend/src/pages/K1Page.tsx`
- Modify: `frontend/src/pages/K2Page.tsx`
- Modify: `frontend/src/data/assessmentDraft.ts`
- Modify: `frontend/src/i18n/messages.ts`
- Test: `frontend/src/pages/AssessmentFlow.test.tsx`

**Interfaces:**
- Consumes: `useAssessmentDraft()`, `FormField`, `FormSection`, `RepeatableTableField`
- Produces: `function K1IdentityForm(): JSX.Element`
- Produces: `function K21ProfileForm(): JSX.Element`
- Produces: `function K22SupplierForm(): JSX.Element`
- Produces: `function K23MigrationTeamForm(): JSX.Element`
- Produces: `draft.k1Identity`, `draft.k2Profile`, `draft.k2Suppliers`, `draft.k2MigrationTeam`

- [ ] **Step 1: Write the failing K1/K2 interaction test**

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { App } from '../app/App';

describe('Assessment flow', () => {
  it('lets users fill K1 and add a supplier in K2', async () => {
    render(
      <MemoryRouter initialEntries={['/entity-admin/assessment/k1']}>
        <App />
      </MemoryRouter>,
    );

    fireEvent.change(screen.getByLabelText(/nama organisasi|organization name/i), {
      target: { value: 'Kementerian Demo PQC' },
    });

    expect(window.localStorage.getItem('pqc-demo-assessment-draft')).toContain('Kementerian Demo PQC');
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run frontend/src/pages/AssessmentFlow.test.tsx`

Expected: FAIL because K1 and K2 still render read-only content instead of form controls.

- [ ] **Step 3: Implement K1 and K2 forms with repeatable supplier and team records**

```tsx
// frontend/src/components/assessment/K1IdentityForm.tsx
<FormSection title={t('assessment.k1.title')} description={t('assessment.k1.description')}>
  <FormField label={t('assessment.k1.organizationName')}>
    <input
      value={draft.k1Identity.organizationName}
      onChange={(event) =>
        updateDraft((current) => ({
          ...current,
          k1Identity: { ...current.k1Identity, organizationName: event.target.value },
        }))
      }
    />
  </FormField>
</FormSection>
```

```tsx
// frontend/src/components/assessment/K22SupplierForm.tsx
<button
  type="button"
  onClick={() =>
    updateDraft((current) => ({
      ...current,
      k2Suppliers: [...current.k2Suppliers, createEmptySupplier()],
    }))
  }
>
  {t('assessment.k22.addSupplier')}
</button>
```

```tsx
// frontend/src/components/assessment/K23MigrationTeamForm.tsx
<RepeatableTableField
  rows={draft.k2MigrationTeam.members}
  onAdd={() =>
    updateDraft((current) => ({
      ...current,
      k2MigrationTeam: {
        ...current.k2MigrationTeam,
        members: [...current.k2MigrationTeam.members, createEmptyMigrationMember()],
      },
    }))
  }
/>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run frontend/src/pages/AssessmentFlow.test.tsx`

Expected: PASS with K1 input values persisted and K2 repeatable collections renderable.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/components/assessment/K1IdentityForm.tsx frontend/src/components/assessment/K21ProfileForm.tsx frontend/src/components/assessment/K22SupplierForm.tsx frontend/src/components/assessment/K23MigrationTeamForm.tsx frontend/src/pages/K1Page.tsx frontend/src/pages/K2Page.tsx frontend/src/data/assessmentDraft.ts frontend/src/i18n/messages.ts frontend/src/pages/AssessmentFlow.test.tsx
git commit -m "feat: add interactive K1 and K2 assessment forms"
```

### Task 4: Convert K3 and K4 into Interactive Inventory and Per-System Assessment Workflows

**Files:**
- Create: `frontend/src/components/assessment/K31SystemInventoryForm.tsx`
- Create: `frontend/src/components/assessment/K32SbomForm.tsx`
- Create: `frontend/src/components/assessment/K33CbomForm.tsx`
- Create: `frontend/src/components/assessment/K41QuantumWeaknessForm.tsx`
- Create: `frontend/src/components/assessment/K42ImpactAnalysisForm.tsx`
- Create: `frontend/src/components/assessment/K43MigrationEffortForm.tsx`
- Modify: `frontend/src/pages/K3Page.tsx`
- Modify: `frontend/src/pages/K4Page.tsx`
- Modify: `frontend/src/data/assessmentDraft.ts`
- Modify: `frontend/src/i18n/messages.ts`
- Test: `frontend/src/pages/AssessmentFlow.test.tsx`

**Interfaces:**
- Consumes: `draft.k3Systems`, `draft.k3SbomItems`, `draft.k3CbomItems`, `draft.k4Assessments`
- Produces: `function createEmptySystem(): DraftSystem`
- Produces: `function createEmptySbomItem(systemId?: string): DraftSbomItem`
- Produces: `function createEmptyCbomItem(systemId?: string): DraftCbomItem`
- Produces: `function getOrCreateSystemAssessment(systemId: string): DraftK4Assessment`

- [ ] **Step 1: Write the failing K3/K4 interaction test**

```tsx
it('lets users add a system and edit its K4 answers', async () => {
  render(
    <MemoryRouter initialEntries={['/entity-admin/assessment/k3']}>
      <App />
    </MemoryRouter>,
  );

  fireEvent.click(screen.getByRole('button', { name: /add system/i }));
  fireEvent.change(screen.getByLabelText(/nama sistem|system name/i), {
    target: { value: 'Gateway Tanda Tangan' },
  });

  expect(window.localStorage.getItem('pqc-demo-assessment-draft')).toContain('Gateway Tanda Tangan');
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run frontend/src/pages/AssessmentFlow.test.tsx`

Expected: FAIL because K3 and K4 do not yet provide editable controls backed by the draft store.

- [ ] **Step 3: Implement K3 and K4 interactive flows**

```tsx
// frontend/src/components/assessment/K31SystemInventoryForm.tsx
<button type="button" onClick={handleAddSystem}>
  {t('assessment.k31.addSystem')}
</button>

{draft.k3Systems.map((system) => (
  <FormField key={system.id} label={t('assessment.k31.systemName')}>
    <input
      value={system.name}
      onChange={(event) => updateSystem(system.id, { name: event.target.value })}
    />
  </FormField>
))}
```

```tsx
// frontend/src/components/assessment/K41QuantumWeaknessForm.tsx
<select
  value={selectedAssessment.answers.algorithmCatalogCoverage}
  onChange={(event) => updateK41Answer(selectedSystemId, 'algorithmCatalogCoverage', event.target.value)}
>
  <option value="yes">Yes</option>
  <option value="no">No</option>
</select>
```

```tsx
// frontend/src/pages/K4Page.tsx
<>
  <K41QuantumWeaknessForm />
  <K42ImpactAnalysisForm />
  <K43MigrationEffortForm />
</>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run frontend/src/pages/AssessmentFlow.test.tsx`

Expected: PASS with local draft updates reflecting K3 and K4 edits.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/components/assessment/K31SystemInventoryForm.tsx frontend/src/components/assessment/K32SbomForm.tsx frontend/src/components/assessment/K33CbomForm.tsx frontend/src/components/assessment/K41QuantumWeaknessForm.tsx frontend/src/components/assessment/K42ImpactAnalysisForm.tsx frontend/src/components/assessment/K43MigrationEffortForm.tsx frontend/src/pages/K3Page.tsx frontend/src/pages/K4Page.tsx frontend/src/data/assessmentDraft.ts frontend/src/i18n/messages.ts frontend/src/pages/AssessmentFlow.test.tsx
git commit -m "feat: add interactive K3 and K4 assessment workflows"
```

### Task 5: Convert K5, Evidence, Review, and Submit into Interactive End-to-End Flow

**Files:**
- Create: `frontend/src/components/assessment/K5MaturityForm.tsx`
- Create: `frontend/src/components/assessment/EvidenceManagerForm.tsx`
- Create: `frontend/src/components/assessment/SubmitChecklistForm.tsx`
- Modify: `frontend/src/pages/K5Page.tsx`
- Modify: `frontend/src/pages/EvidencePage.tsx`
- Modify: `frontend/src/pages/ReviewPage.tsx`
- Modify: `frontend/src/pages/SubmitPage.tsx`
- Modify: `frontend/src/i18n/messages.ts`
- Test: `frontend/src/pages/AssessmentFlow.test.tsx`

**Interfaces:**
- Consumes: `draft.k5MaturityAnswers`, `draft.evidenceItems`, `draft.reviewState`, `draft.submissionState`
- Produces: `function buildValidationIssues(draft: AssessmentDraft, language: AppLanguage): ValidationIssue[]`
- Produces: `function SubmitChecklistForm(): JSX.Element`

- [ ] **Step 1: Write the failing K5/Review/Submit test**

```tsx
it('shows validation warnings until required submit acknowledgements are completed', async () => {
  render(
    <MemoryRouter initialEntries={['/entity-admin/assessment/submit']}>
      <App />
    </MemoryRouter>,
  );

  expect(screen.getByText(/review blockers|blokir tinjauan/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /submit self-assessment|kirim self-assessment/i })).toBeDisabled();
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run frontend/src/pages/AssessmentFlow.test.tsx`

Expected: FAIL because submit readiness is still static and not wired to interactive validation state.

- [ ] **Step 3: Implement K5 inputs, evidence manager, review validation, and submit checklist**

```tsx
// frontend/src/components/assessment/K5MaturityForm.tsx
{draft.k5MaturityAnswers.map((answer) => (
  <FormField key={answer.domainKey} label={answer.domainLabel}>
    <select value={answer.level} onChange={(event) => updateMaturityLevel(answer.domainKey, event.target.value)}>
      <option value="0">0</option>
      <option value="1">1</option>
      <option value="2">2</option>
      <option value="3">3</option>
      <option value="4">4</option>
      <option value="5">5</option>
    </select>
  </FormField>
))}
```

```tsx
// frontend/src/pages/ReviewPage.tsx
const issues = buildValidationIssues(draft, language);
return <ValidationSummary issues={issues} />;
```

```tsx
// frontend/src/pages/SubmitPage.tsx
const canSubmit = issues.every((issue) => issue.severity !== 'error') && draft.submissionState.acknowledged;
<button className="primary-link primary-button" type="button" disabled={!canSubmit} onClick={markSubmitted}>
  {t('assessment.submit.cta')}
</button>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npm test -- --run frontend/src/pages/AssessmentFlow.test.tsx`

Expected: PASS with validation-driven submit state and interactive evidence/review flow.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/components/assessment/K5MaturityForm.tsx frontend/src/components/assessment/EvidenceManagerForm.tsx frontend/src/components/assessment/SubmitChecklistForm.tsx frontend/src/pages/K5Page.tsx frontend/src/pages/EvidencePage.tsx frontend/src/pages/ReviewPage.tsx frontend/src/pages/SubmitPage.tsx frontend/src/i18n/messages.ts frontend/src/pages/AssessmentFlow.test.tsx
git commit -m "feat: add interactive K5 evidence review and submit flow"
```

### Task 6: Bilingualize Remaining Role Pages and Strengthen PRD for Backend Readiness

**Files:**
- Modify: `frontend/src/pages/RoleLandingPage.tsx`
- Modify: `frontend/src/pages/EntityDashboardPage.tsx`
- Modify: `frontend/src/pages/ContributorDashboardPage.tsx`
- Modify: `frontend/src/pages/ContributorTaskPage.tsx`
- Modify: `frontend/src/pages/ViewerDashboardPage.tsx`
- Modify: `frontend/src/pages/ViewerSummaryPage.tsx`
- Modify: `frontend/src/pages/AssessorDashboardPage.tsx`
- Modify: `frontend/src/pages/AssessorReviewPage.tsx`
- Modify: `frontend/src/pages/LeadAssessorDashboardPage.tsx`
- Modify: `frontend/src/pages/AssessmentManagerDashboardPage.tsx`
- Modify: `frontend/src/pages/FinalApproverQueuePage.tsx`
- Modify: `frontend/src/pages/FinalApproverDecisionPage.tsx`
- Modify: `frontend/src/pages/SuperAdminDashboardPage.tsx`
- Modify: `frontend/src/components/roles/RoleCard.tsx`
- Modify: `frontend/src/data/mockRoleWorkspaces.ts`
- Modify: `frontend/src/data/mockRoles.ts`
- Modify: `prd.md`
- Modify: `frontend/src/pages/RolePages.test.tsx`
- Test: `frontend/src/pages/RolePages.test.tsx`

**Interfaces:**
- Consumes: `useLanguage()`, `messages`
- Produces: bilingual copy across all pages
- Produces: PRD sections for domain model, state transitions, ownership, dual-layer results, API draft, persistence expectations, validation layers, and discrepancy hooks

- [ ] **Step 1: Write the failing bilingual role page test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from '../app/App';

describe('Role pages', () => {
  it('switches the landing page heading from English to Indonesian', () => {
    render(<App />);
    screen.getByRole('button', { name: /indonesia/i }).click();
    expect(screen.getByRole('heading', { name: /pilih peran demo/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npm test -- --run frontend/src/pages/RolePages.test.tsx`

Expected: FAIL because role pages still hardcode English copy.

- [ ] **Step 3: Implement bilingual role copy and expand the PRD**

```tsx
// frontend/src/pages/RoleLandingPage.tsx
const { t } = useLanguage();
<h1>{t('landing.title')}</h1>
```

```md
<!-- prd.md -->
## Canonical Domain Model

- Entity
- Assessment Cycle
- Assessment
- Assessment Section Answer
- Supplier Organization
- Migration Team Member
- System Inventory Item
- SBOM Item
- CBOM Item
- K4 System Assessment
- Maturity Answer
- Evidence Item
- Validation Result
- Revision Request
- Approval Decision
```

- [ ] **Step 4: Run tests and documentation verification**

Run: `npm test -- --run frontend/src/pages/RolePages.test.tsx`

Expected: PASS with Indonesian and English copy supported on the role landing flow.

Run: `rg -n "Canonical Domain Model|Dual-Layer Result Model|API Surface Draft|Validation Layers" prd.md`

Expected: MATCHES for all required backend-readiness sections in `prd.md`.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages/RoleLandingPage.tsx frontend/src/pages/EntityDashboardPage.tsx frontend/src/pages/ContributorDashboardPage.tsx frontend/src/pages/ContributorTaskPage.tsx frontend/src/pages/ViewerDashboardPage.tsx frontend/src/pages/ViewerSummaryPage.tsx frontend/src/pages/AssessorDashboardPage.tsx frontend/src/pages/AssessorReviewPage.tsx frontend/src/pages/LeadAssessorDashboardPage.tsx frontend/src/pages/AssessmentManagerDashboardPage.tsx frontend/src/pages/FinalApproverQueuePage.tsx frontend/src/pages/FinalApproverDecisionPage.tsx frontend/src/pages/SuperAdminDashboardPage.tsx frontend/src/components/roles/RoleCard.tsx frontend/src/data/mockRoleWorkspaces.ts frontend/src/data/mockRoles.ts frontend/src/pages/RolePages.test.tsx prd.md
git commit -m "feat: add bilingual role pages and backend-ready PRD sections"
```

### Task 7: Full Verification, Static Build Check, and Docker Demo Validation

**Files:**
- Modify: `frontend/src/app/App.test.tsx`
- Modify: `frontend/src/pages/AssessmentFlow.test.tsx`
- Modify: `frontend/src/pages/RolePages.test.tsx`

**Interfaces:**
- Consumes: all previous tasks
- Produces: verified green test suite and production build

- [ ] **Step 1: Add final integrated assertions to the test suite**

```tsx
it('restores draft state after remount from localStorage', () => {
  window.localStorage.setItem(
    'pqc-demo-assessment-draft',
    JSON.stringify({
      ...createInitialAssessmentDraft(),
      k1Identity: { ...createInitialAssessmentDraft().k1Identity, organizationName: 'Persisted Entity' },
    }),
  );

  render(<App />);

  expect(screen.getByDisplayValue(/persisted entity/i)).toBeInTheDocument();
});
```

- [ ] **Step 2: Run the full frontend test suite**

Run: `npm test -- --run`

Expected: PASS with language, persistence, role page, and interactive assessment coverage all green.

- [ ] **Step 3: Run the production build**

Run: `npm run build`

Expected: PASS with a generated `dist/` suitable for GitHub Pages deployment.

- [ ] **Step 4: Run Docker rebuild and local demo smoke test**

Run: `docker compose build`

Expected: PASS with the frontend image rebuilt successfully.

Run: `docker compose up -d`

Expected: PASS with the frontend container serving the latest build on `http://localhost:8080/`.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/app/App.test.tsx frontend/src/pages/AssessmentFlow.test.tsx frontend/src/pages/RolePages.test.tsx
git commit -m "test: verify bilingual interactive assessment demo"
```
