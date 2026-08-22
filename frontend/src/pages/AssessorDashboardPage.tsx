import { Link } from 'react-router-dom';

export function AssessorDashboardPage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Assessor dashboard</p>
          <h2>Assigned review queue</h2>
          <p className="hero-copy">
            Work queue first. This view prioritizes assigned entities, pending verification, and
            unresolved revision threads instead of assessment data entry.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="primary-link" to="/assessor/reviews">
            Open review queue
          </Link>
        </div>
      </section>
    </div>
  );
}
