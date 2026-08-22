import { Link } from 'react-router-dom';

export function ContributorDashboardPage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Contributor dashboard</p>
          <h2>Assigned Contribution Tasks</h2>
          <p className="hero-copy">
            This workspace is optimized for contributors who need to answer assigned items,
            update inventory details, and respond to evidence follow-up without owning submission.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="primary-link" to="/contributor/tasks">
            Open task queue
          </Link>
        </div>
      </section>

      <section className="metric-grid">
        <article className="metric-card">
          <p className="eyebrow">Evidence requests</p>
          <h3>2</h3>
          <p className="muted">High-priority items need upload or reference completion.</p>
        </article>
        <article className="metric-card">
          <p className="eyebrow">Questionnaire updates</p>
          <h3>3</h3>
          <p className="muted">Assigned sections are waiting for contributor response.</p>
        </article>
      </section>
    </div>
  );
}
