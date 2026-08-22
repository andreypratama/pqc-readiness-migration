import { roleCatalog } from '../data/mockRoles';
import { RoleCard } from '../components/roles/RoleCard';

const entityRoles = roleCatalog.filter((role) => role.zone === 'Entity Area');
const restrictedRoles = roleCatalog.filter((role) => role.zone === 'Restricted Internal Area');

export function RoleLandingPage() {
  return (
    <div className="role-landing">
      <section className="landing-hero">
        <div>
          <p className="eyebrow">PQC Central Assessment Platform</p>
          <h1>Choose a Demo Role</h1>
          <p className="hero-copy">
            This mockup demonstrates one application serving multiple roles across the PQC
            assessment workflow. Use the role landing below to enter the relevant workspace.
          </p>
        </div>
        <div className="landing-callout">
          <strong>Demo note</strong>
          <p>This is a role selector for walkthrough purposes, not a production authentication flow.</p>
          <div className="landing-stat-grid">
            <div className="metric-card">
              <small>Entity Area</small>
              <h3>{entityRoles.length}</h3>
              <p>workspaces for preparation, contribution, and read-only oversight</p>
            </div>
            <div className="metric-card">
              <small>Restricted Internal Area</small>
              <h3>{restrictedRoles.length}</h3>
              <p>workspaces for assurance, approval, governance, and administration</p>
            </div>
          </div>
        </div>
      </section>

      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Security zone</p>
            <h2>Entity Area</h2>
          </div>
        </div>
        <div className="role-grid">
          {entityRoles.map((role) => (
            <RoleCard key={role.key} role={role} />
          ))}
        </div>
      </section>

      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Security zone</p>
            <h2>Restricted Internal Area</h2>
          </div>
        </div>
        <div className="role-grid">
          {restrictedRoles.map((role) => (
            <RoleCard key={role.key} role={role} />
          ))}
        </div>
      </section>
    </div>
  );
}
