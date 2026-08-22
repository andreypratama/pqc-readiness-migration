import { Link } from 'react-router-dom';

export function ViewerDashboardPage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Viewer dashboard</p>
          <h2>Read-only assessment overview</h2>
          <p className="hero-copy">
            Viewer mode keeps the same product context while removing editing and submission
            controls. It is designed for stakeholders who need visibility without operational risk.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="primary-link" to="/viewer/summary">
            Open assessment summary
          </Link>
        </div>
      </section>
    </div>
  );
}
