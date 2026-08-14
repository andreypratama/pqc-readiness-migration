# Entity Self-Assessment Breadth Mockup Design

Date: 2026-08-14
Status: Proposed
Scope: Frontend mockup for live demo

## 1. Objective

Build a frontend-only mockup of the PQC Central Assessment Platform focused on the `Entity self-assessment` journey.

The mockup must:

- communicate the shape of the V1 product without pretending the scoring rules are finalized;
- show the breadth of the end-to-end entity workflow;
- run locally with `docker compose`;
- deploy cleanly as a static site to GitHub Pages for live demo;
- stay faithful to the PRD principle that this is a domain-driven assessment workspace, not an Excel-to-web form port.

The mockup will not include a real backend, authentication, persistence, upload pipeline, or finalized rule engine.

## 2. Demo Narrative

The live demo follows one entity user across a single assessment cycle:

1. Open the entity dashboard.
2. Continue an in-progress assessment.
3. Move through the K1-K5 workspace with guided progress.
4. Review the system-centric K3/K4 area.
5. Inspect evidence readiness and validation warnings.
6. Review a submission summary.
7. Reach a submit-ready screen.

This narrative shows product breadth while avoiding false claims that business rules are already implemented.

## 3. Product Slice Included

Included screens:

- Entity dashboard
- Assessment workspace overview
- K1 identity screen
- K2 organization profile screen
- K3 systems and crypto inventory screen
- K4 risk assessment screen
- K5 maturity screen
- Evidence hub
- Review and validation screen
- Submit preview screen

Included interactions:

- route navigation between screens;
- progress updates derived from mock data;
- filter/search interactions on the systems table;
- open-close panels for evidence and calculation explanation;
- visual status chips for blockers, warnings, gaps, and completion;
- fake submit confirmation interaction.

Excluded from the mockup:

- login;
- tenant switching;
- real uploads;
- real report generation;
- real approval workflow;
- assessor features;
- editable scoring formulas;
- any invented hidden rules presented as official.

## 4. Design Direction

Use a confident operational design rather than a generic admin template.

Visual direction:

- warm neutral base with deep slate surfaces and brass/cyan accents;
- editorial-style headings paired with practical UI text;
- layered background with subtle grid and glow treatment;
- strong section cards and sticky progress/navigation rails;
- compact but intentional data visualization for readiness and gaps.

UX direction:

- emphasize the `Hybrid Guided Workspace` from the PRD;
- keep K1/K2/K5 as guided questionnaire experiences;
- keep K3/K4 visibly system-centric;
- continuously surface evidence gaps, validation state, and completion context;
- make the primary CTA consistently `Continue Assessment`.

## 5. Information Architecture

Primary routes:

- `/` Entity dashboard
- `/assessment` Assessment workspace overview
- `/assessment/k1`
- `/assessment/k2`
- `/assessment/k3`
- `/assessment/k4`
- `/assessment/k5`
- `/assessment/evidence`
- `/assessment/review`
- `/assessment/submit`

Global layout:

- top bar with entity, cycle, instrument version, and status;
- left rail for K1-K5 progression and supporting sections;
- main content pane for the active workspace;
- right insight rail for blockers, evidence gaps, progress, and contextual callouts on larger screens;
- mobile layout collapses rails into drawers or stacked panels.

## 6. Screen Intent

### 6.1 Entity Dashboard

Purpose:

- establish the entity, cycle, and readiness snapshot;
- highlight blockers and current progress;
- invite the user back into the active assessment.

Key elements:

- hero summary with cycle status and completion;
- K1-K5 progress strip;
- metrics for system count, CBOM gaps, evidence gaps, and revision count;
- recent activity timeline;
- primary CTA to continue the assessment.

### 6.2 Assessment Workspace Overview

Purpose:

- orient the user inside the active assessment;
- reinforce that the workflow is guided and sectioned;
- summarize what still needs attention.

Key elements:

- section cards for K1-K5;
- blocker list with severity;
- completion vs maturity note from the PRD principle;
- next recommended action card.

### 6.3 K1 and K2 Guided Screens

Purpose:

- show that identity and organization profile are structured questionnaires with evidence context.

Key elements:

- grouped question cards;
- answer state chips such as complete, draft, not applicable;
- explanation and evidence guidance callouts;
- dynamic list preview for supplier organizations and migration team entries.

### 6.4 K3 System-Centric Workspace

Purpose:

- demonstrate the most domain-specific part of the platform without building full backend behavior.

Key elements:

- searchable systems table;
- selected system detail panel;
- SBOM and CBOM availability indicators;
- risk and recommendation displayed as derived outputs, not editable fields;
- import-preview panel mock for SBOM.

### 6.5 K4 Risk Assessment

Purpose:

- show explainable calculation without claiming official final rules.

Key elements:

- selected system risk summary;
- three-factor visual inputs: quantum weakness, impact, migration effort;
- `View Calculation` drawer with mock rule/version metadata;
- expert determination example badge separated from calculated state.

Any explanatory content must be labeled as demo or mock where it could otherwise imply official rule finality.

### 6.6 K5 Maturity

Purpose:

- present maturity as a ladder-style domain assessment rather than numeric dropdowns.

Key elements:

- eight maturity domain cards;
- ladder selector or stepped visual;
- side-by-side self vs verified placeholder comparison preview;
- evidence attachments per domain.

### 6.7 Evidence Hub

Purpose:

- communicate the hybrid evidence model.

Key elements:

- evidence list grouped by uploaded, reference-only, and offline verification;
- classification tags;
- verification status chips;
- gap summary and missing evidence prompts.

### 6.8 Review and Validation

Purpose:

- show pre-submission quality control.

Key elements:

- error, warning, and info buckets;
- section-level completeness summary;
- consistency warning examples from the PRD;
- quick links back to unresolved sections.

### 6.9 Submit Preview

Purpose:

- close the story with a clear submission checkpoint.

Key elements:

- frozen summary of entity, cycle, version, and readiness;
- declaration/attestation panel;
- final blockers state;
- submit button and success modal/toast.

## 7. Data Model for Mockup

Use static TypeScript mock data modules only.

Main shapes:

- `entityProfile`
- `assessmentCycle`
- `sectionProgress`
- `systems`
- `sbomImports`
- `cbomCoverage`
- `riskSnapshots`
- `maturityDomains`
- `evidenceItems`
- `validationIssues`
- `activityTimeline`

Rules for mock data:

- realistic labels from the PRD are allowed;
- no fabricated official formula tables;
- any calculation explanation uses clearly demo-labeled values;
- self results and verified results remain visually separate.

## 8. Technical Approach

Frontend stack:

- React
- TypeScript
- Vite
- React Router
- plain CSS with design tokens in CSS variables

Why this approach:

- matches the PRD reference architecture direction;
- builds to static assets for GitHub Pages;
- runs easily in Docker using a lightweight web server;
- keeps the mockup simple, portable, and easy to demo.

Local run model:

- development or preview via `docker compose`;
- container serves the built static assets;
- no server runtime dependency required for the demo.

Deployment model:

- GitHub Pages serves the Vite build output;
- SPA fallback handled with a Pages-friendly routing strategy;
- repository can later add GitHub Actions to publish automatically.

## 9. Docker and GitHub Pages Constraints

The implementation must satisfy both targets:

- `docker compose up --build` should expose the mockup locally;
- the production build must be static and self-contained;
- asset paths must work when hosted on GitHub Pages;
- routing must avoid hard failure on direct refresh for demo pages.

Recommended approach:

- use hash-based routing for the mockup so GitHub Pages does not need custom server rewrites;
- package the built app into an `nginx` or equivalent static server image for local Docker demo;
- keep environment assumptions minimal.

## 10. Accessibility and Responsiveness

Minimum expectations:

- usable on desktop and mobile;
- sufficient contrast;
- semantic headings and buttons;
- visible focus states;
- keyboard-friendly navigation for major interactions;
- charts and status indicators must not rely on color alone.

## 11. Error Handling and Demo Honesty

The mockup should be explicit about what is simulated.

Examples:

- SBOM import can show `Preview ready` instead of real parsing;
- calculation drawer can show `Demo explanation` labels;
- submit action can show a confirmation message without claiming real persistence.

This keeps the demo persuasive without misrepresenting unfinished backend capabilities.

## 12. Testing Strategy

For this mockup phase:

- build verification;
- route smoke test by local manual navigation;
- responsive spot checks;
- Docker run verification;
- static hosting verification assumptions for GitHub Pages.

Formal automated tests are optional for this first mockup unless they materially help the setup.

## 13. File and Component Boundaries

Suggested top-level structure:

- `frontend/`
- `frontend/src/app/`
- `frontend/src/pages/`
- `frontend/src/components/`
- `frontend/src/data/`
- `frontend/src/styles/`
- `docker-compose.yml`

Component split should favor:

- layout shell;
- navigation/progress rail;
- metric cards;
- section cards;
- systems table;
- evidence list;
- validation panel;
- calculation drawer;
- shared status chip and badge primitives.

## 14. Risks and Non-Goals

Risks:

- the breadth approach may make some modules look shallower than their true eventual complexity;
- GitHub Pages constraints can complicate routing if not handled intentionally;
- visually rich mockups can drift into product claims unless demo labels are used carefully.

Non-goals for this phase:

- completing assessor workflow;
- implementing real rule reconciliation outputs;
- building a backend API;
- storing user changes;
- supporting production-grade authentication.

## 15. Recommended Next Implementation Plan

Implementation should proceed in this order:

1. scaffold the static React/Vite app;
2. create shared design tokens and shell layout;
3. implement the entity dashboard and workspace overview;
4. implement the K1-K5 breadth pages with mock data;
5. implement evidence, validation, and submit preview;
6. add Docker support for local demo;
7. verify static build compatibility for GitHub Pages.
