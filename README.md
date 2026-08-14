# PQC Central Assessment Platform Mockup

Frontend breadth mockup for the `Entity self-assessment` journey from the PRD. This repository currently contains a static React demo designed for:

- local presentation through `docker compose`
- static live demo deployment through GitHub Pages

## Demo Scope

The mockup covers:

- entity dashboard
- assessment workspace overview
- K1 to K5 navigation
- system-centric K3 and K4 views
- evidence hub
- review and validation
- submit preview

The demo is intentionally frontend-only. It does not include real persistence, authentication, uploads, rule reconciliation, or workflow state changes.

## Local Development

Install dependencies and run the frontend directly:

```bash
cd frontend
npm install
npm test -- --run
npm run build
```

To run the Vite development server locally:

```bash
cd frontend
npm install
npm run dev
```

Then open the local URL printed by Vite, usually `http://localhost:5173`.

## Docker Compose Demo

Build and serve the static demo on port `8080`:

```bash
docker compose up --build
```

Then open [http://localhost:8080](http://localhost:8080).

## GitHub Pages

The app uses hash-based routing so it can be hosted on GitHub Pages without custom rewrite rules.

The workflow at `.github/workflows/deploy-pages.yml` builds `frontend/dist` and publishes it with GitHub Pages Actions.

### How to publish

To publish this demo to GitHub Pages:

1. Push this repository to GitHub.
2. Open the repository on GitHub.
3. Go to `Settings` -> `Pages`.
4. Under `Build and deployment`, set `Source` to `GitHub Actions`.
5. Push to a branch that triggers the workflow.

Current workflow triggers:

- `main`
- `codex/entity-self-assessment-mockup`

6. Wait for the `Deploy GitHub Pages` workflow to finish in the `Actions` tab.
7. After it succeeds, GitHub will show the Pages URL in `Settings` -> `Pages`.

### Recommended release flow

If this mockup is ready to become the main live demo:

1. Merge the working branch into `main`.
2. Push `main` to GitHub.
3. Let the workflow build `frontend/dist` and deploy automatically.

If needed later, this setup can also be extended with:

- deployment only from `main`
- a custom domain
- additional branding or homepage metadata

## Notes

- `frontend/` contains the mockup application.
- `docs/superpowers/specs/` contains the approved design doc.
- `docs/superpowers/plans/` contains the implementation plan used for this build.
