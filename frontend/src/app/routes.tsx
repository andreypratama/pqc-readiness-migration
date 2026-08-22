import type { RouteObject } from 'react-router-dom';

import { AppShell } from '../components/layout/AppShell';
import { AssessmentOverviewPage } from '../pages/AssessmentOverviewPage';
import { AssessmentManagerDashboardPage } from '../pages/AssessmentManagerDashboardPage';
import { AssessorDashboardPage } from '../pages/AssessorDashboardPage';
import { AssessorReviewPage } from '../pages/AssessorReviewPage';
import { ContributorDashboardPage } from '../pages/ContributorDashboardPage';
import { ContributorTaskPage } from '../pages/ContributorTaskPage';
import { EntityDashboardPage } from '../pages/EntityDashboardPage';
import { EvidencePage } from '../pages/EvidencePage';
import { FinalApproverDecisionPage } from '../pages/FinalApproverDecisionPage';
import { FinalApproverQueuePage } from '../pages/FinalApproverQueuePage';
import { K1Page } from '../pages/K1Page';
import { K2Page } from '../pages/K2Page';
import { K3Page } from '../pages/K3Page';
import { K4Page } from '../pages/K4Page';
import { K5Page } from '../pages/K5Page';
import { LeadAssessorDashboardPage } from '../pages/LeadAssessorDashboardPage';
import { RoleLandingPage } from '../pages/RoleLandingPage';
import { ReviewPage } from '../pages/ReviewPage';
import { SubmitPage } from '../pages/SubmitPage';
import { SuperAdminDashboardPage } from '../pages/SuperAdminDashboardPage';
import { ViewerDashboardPage } from '../pages/ViewerDashboardPage';
import { ViewerSummaryPage } from '../pages/ViewerSummaryPage';

function withShell(
  element: JSX.Element,
  options?: { roleKey?: import('../data/mockRoles').RoleKey; showNavigation?: boolean; showInsights?: boolean },
) {
  return (
    <AppShell
      roleKey={options?.roleKey}
      showNavigation={options?.showNavigation}
      showInsights={options?.showInsights}
    >
      {element}
    </AppShell>
  );
}

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: withShell(<RoleLandingPage />, { showNavigation: false, showInsights: false }),
  },
  {
    path: '/entity-admin',
    element: withShell(<EntityDashboardPage />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment',
    element: withShell(<AssessmentOverviewPage />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment/k1',
    element: withShell(<K1Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment/k2',
    element: withShell(<K2Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment/k3',
    element: withShell(<K3Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment/k4',
    element: withShell(<K4Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment/k5',
    element: withShell(<K5Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment/evidence',
    element: withShell(<EvidencePage />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment/review',
    element: withShell(<ReviewPage />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/entity-admin/assessment/submit',
    element: withShell(<SubmitPage />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/contributor',
    element: withShell(<ContributorDashboardPage />, { roleKey: 'contributor' }),
  },
  {
    path: '/contributor/tasks',
    element: withShell(<ContributorTaskPage />, { roleKey: 'contributor' }),
  },
  {
    path: '/contributor/evidence',
    element: withShell(<EvidencePage />, { roleKey: 'contributor' }),
  },
  {
    path: '/viewer',
    element: withShell(<ViewerDashboardPage />, { roleKey: 'viewer' }),
  },
  {
    path: '/viewer/summary',
    element: withShell(<ViewerSummaryPage />, { roleKey: 'viewer' }),
  },
  {
    path: '/assessor',
    element: withShell(<AssessorDashboardPage />, { roleKey: 'assessor' }),
  },
  {
    path: '/assessor/reviews',
    element: withShell(<AssessorReviewPage />, { roleKey: 'assessor' }),
  },
  {
    path: '/assessor/evidence',
    element: withShell(<EvidencePage />, { roleKey: 'assessor' }),
  },
  {
    path: '/lead-assessor',
    element: withShell(<LeadAssessorDashboardPage />, { roleKey: 'lead-assessor' }),
  },
  {
    path: '/lead-assessor/board',
    element: withShell(<LeadAssessorDashboardPage />, { roleKey: 'lead-assessor' }),
  },
  {
    path: '/assessment-manager',
    element: withShell(<AssessmentManagerDashboardPage />, { roleKey: 'assessment-manager' }),
  },
  {
    path: '/assessment-manager/workload',
    element: withShell(<AssessmentManagerDashboardPage />, { roleKey: 'assessment-manager' }),
  },
  {
    path: '/final-approver',
    element: withShell(<FinalApproverQueuePage />, { roleKey: 'final-approver' }),
  },
  {
    path: '/final-approver/queue',
    element: withShell(<FinalApproverQueuePage />, { roleKey: 'final-approver' }),
  },
  {
    path: '/final-approver/decision',
    element: withShell(<FinalApproverDecisionPage />, { roleKey: 'final-approver' }),
  },
  {
    path: '/super-admin',
    element: withShell(<SuperAdminDashboardPage />, { roleKey: 'super-admin' }),
  },
  {
    path: '/super-admin/provisioning',
    element: withShell(<SuperAdminDashboardPage />, { roleKey: 'super-admin' }),
  },
  {
    path: '/assessment',
    element: withShell(<AssessmentOverviewPage />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/assessment/k1',
    element: withShell(<K1Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/assessment/k2',
    element: withShell(<K2Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/assessment/k3',
    element: withShell(<K3Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/assessment/k4',
    element: withShell(<K4Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/assessment/k5',
    element: withShell(<K5Page />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/assessment/evidence',
    element: withShell(<EvidencePage />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/assessment/review',
    element: withShell(<ReviewPage />, { roleKey: 'entity-admin' }),
  },
  {
    path: '/assessment/submit',
    element: withShell(<SubmitPage />, { roleKey: 'entity-admin' }),
  },
];
