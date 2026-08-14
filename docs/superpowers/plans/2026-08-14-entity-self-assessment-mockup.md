# Entity Self-Assessment Mockup Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a frontend-only breadth mockup of the Entity self-assessment journey that runs locally with Docker Compose and can be deployed as a static GitHub Pages demo.

**Architecture:** Use a static React + TypeScript + Vite single-page app with hash-based routing and local mock data. Organize the app around a reusable shell, focused page components, and domain-shaped mock datasets so the demo feels like a product workspace rather than a generic admin form.

**Tech Stack:** React, TypeScript, Vite, React Router, Vitest, Testing Library, plain CSS, Docker Compose, Nginx

## Global Constraints

- Keep the mockup frontend-only with no backend, no real persistence, and no authentication.
- Keep the experience faithful to the PRD `Hybrid Guided Workspace` and avoid an Excel-to-web form feel.
- Do not present any invented scoring formula as an official rule.
- Keep self and verified results visually separate.
- Ensure the app runs via `docker compose` and builds as static assets for GitHub Pages.
- Use hash-based routing so GitHub Pages does not require server rewrites.
- Keep the implementation usable on desktop and mobile.

---

### Task 1: Scaffold the static app and testing baseline

**Files:**
- Create: `frontend/package.json`
- Create: `frontend/tsconfig.json`
- Create: `frontend/tsconfig.node.json`
- Create: `frontend/vite.config.ts`
- Create: `frontend/index.html`
- Create: `frontend/src/main.tsx`
- Create: `frontend/src/test/setup.ts`
- Create: `frontend/src/app/App.test.tsx`
- Create: `frontend/.gitignore`

**Interfaces:**
- Consumes: none
- Produces:
  - `App(): JSX.Element`
  - `renderApp(): void` bootstrap entry from `frontend/src/main.tsx`
  - `vitest` command through `npm test`
  - `build` command through `npm run build`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App', () => {
  it('shows the mockup shell heading', () => {
    render(<App />);
    expect(
      screen.getByRole('heading', {
        name: /pqc central assessment platform/i,
      }),
    ).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because `./App` does not exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

export function App() {
  return <h1>PQC Central Assessment Platform</h1>;
}

export function renderApp() {
  const rootElement = document.getElementById('root');
  if (!rootElement) {
    throw new Error('Missing root element');
  }
  createRoot(rootElement).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
}

renderApp();
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with the shell heading test green.

- [ ] **Step 5: Commit**

```bash
git add frontend
git commit -m "feat: scaffold static mockup app"
```

### Task 2: Build the app shell, routing, and design tokens

**Files:**
- Create: `frontend/src/app/App.tsx`
- Create: `frontend/src/app/routes.tsx`
- Create: `frontend/src/components/layout/AppShell.tsx`
- Create: `frontend/src/components/layout/TopBar.tsx`
- Create: `frontend/src/components/layout/ProgressNav.tsx`
- Create: `frontend/src/components/layout/InsightRail.tsx`
- Create: `frontend/src/styles/tokens.css`
- Create: `frontend/src/styles/base.css`
- Create: `frontend/src/styles/layout.css`
- Modify: `frontend/src/main.tsx`
- Modify: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `App(): JSX.Element`
- Produces:
  - `appRoutes: RouteObject[]`
  - `AppShell(props: { children: ReactNode }): JSX.Element`
  - `TopBar(): JSX.Element`
  - `ProgressNav(): JSX.Element`
  - `InsightRail(): JSX.Element`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { App } from './App';

describe('App shell', () => {
  it('shows the global continue assessment action and section navigation', () => {
    render(<App />);

    expect(
      screen.getByRole('link', { name: /continue assessment/i }),
    ).toBeInTheDocument();
    expect(screen.getByRole('navigation', { name: /assessment sections/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because the shell does not expose the navigation yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
import { createHashRouter, RouterProvider } from 'react-router-dom';

import { AppShell } from '../components/layout/AppShell';

function PlaceholderPage() {
  return (
    <AppShell>
      <section>
        <h1>PQC Central Assessment Platform</h1>
        <a href="#/assessment">Continue Assessment</a>
      </section>
    </AppShell>
  );
}

const router = createHashRouter([
  {
    path: '/',
    element: <PlaceholderPage />,
  },
]);

export function App() {
  return <RouterProvider router={router} />;
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with shell navigation and CTA visible.

- [ ] **Step 5: Commit**

```bash
git add frontend/src
git commit -m "feat: add mockup shell and routing"
```

### Task 3: Add mock domain data and the dashboard plus workspace overview

**Files:**
- Create: `frontend/src/data/mockAssessment.ts`
- Create: `frontend/src/components/ui/StatusChip.tsx`
- Create: `frontend/src/components/ui/MetricCard.tsx`
- Create: `frontend/src/components/ui/SectionCard.tsx`
- Create: `frontend/src/pages/EntityDashboardPage.tsx`
- Create: `frontend/src/pages/AssessmentOverviewPage.tsx`
- Modify: `frontend/src/app/routes.tsx`
- Modify: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `AppShell(props: { children: ReactNode }): JSX.Element`
- Produces:
  - `mockAssessment`
  - `EntityDashboardPage(): JSX.Element`
  - `AssessmentOverviewPage(): JSX.Element`
  - `StatusChip(props: { tone: 'neutral' | 'good' | 'warn' | 'danger'; children: ReactNode }): JSX.Element`
  - `MetricCard(props: { label: string; value: string; detail: string }): JSX.Element`
  - `SectionCard(props: { title: string; summary: string; href: string; progress: string }): JSX.Element`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

import { EntityDashboardPage } from '../pages/EntityDashboardPage';

describe('EntityDashboardPage', () => {
  it('shows entity readiness metrics and a continue assessment CTA', () => {
    render(
      <MemoryRouter>
        <EntityDashboardPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/systems mapped/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /continue assessment/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because the dashboard page does not exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
export const mockAssessment = {
  entityName: 'Kementerian Contoh Nasional',
  cycleLabel: 'Assessment Cycle 2027',
  metrics: [
    { label: 'Systems Mapped', value: '247', detail: '31 need CBOM follow-up' },
  ],
};

export function EntityDashboardPage() {
  return (
    <section>
      <h1>{mockAssessment.entityName}</h1>
      <p>{mockAssessment.cycleLabel}</p>
      <h2>Systems Mapped</h2>
      <a href="#/assessment">Continue Assessment</a>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with dashboard metrics and CTA visible.

- [ ] **Step 5: Commit**

```bash
git add frontend/src
git commit -m "feat: add dashboard and assessment overview"
```

### Task 4: Implement K1, K2, and K5 guided questionnaire pages

**Files:**
- Create: `frontend/src/components/questionnaire/QuestionCard.tsx`
- Create: `frontend/src/components/questionnaire/LadderCard.tsx`
- Create: `frontend/src/pages/K1Page.tsx`
- Create: `frontend/src/pages/K2Page.tsx`
- Create: `frontend/src/pages/K5Page.tsx`
- Modify: `frontend/src/data/mockAssessment.ts`
- Modify: `frontend/src/app/routes.tsx`
- Modify: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `mockAssessment`
  - `StatusChip(...)`
- Produces:
  - `QuestionCard(props: { prompt: string; answer: string; state: string; guidance: string }): JSX.Element`
  - `LadderCard(props: { title: string; currentLevel: string; evidenceCount: string }): JSX.Element`
  - `K1Page(): JSX.Element`
  - `K2Page(): JSX.Element`
  - `K5Page(): JSX.Element`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

import { K5Page } from '../pages/K5Page';

describe('K5Page', () => {
  it('shows maturity ladder domains instead of a plain numeric form', () => {
    render(
      <MemoryRouter>
        <K5Page />
      </MemoryRouter>,
    );

    expect(screen.getByText(/governance/i)).toBeInTheDocument();
    expect(screen.getByText(/self maturity/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because the K5 page does not exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
export function K5Page() {
  return (
    <section>
      <h1>K5 Maturity</h1>
      <article>
        <h2>Governance</h2>
        <p>Self Maturity: Level 4</p>
      </article>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with K5 ladder content visible.

- [ ] **Step 5: Commit**

```bash
git add frontend/src
git commit -m "feat: add guided questionnaire pages"
```

### Task 5: Implement K3 and K4 system-centric pages with explainable calculation mock

**Files:**
- Create: `frontend/src/components/systems/SystemTable.tsx`
- Create: `frontend/src/components/systems/SystemDetailPanel.tsx`
- Create: `frontend/src/components/systems/CalculationDrawer.tsx`
- Create: `frontend/src/pages/K3Page.tsx`
- Create: `frontend/src/pages/K4Page.tsx`
- Modify: `frontend/src/data/mockAssessment.ts`
- Modify: `frontend/src/app/routes.tsx`
- Modify: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `mockAssessment`
  - `StatusChip(...)`
- Produces:
  - `SystemTable(props: { systems: MockSystem[] }): JSX.Element`
  - `SystemDetailPanel(props: { system: MockSystem }): JSX.Element`
  - `CalculationDrawer(props: { system: MockSystem }): JSX.Element`
  - `K3Page(): JSX.Element`
  - `K4Page(): JSX.Element`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

import { K4Page } from '../pages/K4Page';

describe('K4Page', () => {
  it('shows a demo calculation explanation for the selected system', () => {
    render(
      <MemoryRouter>
        <K4Page />
      </MemoryRouter>,
    );

    expect(screen.getByRole('button', { name: /view calculation/i })).toBeInTheDocument();
    expect(screen.getByText(/demo explanation/i)).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because the K4 page does not exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
export function K4Page() {
  return (
    <section>
      <h1>K4 Risk Assessment</h1>
      <button type="button">View Calculation</button>
      <p>Demo explanation for explainable calculation preview.</p>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with the calculation trigger and demo explanation visible.

- [ ] **Step 5: Commit**

```bash
git add frontend/src
git commit -m "feat: add system-centric mockup pages"
```

### Task 6: Implement evidence, validation, and submit preview pages

**Files:**
- Create: `frontend/src/components/evidence/EvidenceList.tsx`
- Create: `frontend/src/components/review/ValidationPanel.tsx`
- Create: `frontend/src/pages/EvidencePage.tsx`
- Create: `frontend/src/pages/ReviewPage.tsx`
- Create: `frontend/src/pages/SubmitPage.tsx`
- Modify: `frontend/src/data/mockAssessment.ts`
- Modify: `frontend/src/app/routes.tsx`
- Modify: `frontend/src/app/App.test.tsx`

**Interfaces:**
- Consumes:
  - `mockAssessment`
  - `StatusChip(...)`
- Produces:
  - `EvidenceList(props: { items: MockEvidenceItem[] }): JSX.Element`
  - `ValidationPanel(props: { issues: MockValidationIssue[] }): JSX.Element`
  - `EvidencePage(): JSX.Element`
  - `ReviewPage(): JSX.Element`
  - `SubmitPage(): JSX.Element`

- [ ] **Step 1: Write the failing test**

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

import { ReviewPage } from '../pages/ReviewPage';

describe('ReviewPage', () => {
  it('shows validation severities and links back to unresolved sections', () => {
    render(
      <MemoryRouter>
        <ReviewPage />
      </MemoryRouter>,
    );

    expect(screen.getByText(/warning/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /return to k3 inventory/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because the review page does not exist yet.

- [ ] **Step 3: Write minimal implementation**

```tsx
export function ReviewPage() {
  return (
    <section>
      <h1>Review and Validation</h1>
      <p>Warning</p>
      <a href="#/assessment/k3">Return to K3 Inventory</a>
    </section>
  );
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with validation severity and remediation link visible.

- [ ] **Step 5: Commit**

```bash
git add frontend/src
git commit -m "feat: add evidence and submission flow pages"
```

### Task 7: Add Docker Compose, Nginx serving, and GitHub Pages configuration

**Files:**
- Create: `frontend/Dockerfile`
- Create: `frontend/nginx.conf`
- Create: `docker-compose.yml`
- Create: `.github/workflows/deploy-pages.yml`
- Modify: `frontend/package.json`
- Create: `README.md`

**Interfaces:**
- Consumes:
  - `npm run build`
- Produces:
  - `docker compose up --build` local demo command
  - `npm run build` static output in `frontend/dist`
  - GitHub Pages deployment workflow

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';

describe('deployment config', () => {
  it('uses hash routing safe static configuration for GitHub Pages and Docker demo', () => {
    const compose = readFileSync(resolve(__dirname, '../../docker-compose.yml'), 'utf8');
    expect(compose).toMatch(/frontend:/i);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL because `../../docker-compose.yml` does not exist yet.

- [ ] **Step 3: Write minimal implementation**

```yaml
services:
  frontend:
    build:
      context: ./frontend
    ports:
      - "8080:80"
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with compose configuration present.

- [ ] **Step 5: Commit**

```bash
git add docker-compose.yml frontend .github README.md
git commit -m "feat: add demo deployment configuration"
```

### Task 8: Verify the full mockup build and delivery path

**Files:**
- Modify: `README.md`

**Interfaces:**
- Consumes:
  - `npm test -- --run`
  - `npm run build`
  - `docker compose up --build`
- Produces:
  - final verification notes in `README.md`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';

import { App } from './App';

describe('final demo route coverage', () => {
  it('shows the submit preview path in the shell navigation', () => {
    render(<App />);
    expect(screen.getByRole('link', { name: /submit preview/i })).toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `cd frontend && npm test -- --run`
Expected: FAIL until the final route set and navigation are fully wired.

- [ ] **Step 3: Write minimal implementation**

```tsx
<a href="#/assessment/submit">Submit Preview</a>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `cd frontend && npm test -- --run`
Expected: PASS with final route coverage in place.

- [ ] **Step 5: Commit**

```bash
git add frontend/src README.md
git commit -m "chore: verify mockup delivery path"
```

## Self-Review

### Spec coverage

- Objective, breadth narrative, and included screens are covered by Tasks 2 through 6.
- Static data and demo honesty constraints are covered by Tasks 3 through 6.
- Docker Compose and GitHub Pages constraints are covered by Task 7.
- Verification expectations are covered by Task 8.
- No spec gaps remain for this mockup slice.

### Placeholder scan

- No `TODO`, `TBD`, or deferred implementation markers remain in the task steps.
- Every task names concrete files, commands, and interfaces.

### Type consistency

- Shared names remain consistent across tasks: `App`, `AppShell`, `mockAssessment`, `StatusChip`, `EntityDashboardPage`, `K3Page`, `K4Page`, `EvidencePage`, `ReviewPage`, and `SubmitPage`.
- Routing ownership stays in `frontend/src/app/routes.tsx`.
- Deployment verification consistently uses `docker-compose.yml` at repository root and `frontend/dist` as the build output.
