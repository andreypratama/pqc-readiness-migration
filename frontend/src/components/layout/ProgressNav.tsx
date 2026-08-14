import { NavLink } from 'react-router-dom';

import { mockAssessment } from '../../data/mockAssessment';
import { StatusChip } from '../ui/StatusChip';

const supportLinks = [
  { label: 'Assessment Overview', href: '/assessment' },
  { label: 'Evidence Hub', href: '/assessment/evidence' },
  { label: 'Review & Validation', href: '/assessment/review' },
  { label: 'Submit Preview', href: '/assessment/submit' },
];

export function ProgressNav() {
  return (
    <aside className="nav-panel">
      <section className="panel-card">
        <p className="eyebrow">Assessment completion</p>
        <h2>{mockAssessment.completion}</h2>
        <p className="muted">Completion is not the same as maturity. Validation and evidence still matter.</p>
      </section>

      <nav aria-label="Assessment sections" className="panel-card">
        <p className="eyebrow">K1-K5 workspace</p>
        <ul className="nav-list">
          {mockAssessment.sections.map((section) => (
            <li key={section.key}>
              <NavLink className="nav-item" to={section.href}>
                <span>
                  <strong>{section.title}</strong>
                  <small>{section.progress}</small>
                </span>
                <StatusChip tone={section.tone}>{section.tone === 'good' ? 'On track' : section.tone === 'warn' ? 'Needs attention' : 'Priority'}</StatusChip>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <section className="panel-card">
        <p className="eyebrow">Supporting sections</p>
        <ul className="support-list">
          {supportLinks.map((link) => (
            <li key={link.href}>
              <NavLink to={link.href}>{link.label}</NavLink>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
