import { Link } from 'react-router-dom';

import { getRoleWorkspace } from '../../data/mockRoleWorkspaces';
import { mockAssessment } from '../../data/mockAssessment';
import type { RoleKey } from '../../data/mockRoles';
import { StatusChip } from '../ui/StatusChip';

type TopBarProps = {
  roleKey?: RoleKey;
};

export function TopBar({ roleKey }: TopBarProps) {
  const workspace = roleKey ? getRoleWorkspace(roleKey) : null;
  const isLanding = !workspace;

  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">{workspace ? workspace.zoneLabel : 'Role Landing'}</p>
        <h1>{workspace ? workspace.title : 'PQC Readiness Demo'}</h1>
      </div>
      <div className="top-bar-meta">
        <div>
          <p>{workspace ? mockAssessment.cycleLabel : 'Role-based walkthrough selector'}</p>
          <small>
            {mockAssessment.instrumentVersion} · {mockAssessment.ruleSetVersion}
          </small>
        </div>
        <StatusChip tone={workspace ? 'neutral' : 'good'} icon={workspace ? '●' : '✓'}>
          {workspace ? workspace.statusLabel : 'Landing ready'}
        </StatusChip>
        {workspace?.primaryAction ? (
          <Link className="primary-link" to={workspace.primaryAction.href}>
            {workspace.primaryAction.label}
          </Link>
        ) : isLanding ? null : (
          <Link className="secondary-link" to="/">
            Role Landing
          </Link>
        )}
      </div>
    </header>
  );
}
