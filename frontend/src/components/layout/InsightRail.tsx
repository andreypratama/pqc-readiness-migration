import { getRoleWorkspace } from '../../data/mockRoleWorkspaces';
import { mockAssessment } from '../../data/mockAssessment';
import type { RoleKey } from '../../data/mockRoles';

type InsightRailProps = {
  roleKey?: RoleKey;
};

export function InsightRail({ roleKey }: InsightRailProps) {
  const workspace = roleKey ? getRoleWorkspace(roleKey) : null;

  if (workspace) {
    return (
      <aside className="insight-panel">
        <section className="panel-card">
          <p className="eyebrow">{workspace.insightHeading}</p>
          <ul className="bullet-list">
            {workspace.insightItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </aside>
    );
  }

  return (
    <aside className="insight-panel">
      <section className="panel-card">
        <p className="eyebrow">Submission blockers</p>
        <ul className="bullet-list">
          {mockAssessment.blockers.map((blocker) => (
            <li key={blocker}>{blocker}</li>
          ))}
        </ul>
      </section>

      <section className="panel-card">
        <p className="eyebrow">Recent timeline</p>
        <ul className="timeline-list">
          {mockAssessment.timeline.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
