import { Link } from 'react-router-dom';

import type { DemoRole } from '../../data/mockRoles';

type RoleCardProps = {
  role: DemoRole;
};

export function RoleCard({ role }: RoleCardProps) {
  return (
    <article className="role-card">
      <span className="pill">{role.label.split(' ')[0]} workspace</span>
      <h3>{role.label}</h3>
      <p>{role.summary}</p>
      <Link className="primary-link" to={role.href}>
        Enter Workspace
      </Link>
    </article>
  );
}
