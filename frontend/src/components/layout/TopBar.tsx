import { Link } from 'react-router-dom';

import { mockAssessment } from '../../data/mockAssessment';
import { StatusChip } from '../ui/StatusChip';

export function TopBar() {
  return (
    <header className="top-bar">
      <div>
        <p className="eyebrow">PQC Central Assessment Platform</p>
        <h1>{mockAssessment.entityName}</h1>
      </div>
      <div className="top-bar-meta">
        <div>
          <p>{mockAssessment.cycleLabel}</p>
          <small>
            {mockAssessment.instrumentVersion} · {mockAssessment.ruleSetVersion}
          </small>
        </div>
        <StatusChip tone="warn">{mockAssessment.assessmentStatus}</StatusChip>
        <Link className="primary-link" to="/assessment">
          {mockAssessment.primaryCta}
        </Link>
      </div>
    </header>
  );
}
