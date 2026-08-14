import { Link } from 'react-router-dom';

import type { ValidationIssue } from '../../data/mockAssessment';

type ValidationPanelProps = {
  issues: ValidationIssue[];
};

export function ValidationPanel({ issues }: ValidationPanelProps) {
  return (
    <div className="stack-list">
      {issues.map((issue) => (
        <article className="section-card" key={issue.message}>
          <div className="question-header">
            <h3>{issue.severity}</h3>
            <Link className="secondary-link" to={issue.href}>
              {issue.actionLabel}
            </Link>
          </div>
          <p>{issue.message}</p>
        </article>
      ))}
    </div>
  );
}
