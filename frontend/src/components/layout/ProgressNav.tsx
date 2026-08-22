import { NavLink } from 'react-router-dom';

import { getRoleWorkspace } from '../../data/mockRoleWorkspaces';
import { mockAssessment } from '../../data/mockAssessment';
import type { RoleKey } from '../../data/mockRoles';
import { StatusChip } from '../ui/StatusChip';

const supportLinks = [
  { label: 'Assessment Overview', href: '/assessment' },
  { label: 'Evidence Hub', href: '/assessment/evidence' },
  { label: 'Review & Validation', href: '/assessment/review' },
  { label: 'Submit Preview', href: '/assessment/submit' },
];

type ProgressNavProps = {
  roleKey?: RoleKey;
};

export function ProgressNav({ roleKey }: ProgressNavProps) {
  const workspace = roleKey ? getRoleWorkspace(roleKey) : null;

  if (workspace) {
    return (
      <aside className="nav-panel">
        <section className="panel-card">
          <p className="eyebrow">{workspace.zoneLabel}</p>
          <h2>{workspace.statusLabel}</h2>
          <p className="muted">Primary navigation adapts to the current demo role.</p>
        </section>

        <nav aria-label="Assessment sections" className="panel-card">
          <p className="eyebrow">{workspace.navHeading}</p>
          <ul className="nav-list">
            {workspace.navItems.map((item) => (
              <li key={item.href}>
                <NavLink className="nav-item simple-nav-item" to={item.href}>
                  <span>
                    <strong>{item.label}</strong>
                  </span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <section className="panel-card">
          <p className="eyebrow">Support</p>
          <ul className="support-list">
            {workspace.supportItems.map((link) => (
              <li key={link.href}>
                <NavLink to={link.href}>{link.label}</NavLink>
              </li>
            ))}
          </ul>
        </section>
      </aside>
    );
  }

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
                <StatusChip tone={section.tone} icon={section.tone === 'good' ? '✓' : section.tone === 'warn' ? '⚠' : '✕'}>
                  {section.tone === 'good' ? 'On track' : section.tone === 'warn' ? 'Needs attention' : 'Priority'}
                </StatusChip>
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
