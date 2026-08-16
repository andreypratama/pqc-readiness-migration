# Bilingual Interactive Assessment Demo Design

## Summary

This design upgrades the current PQC readiness frontend mockup into a bilingual demo application with interactive assessment forms, local draft persistence, and a stronger product specification path for backend implementation. The solution stays aligned with the PRD principle that the product is a domain-driven assessment platform, not a direct spreadsheet port, while still reconstructing operational field structures from the official `.xlsm` workbook.

## Goals

- Add a global language switch across the entire demo application with Indonesian and English options.
- Convert all assessment pages into interactive, fillable workflows.
- Persist demo draft data locally with `localStorage` so entered data survives refresh and walkthrough sessions.
- Align field structures and guidance with the workbook sections K1 through K5, plus Evidence, Review & Validation, and Submit.
- Improve the PRD so backend implementation can proceed with clearer domain, lifecycle, and interface guidance.

## Non-Goals

- Building a production-grade backend or real workflow engine in this phase.
- Executing workbook macros or VBA.
- Claiming the demo scoring logic as a canonical rules engine.
- Replacing the PRD's domain-driven approach with a spreadsheet clone.

## Product Constraints

- The workbook remains an operational reference, not the final rules authority.
- The demo must remain runnable as a static frontend and via Docker Compose.
- Persistence is local only and must work without a backend service.
- The resulting frontend model should be easy to map into future backend contracts.

## Architecture

The frontend will gain two cross-cutting application layers: a language layer and a draft-persistence layer. The language layer will expose a global `id`/`en` selection and provide translated copy for navigation, dashboards, forms, helper text, and call-to-action labels. The persistence layer will store a full assessment draft in `localStorage`, including user-entered values and lightweight workflow state.

Assessment pages will move from static display components to structured interactive forms. The implementation will use a normalized draft shape that groups answers by section, while still supporting repeatable workbook-driven collections such as supplier organizations, migration team members, systems, SBOM items, CBOM items, evidence records, and per-system K4 assessments.

The demo will show derived summaries and validation previews where useful, but any logic that could be disputed by the workbook or technical guide will be marked as preview/demo behavior rather than final scoring truth.

## Global UX Design

### Language Switching

The top bar will include a language switcher available on every page. Changing language updates visible copy immediately and persists the selected language to `localStorage`. The switcher is global rather than per role so users can review the same assessment content in either language without losing form progress.

### Form Interaction Pattern

All interactive pages will use a consistent pattern:

- section header and short purpose statement;
- workbook-informed instructions;
- example or hint text where the workbook includes examples;
- editable fields;
- autosave feedback;
- next-step navigation.

### Draft Persistence

Form edits will autosave to `localStorage` using a single assessment draft object. The demo should restore values on reload and maintain the language preference independently from the assessment content.

## Data Model

The frontend draft model should separate app preferences from assessment content.

### App Settings

- `language: 'id' | 'en'`

### Assessment Draft

- `assessmentId`
- `entityProfile`
- `k1Identity`
- `k2Profile`
- `k2Suppliers[]`
- `k2MigrationTeam`
- `k3Systems[]`
- `k3SbomItems[]`
- `k3CbomItems[]`
- `k4Assessments[]`
- `k5MaturityAnswers[]`
- `evidenceItems[]`
- `reviewState`
- `submissionState`

This shape is intentionally backend-friendly: repeatable sections become arrays, section-specific answers remain grouped, and future APIs can expose these resources independently.

## Page-by-Page Design

### Role Landing and Dashboards

All pages will consume translated copy from the global language layer. The selected language appears in the shell header and applies to every role workspace. Existing dashboard content remains demo-oriented, but labels and narrative copy become bilingual.

### K1 Identity

K1 becomes a fillable form for respondent and organization identity. Fields will mirror workbook content such as completion date, respondent name, respondent title, organization name, sector, IIV indicator, phone number, and email. Helper text and examples should be drawn from workbook intent where available.

### K2.1 Organization Profile

K2.1 becomes a guided questionnaire page with structured answers and supporting notes. The UI should preserve workbook-style prompts while presenting them in a cleaner web form. Derived organization profile summaries may appear as preview-only outputs.

### K2.2 Supplier Organizations

K2.2 becomes a repeatable supplier workflow. Users can add one or more supplier organizations, fill organization identity fields, and answer the supplier-specific profile questionnaire for each one. This replaces the workbook habit of duplicating flows manually while preserving the same informational content.

### K2.3 Migration Team

K2.3 becomes a structured form with two parts:

- migration team identity and scope fields;
- repeatable migration team member rows.

The implementation should support adding and removing team members, with fields for role, name, organization title, unit, migration responsibility, and contact details.

### K3.1 System Inventory

K3.1 becomes an editable systems table and detail form. Users should be able to add, edit, and remove systems. The form should cover the operational workbook fields needed for system inventory, including system identity, owner, purpose, service mode, data categories, connected services, and other inventory context.

### K3.2 SBOM

K3.2 becomes an editable SBOM table linked to systems. Each SBOM record should include identifiers and software component details such as component name, type, version, dependency, vendor, and notes.

### K3.3 CBOM

K3.3 becomes an editable CBOM table linked to systems and optionally SBOM items. Each record should carry algorithm inventory details such as algorithm, key length or hash output, mode or parameter, function, key storage location, and usage context.

### K4.1 Quantum Weakness

K4.1 becomes an interactive per-system assessment page. Users select or open a system and answer the quantum weakness prompts using guided choices. The page may show a preview result, but the UI must avoid presenting that preview as canonical scoring truth.

### K4.2 Impact Analysis

K4.2 becomes an interactive per-system form capturing the workbook-style impact questions. The UI should maintain clear separation between answer input, guidance, and preview notes so the future backend rule engine can replace or validate the derived outputs.

### K4.3 Migration Effort

K4.3 becomes an interactive per-system form for migration effort assessment. Questions and answer choices should align with workbook intent and preserve any visible examples or notes needed for operator understanding.

### K5 Maturity

K5 becomes an editable maturity assessment for all listed maturity domains. Each domain should allow level selection, show its descriptive explanation, and optionally associate supporting evidence references. The current ladder-style display evolves into an input-first experience with a preview of the resulting maturity narrative.

### Evidence

The Evidence page becomes an interactive evidence manager. Users can add, edit, and review evidence items with method, classification, status, section linkage, and descriptive notes. Methods must support uploaded, referenced, and offline-verified evidence models, even if upload behavior remains demo-level in the frontend.

### Review and Validation

The Review & Validation page becomes a live validation workspace that reads the assessment draft and highlights missing or inconsistent information. Validation in this phase is heuristic and demo-oriented, not a full engine. Typical checks include required-field gaps, incomplete supplier records, systems missing CBOM coverage, or maturity claims missing evidence links.

### Submit

The Submit page becomes an interactive readiness checkpoint. Users confirm required acknowledgements, review validation state, and perform a mock submit action that changes local draft status to a submitted demo state. The page must clearly communicate that this is a demo handoff and not a final production workflow transition.

## Localization Design

The application should centralize user-facing text so page components do not hardcode bilingual strings independently. Labels, helper text, button copy, section headings, badges, and validation text should resolve from a shared translation structure. The implementation should support current needs without prematurely building a full enterprise i18n system.

## Validation Design

The demo will support three practical validation layers:

- field-level validation for required values and input format;
- section-level validation for incomplete repeatable records or missing cross-links;
- submit-readiness validation for issues that block or warn before mock submission.

Validation messages must also be bilingual.

## Persistence Design

`localStorage` should store:

- the active language;
- the active assessment draft;
- lightweight workflow metadata such as last updated time or draft status if needed.

Persistence should be resilient to reloads but can assume a single-browser demo context. No cross-device sync is required.

## PRD Improvement Plan

The current `prd.md` is strong on product direction but still under-specifies backend-relevant details. It should be expanded to include:

### Canonical Domain Model

Define the main resources and relationships, including entity, assessment cycle, assessment, section answer, supplier profile, migration team member, system inventory, SBOM item, CBOM item, K4 system assessment, maturity answer, evidence item, revision request, validation result, approval decision, and final report artifact.

### State Transition Definitions

Clarify each lifecycle state, allowed transitions, and the role authorized to trigger each transition.

### Data Ownership and Isolation

Specify what belongs to the entity workspace, what belongs to internal reviewers, and what becomes immutable after finalization.

### Dual-Layer Result Model

Define how self-assessment and verified assessment coexist without the verified layer overwriting the entity's original raw inputs.

### Instrument Execution Boundary

Separate demo/frontend derivations from backend rule-engine responsibilities. Explicitly mark that unresolved workbook discrepancies remain blocked pending canonical instrument configuration.

### API Surface Draft

Outline the likely backend resources and operations needed by the frontend, such as assessment drafts, systems, SBOM, CBOM, evidence, validation, submission, review, revision, and approval resources.

### Persistence Expectations

Document the need for version-aware persistence, immutable final records, audit trail behavior, and rule-set references.

### Validation Layers

Differentiate client validation, workflow validation, backend rules validation, and authorization enforcement.

### Discrepancy Register Hooks

Add explicit placeholders for workbook or methodology conflicts that require SME resolution instead of silent engineering interpretation.

## Testing Strategy

Frontend work should be covered by:

- unit tests for language switching and persistence behavior;
- page tests for key interactive flows;
- draft restoration tests from `localStorage`;
- validation behavior tests for required fields and submit readiness;
- build verification for static deployment compatibility.

## Delivery Strategy

Implementation should proceed in narrow layers:

1. introduce language and draft persistence infrastructure;
2. convert K1 and K2 to interactive forms;
3. convert K3 tables and detail forms;
4. convert K4 per-system assessments;
5. convert K5, Evidence, Review & Validation, and Submit;
6. upgrade `prd.md` with backend-oriented sections;
7. verify Docker and static build behavior after each major layer.

This order reduces risk by establishing shared plumbing before section-heavy page conversions and keeps the demo deployable throughout the work.

## Risks and Mitigations

### Risk: Workbook fidelity is misinterpreted

Mitigation: keep workbook-aligned field names and clearly separate preview logic from canonical scoring logic.

### Risk: Frontend state shape becomes too demo-specific

Mitigation: normalize repeatable records and group draft content by backend-friendly domains.

### Risk: Translation copy becomes fragmented

Mitigation: centralize all translatable strings behind a single language layer.

### Risk: Validation implies unsupported business truth

Mitigation: label demo validations as readiness checks, not final assessment decisions.

## Success Criteria

- Users can switch between Indonesian and English on every page.
- Users can fill all assessment-related pages interactively.
- Refreshing the page keeps entered values and the chosen language.
- The assessment flow feels coherent from K1 through Submit.
- The PRD becomes materially more useful for backend implementation planning.
