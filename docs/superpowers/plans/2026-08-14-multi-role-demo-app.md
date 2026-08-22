# Multi-Role Demo App Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Expand the current mockup into a single light-first demo app with a role landing page and role-specific workspaces for all major PRD roles.

**Architecture:** Keep the app as a static React + TypeScript + Vite SPA using hash routing, but refactor the current entity-only shell into a role-aware application shell. Centralize role metadata and page datasets in expanded mock-data modules, then hang each role journey off a consistent route namespace with shared UI primitives and role-specific dashboards or task views.

**Tech Stack:** React, TypeScript, Vite, React Router, Vitest, Testing Library, plain CSS, Docker Compose, Nginx

## Global Constraints

- remain frontend-only;
- preserve the existing PRD-aligned K1-K5 assessment structure;
- add role-aware entry, navigation, and workspace differences;
- support all major roles described in the PRD;
- remain deployable through `docker compose` and GitHub Pages;
- refine the visual design to a light-first enterprise UI that better matches the intended public-sector usage.
- The mockup will still not include real authentication, persistence, background jobs, uploads, or production workflow logic.
- Use a `light-first enterprise UI` with a calm and professional public-sector tone.
- body text at approximately 16px;
- visible focus states;
- semantic HTML;
- icons paired with text for states;
- keyboard-friendly navigation;
- contrast aligned to WCAG 2.2 AA targets;
- reduced motion support;
- readable density for long working sessions.
- important actions must not be icon-only;
- status must not rely on color alone;
- dense pages must still have strong sectional hierarchy;
- contextual help for technical terms should be brief and expandable;
- read-only roles must be clearly distinguishable from editing roles;
- restricted roles should feel authoritative but not intimidating;
- long sessions should feel calm rather than decorative.

---

### Task 1: Refactor the global design system and app shell to light-first enterprise UI

**Files:**
- Modify: `frontend/src/styles/tokens.css`
- Modify: `frontend/src/styles/base.css`
- Modify: `frontend/src/styles/layout.css`
- Modify: `frontend/src/components/layout/AppShell.tsx`
- Modify: `frontend/src/components/layout/TopBar.tsx`
- Modify: `frontend/src/components/layout/ProgressNav.tsx`
- Modify: `frontend/src/components/layout/InsightRail.tsx`
- Modify: `frontend/src/components/ui/StatusChip.tsx`
- Modify: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `App(): JSX.Element`
  - current `AppShell`, `TopBar`, `ProgressNav`, `InsightRail`, and `StatusChip` exports
- Produces:
  - `AppShell(props: { children: ReactNode; roleKey?: string }): JSX.Element`
  - `TopBar(props: { roleKey?: string }): JSX.Element`
  - `ProgressNav(props: { roleKey?: string }): JSX.Element`
  - `InsightRail(props: { roleKey?: string }): JSX.Element`
  - `StatusChip(props: { tone: Tone; icon?: string; children: ReactNode }): JSX.Element`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App shell theme', () => {
  it('shows the role landing and light-first status language', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: /choose a demo role/i }),
    ).toBeInTheDocument();
    expect(screen.getByText(/entity area/i)).toBeInTheDocument();
    expect(screen.getByText(/restricted internal area/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because the app still opens the entity dashboard instead of a role landing page.

- [ ] **Step 3: Write minimal implementation**

```tsx
export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="app-shell light-theme-shell">
      <TopBar />
      <div className="shell-body">{children}</div>
    </div>
  );
}
```

```css
:root {
  --bg: #f8fafc;
  --panel: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --accent: #0369a1;
  --line: #e2e8f0;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with the app rendering a light-first role landing shell.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/styles frontend/src/components/layout frontend/src/components/ui frontend/src/app/App.test.tsx
git commit -m "feat: refactor shell to light enterprise theme"
```

### Task 2: Add role catalog, role landing page, and route architecture

**Files:**
- Create: `frontend/src/data/mockRoles.ts`
- Create: `frontend/src/pages/RoleLandingPage.tsx`
- Create: `frontend/src/components/roles/RoleCard.tsx`
- Modify: `frontend/src/app/routes.tsx`
- Modify: `frontend/src/app/App.tsx`
- Modify: `frontend/src/components/layout/AppShell.tsx`
- Test: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `AppShell(props: { children: ReactNode; roleKey?: string }): JSX.Element`
- Produces:
  - `roleCatalog: DemoRole[]`
  - `RoleLandingPage(): JSX.Element`
  - `RoleCard(props: { role: DemoRole }): JSX.Element`
  - top-level routes for `/`, `/entity-admin/*`, `/contributor/*`, `/viewer/*`, `/assessor/*`, `/lead-assessor/*`, `/assessment-manager/*`, `/final-approver/*`, `/super-admin/*`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('Role landing', () => {
  it('shows every supported role card', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: /entity admin/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /contributor/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /viewer/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /assessor/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /lead assessor/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /assessment manager/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /final approver/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /super admin/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because no role catalog or role landing cards exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
export const roleCatalog = [
  { key: 'entity-admin', label: 'Entity Admin', zone: 'Entity Area', href: '/entity-admin' },
  { key: 'contributor', label: 'Contributor', zone: 'Entity Area', href: '/contributor' },
  { key: 'viewer', label: 'Viewer', zone: 'Entity Area', href: '/viewer' },
  { key: 'assessor', label: 'Assessor', zone: 'Restricted Internal Area', href: '/assessor' },
  { key: 'lead-assessor', label: 'Lead Assessor', zone: 'Restricted Internal Area', href: '/lead-assessor' },
  { key: 'assessment-manager', label: 'Assessment Manager', zone: 'Restricted Internal Area', href: '/assessment-manager' },
  { key: 'final-approver', label: 'Final Approver', zone: 'Restricted Internal Area', href: '/final-approver' },
  { key: 'super-admin', label: 'Super Admin', zone: 'Restricted Internal Area', href: '/super-admin' },
];
```

```tsx
export function RoleLandingPage() {
  return (
    <section>
      <h1>Choose a Demo Role</h1>
      <p>Entity Area</p>
      <p>Restricted Internal Area</p>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with all role entry cards visible on the landing page.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/data/mockRoles.ts frontend/src/pages/RoleLandingPage.tsx frontend/src/components/roles/RoleCard.tsx frontend/src/app
git commit -m "feat: add role landing and route architecture"
```

### Task 3: Expand mock data and role-aware shell metadata

**Files:**
- Create: `frontend/src/data/mockRoleWorkspaces.ts`
- Modify: `frontend/src/data/mockAssessment.ts`
- Modify: `frontend/src/components/layout/TopBar.tsx`
- Modify: `frontend/src/components/layout/ProgressNav.tsx`
- Modify: `frontend/src/components/layout/InsightRail.tsx`
- Create: `frontend/src/lib/roleContext.ts`
- Test: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `roleCatalog: DemoRole[]`
  - `AppShell(props: { children: ReactNode; roleKey?: string }): JSX.Element`
- Produces:
  - `roleWorkspaces: Record<RoleKey, RoleWorkspace>`
  - `getRoleWorkspace(roleKey: RoleKey): RoleWorkspace`
  - role-aware top bar title, nav items, and insight items

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { AppShell } from '../components/layout/AppShell';

describe('Role-aware shell', () => {
  it('changes the workspace header for the assessor role', () => {
    render(
      <MemoryRouter>
        <AppShell roleKey="assessor">
          <div>Assessor content</div>
        </AppShell>
      </MemoryRouter>,
    );

    expect(screen.getByText(/assessor workspace/i)).toBeInTheDocument();
    expect(screen.getByText(/assigned review queue/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because the shell currently uses only entity-assessment copy.

- [ ] **Step 3: Write minimal implementation**

```ts
export function getRoleWorkspace(roleKey: RoleKey) {
  return roleWorkspaces[roleKey];
}
```

```tsx
export function TopBar({ roleKey = 'entity-admin' }: { roleKey?: RoleKey }) {
  const workspace = getRoleWorkspace(roleKey);

  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">{workspace.zoneLabel}</p>
        <h1>{workspace.title}</h1>
      </div>
    </header>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with role-aware title and insight language visible.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/data frontend/src/components/layout frontend/src/lib frontend/src/app/App.test.tsx
git commit -m "feat: add role-aware shell metadata"
```

### Task 4: Add external-role pages for Entity Admin, Contributor, and Viewer

**Files:**
- Modify: `frontend/src/pages/EntityDashboardPage.tsx`
- Modify: `frontend/src/pages/AssessmentOverviewPage.tsx`
- Modify: `frontend/src/pages/K1Page.tsx`
- Modify: `frontend/src/pages/K2Page.tsx`
- Modify: `frontend/src/pages/K3Page.tsx`
- Modify: `frontend/src/pages/K4Page.tsx`
- Modify: `frontend/src/pages/K5Page.tsx`
- Modify: `frontend/src/pages/EvidencePage.tsx`
- Modify: `frontend/src/pages/ReviewPage.tsx`
- Modify: `frontend/src/pages/SubmitPage.tsx`
- Create: `frontend/src/pages/ContributorDashboardPage.tsx`
- Create: `frontend/src/pages/ContributorTaskPage.tsx`
- Create: `frontend/src/pages/ViewerDashboardPage.tsx`
- Create: `frontend/src/pages/ViewerSummaryPage.tsx`
- Modify: `frontend/src/app/routes.tsx`
- Test: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `getRoleWorkspace(roleKey: RoleKey): RoleWorkspace`
  - existing entity pages and assessment data
- Produces:
  - entity-admin route group rooted at `/entity-admin`
  - contributor route group rooted at `/contributor`
  - viewer route group rooted at `/viewer`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { ContributorDashboardPage } from '../pages/ContributorDashboardPage';

describe('ContributorDashboardPage', () => {
  it('shows assigned contribution work instead of submission ownership', () => {
    render(
      <MemoryRouter>
        <ContributorDashboardPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('heading', { name: /assigned contribution tasks/i })).toBeInTheDocument();
    expect(screen.getByText(/evidence requests/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because contributor-specific pages do not exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
export function ContributorDashboardPage() {
  return (
    <section>
      <h1>Assigned Contribution Tasks</h1>
      <p>Evidence requests and questionnaire updates that need contributor action.</p>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with contributor task-oriented dashboard copy visible.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/pages frontend/src/app/routes.tsx frontend/src/app/App.test.tsx
git commit -m "feat: add external role workspaces"
```

### Task 5: Add internal-role pages for Assessor, Lead Assessor, Assessment Manager, Final Approver, and Super Admin

**Files:**
- Create: `frontend/src/components/queues/QueueTable.tsx`
- Create: `frontend/src/components/queues/DecisionPanel.tsx`
- Create: `frontend/src/pages/AssessorDashboardPage.tsx`
- Create: `frontend/src/pages/AssessorReviewPage.tsx`
- Create: `frontend/src/pages/LeadAssessorDashboardPage.tsx`
- Create: `frontend/src/pages/AssessmentManagerDashboardPage.tsx`
- Create: `frontend/src/pages/FinalApproverQueuePage.tsx`
- Create: `frontend/src/pages/FinalApproverDecisionPage.tsx`
- Create: `frontend/src/pages/SuperAdminDashboardPage.tsx`
- Modify: `frontend/src/app/routes.tsx`
- Modify: `frontend/src/styles/layout.css`
- Test: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `roleWorkspaces: Record<RoleKey, RoleWorkspace>`
  - mock queue data from `frontend/src/data/mockRoleWorkspaces.ts`
- Produces:
  - internal role route groups
  - `QueueTable(props: { columns: QueueColumn[]; rows: QueueRow[] }): JSX.Element`
  - `DecisionPanel(props: { title: string; actions: string[]; note: string }): JSX.Element`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import { FinalApproverDecisionPage } from '../pages/FinalApproverDecisionPage';

describe('FinalApproverDecisionPage', () => {
  it('shows only approve and return for revision actions', () => {
    render(
      <MemoryRouter>
        <FinalApproverDecisionPage />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: /approve/i })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /return for revision/i })).toBeInTheDocument();
    expect(screen.queryByText(/edit score/i)).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because final-approver pages do not exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
export function FinalApproverDecisionPage() {
  return (
    <section>
      <h1>Approval Decision</h1>
      <button type="button">Approve</button>
      <button type="button">Return for Revision</button>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with the final approver action boundary enforced in the mockup.

- [ ] **Step 5: Commit**

```bash
git add frontend/src/components/queues frontend/src/pages frontend/src/app/routes.tsx frontend/src/styles/layout.css frontend/src/app/App.test.tsx
git commit -m "feat: add internal role workspaces"
```

### Task 6: Verify full route coverage, Docker delivery, and documentation updates

**Files:**
- Modify: `README.md`
- Modify: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - all route groups and role pages
  - existing Docker and Pages setup
- Produces:
  - updated README for multi-role demo usage
  - final route coverage test for role-switching

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('final role coverage', () => {
  it('keeps a visible path into super admin and final approver from the role landing page', () => {
    render(<App />);

    expect(screen.getByRole('link', { name: /super admin/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /final approver/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL until final landing and route wiring are complete.

- [ ] **Step 3: Write minimal implementation**

```tsx
<a href="#/super-admin">Super Admin</a>
<a href="#/final-approver">Final Approver</a>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with full landing access to the internal role journeys.

- [ ] **Step 5: Commit**

```bash
git add README.md frontend/src/app/App.test.tsx
git commit -m "chore: verify multi-role demo delivery"
```

## Self-Review

### Spec coverage

- Light-first enterprise redesign is covered by Task 1.
- Role landing and route architecture are covered by Task 2.
- Role-aware shell behavior and mock data expansion are covered by Task 3.
- External roles from the PRD are covered by Task 4.
- Internal roles from the PRD are covered by Task 5.
- Final verification, route coverage, and documentation are covered by Task 6.
- No spec requirement is left without a task.

### Placeholder scan

- No `TODO`, `TBD`, or deferred placeholders remain.
- Every task includes concrete files, commands, and example implementation snippets.

### Type consistency

- Shared names stay consistent across tasks: `roleCatalog`, `roleWorkspaces`, `AppShell`, `TopBar`, `ProgressNav`, `InsightRail`, `RoleLandingPage`, `ContributorDashboardPage`, `FinalApproverDecisionPage`, `QueueTable`, and `DecisionPanel`.
- Route prefixes remain consistent with the approved spec.
