# Multi-Role Demo App Design

Date: 2026-08-14
Status: Proposed
Scope: Frontend mockup expansion for all PRD roles

## 1. Objective

Expand the current frontend mockup from an `Entity self-assessment` slice into a single demo application that represents the full role landscape from the PRD.

The expanded mockup must:

- remain frontend-only;
- preserve the existing PRD-aligned K1-K5 assessment structure;
- add role-aware entry, navigation, and workspace differences;
- support all major roles described in the PRD;
- remain deployable through `docker compose` and GitHub Pages;
- refine the visual design to a light-first enterprise UI that better matches the intended public-sector usage.

The mockup will still not include real authentication, persistence, background jobs, uploads, or production workflow logic.

## 2. Problem Statement

The current mockup is aligned to the `Entity Admin` journey only. This is useful for the self-assessment story, but it underrepresents the platform described in `prd.md`, which includes multiple external and internal roles with distinct responsibilities.

At the same time, the current visual direction uses a dark, decorative, operations-dashboard feel that conflicts with the target experience now requested:

- bright;
- clear;
- calm;
- professional;
- accessible;
- easy to understand for mixed technical and non-technical audiences.

This next pass must therefore solve two things at once:

1. expand the product mockup from one role to all key roles;
2. shift the UI language from dark showcase styling to a light-first enterprise workspace.

## 3. Product Slice Included

Included role entry:

- role landing page;
- area grouping for `Entity Area` and `Restricted Internal Area`;
- role card selection for each supported role.

Included external roles:

- Entity Admin
- Contributor
- Viewer

Included internal roles:

- Assessor
- Lead Assessor
- Assessment Manager
- Final Approver
- Super Admin

Included role-specific mockup surfaces:

- one role-aware dashboard or queue page per role;
- one or more focused downstream screens for the role's main action;
- shared cross-role visual language and shell;
- role-sensitive navigation and primary CTA changes.

Excluded:

- real login or identity provider flow;
- backend-backed permissions;
- true data mutation;
- full CRUD for every submodule;
- production-grade admin settings breadth;
- exact report generation;
- real approval state transitions;
- true multi-tenant backend behavior.

## 4. Design Direction

Use a `light-first enterprise UI` with a calm and professional public-sector tone.

Visual principles:

- bright neutral background;
- white and soft-slate surfaces;
- clear borders and grouping;
- restrained shadows;
- moderate radius;
- strong typography hierarchy;
- blue-navy primary action palette;
- semantic status palette for success, warning, error, and informational states;
- no decorative dark-dashboard styling;
- no neon, cyber, or AI-marketing aesthetic.

Accessibility principles:

- body text at approximately 16px;
- visible focus states;
- semantic HTML;
- icons paired with text for states;
- keyboard-friendly navigation;
- contrast aligned to WCAG 2.2 AA targets;
- reduced motion support;
- readable density for long working sessions.

## 5. Demo Narrative

The demo starts on a single `Role Landing` page.

The landing page explains the two operational zones from the PRD:

- `Entity Area`
- `Restricted Internal Area`

From there, the presenter can enter any role journey and show how the same platform serves different responsibilities without changing the domain model underneath.

The narrative is not a fake login flow. It is a role-aware demo selector for presentation and product walkthrough purposes.

## 6. Information Architecture

### 6.1 Top-Level Routes

- `/` Role landing
- `/entity-admin/*`
- `/contributor/*`
- `/viewer/*`
- `/assessor/*`
- `/lead-assessor/*`
- `/assessment-manager/*`
- `/final-approver/*`
- `/super-admin/*`

### 6.2 Shared Layout Model

All role workspaces use the same high-level shell:

- top bar;
- left navigation;
- main content pane;
- optional right insight rail.

But each shell instance varies by role:

- role label;
- zone label;
- primary CTA;
- available navigation items;
- contextual metrics;
- supporting insight content.

### 6.3 Role Landing

The landing page must contain:

- application title and short mission statement;
- explanation of the two security zones;
- role cards grouped by zone;
- short responsibility summary per role;
- quick visual distinction between entity-facing roles and restricted internal roles;
- clear disclaimer that this is a demo role selector, not production authentication.

## 7. Role Coverage

### 7.1 Entity Admin

Purpose:

- manage the entity assessment lifecycle;
- continue self-assessment;
- review blockers;
- prepare submission.

Screens:

- dashboard;
- assessment workspace overview;
- K1-K5 journey;
- evidence;
- review and validation;
- submit preview.

This role reuses most of the current mockup, but visual design must be refined.

### 7.2 Contributor

Purpose:

- contribute answers, inventory updates, and evidence;
- respond to revision-related needs;
- operate with narrower authority than Entity Admin.

Screens:

- contributor dashboard;
- assigned contribution tasks;
- system or questionnaire task detail;
- evidence contribution view.

UX distinctions:

- no user-management emphasis;
- task-oriented dashboard rather than full oversight;
- role copy emphasizes contribution, not submission ownership.

### 7.3 Viewer

Purpose:

- review assessment information in read-only mode.

Screens:

- read-only dashboard;
- read-only assessment overview;
- report or summary preview.

UX distinctions:

- no editable or submit actions;
- clear read-only markers;
- simplified navigation.

### 7.4 Assessor

Purpose:

- operate from a work queue;
- review assigned entities;
- inspect evidence;
- provide verified views and revision requests.

Screens:

- assessor dashboard / queue;
- assigned assessment detail;
- evidence verification view;
- revision threads view.

UX distinctions:

- work queue first, not assessment entry first;
- dual-layer self vs verified context is visible;
- revision items and unresolved issues are prominent.

### 7.5 Lead Assessor

Purpose:

- coordinate review completion;
- consolidate technical review;
- perform sign-off readiness.

Screens:

- lead assessor dashboard;
- review completion board;
- sign-off readiness detail.

UX distinctions:

- emphasizes unresolved assignments, verification coverage, and technical readiness;
- does not look like a general admin page.

### 7.6 Assessment Manager

Purpose:

- provision and monitor assessment execution at program level;
- assign assessors;
- monitor workload;
- recommend for approval.

Screens:

- manager dashboard;
- workload and assignment view;
- cycle monitoring view;
- recommendation detail.

UX distinctions:

- more operational overview;
- stronger portfolio and throughput signals;
- must not appear to change technical scoring.

### 7.7 Final Approver

Purpose:

- approve or return for revision;
- view formal readiness summary without editing technical results.

Screens:

- approval queue;
- approval decision detail.

UX distinctions:

- only `Approve` and `Return for Revision` actions;
- explicit absence of score editing;
- concise executive summary layout.

### 7.8 Super Admin

Purpose:

- platform administration and oversight.

Screens:

- platform admin dashboard;
- entity provisioning summary;
- instrument/version publishing overview;
- audit/operational status summary.

UX distinctions:

- clearly separated from assessment content;
- uses management and platform terminology, not entity workflow terminology.

## 8. Component Strategy

Shared components to refine or create:

- role landing cards;
- shell header and zone badge;
- role-aware navigation rail;
- status item with icon + text + color;
- dashboard metric blocks;
- queue table;
- task list rows;
- evidence verification item;
- revision thread item;
- executive summary card;
- admin overview panels.

Existing components to keep but visually refactor:

- cards;
- tables;
- questionnaire cards;
- maturity cards;
- validation panels;
- system detail panels.

## 9. Data Strategy for Mockup

Mock data should be expanded from a single entity-centered object into role-aware datasets.

Suggested data groupings:

- `roleCatalog`
- `entityAdminData`
- `contributorData`
- `viewerData`
- `assessorQueueData`
- `leadAssessorData`
- `managerData`
- `approverData`
- `superAdminData`

Guidelines:

- reuse shared entities where appropriate so the demo feels like one product world;
- do not fabricate official scoring rules;
- preserve separation of self and verified concepts;
- reflect the PRD's role boundaries in visible actions and page copy.

## 10. UI/UX Refinement Scope

This pass must not be a cosmetic recolor only.

Required refinement dimensions:

- light theme token system;
- accessible typography system;
- calmer, flatter, more enterprise-friendly surfaces;
- clearer information hierarchy;
- reduced visual noise;
- stronger state readability;
- better long-form scanning for forms and tables;
- more obvious role boundaries and call-to-action ownership.

## 11. Page Set for Implementation

Minimum page additions beyond the current entity flow:

- role landing page;
- contributor dashboard;
- contributor task detail;
- viewer dashboard;
- assessor dashboard;
- assessor review detail;
- lead assessor dashboard;
- assessment manager dashboard;
- final approver queue/detail;
- super admin dashboard.

Existing pages to visually and structurally refine:

- current shell;
- entity dashboard;
- assessment overview;
- K1;
- K2;
- K3;
- K4;
- K5;
- evidence;
- review;
- submit.

## 12. UX Rules

- important actions must not be icon-only;
- status must not rely on color alone;
- dense pages must still have strong sectional hierarchy;
- contextual help for technical terms should be brief and expandable;
- read-only roles must be clearly distinguishable from editing roles;
- restricted roles should feel authoritative but not intimidating;
- long sessions should feel calm rather than decorative.

## 13. Testing and Verification

Verification for this mockup expansion must include:

- build verification;
- route coverage for all role entry points;
- responsive checks for landing, queue, and form-heavy views;
- visual sanity checks for light theme consistency;
- Docker build and serve verification;
- manual role-switch navigation validation.

## 14. Risks

- adding every role at once can make the mockup broad but shallow;
- role-specific navigation can drift into redundancy if not carefully grouped;
- visual refinement and information-architecture expansion together can increase implementation size quickly.

## 15. Recommended Implementation Order

1. refactor design tokens and base shell to light-first enterprise UI;
2. add role landing and route architecture;
3. expand mock data to support all roles;
4. add entity-role refinements to existing pages;
5. add internal role dashboards and detail views;
6. verify role switching, responsive layout, build, and Docker delivery.
