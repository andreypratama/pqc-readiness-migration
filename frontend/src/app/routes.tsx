import type { RouteObject } from 'react-router-dom';

import { AppShell } from '../components/layout/AppShell';
import { AssessmentOverviewPage } from '../pages/AssessmentOverviewPage';
import { EntityDashboardPage } from '../pages/EntityDashboardPage';
import { EvidencePage } from '../pages/EvidencePage';
import { K1Page } from '../pages/K1Page';
import { K2Page } from '../pages/K2Page';
import { K3Page } from '../pages/K3Page';
import { K4Page } from '../pages/K4Page';
import { K5Page } from '../pages/K5Page';
import { ReviewPage } from '../pages/ReviewPage';
import { SubmitPage } from '../pages/SubmitPage';

function withShell(element: JSX.Element) {
  return <AppShell>{element}</AppShell>;
}

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: withShell(<EntityDashboardPage />),
  },
  {
    path: '/assessment',
    element: withShell(<AssessmentOverviewPage />),
  },
  {
    path: '/assessment/k1',
    element: withShell(<K1Page />),
  },
  {
    path: '/assessment/k2',
    element: withShell(<K2Page />),
  },
  {
    path: '/assessment/k3',
    element: withShell(<K3Page />),
  },
  {
    path: '/assessment/k4',
    element: withShell(<K4Page />),
  },
  {
    path: '/assessment/k5',
    element: withShell(<K5Page />),
  },
  {
    path: '/assessment/evidence',
    element: withShell(<EvidencePage />),
  },
  {
    path: '/assessment/review',
    element: withShell(<ReviewPage />),
  },
  {
    path: '/assessment/submit',
    element: withShell(<SubmitPage />),
  },
];
