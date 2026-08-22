import { Link } from 'react-router-dom';

export function FinalApproverQueuePage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Approval queue</p>
          <h2>Executive decision queue</h2>
          <p className="hero-copy">
            Final approvers review concise readiness summaries and decision context without access
            to technical result editing.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="primary-link" to="/final-approver/decision">
            Open decision detail
          </Link>
        </div>
      </section>
    </div>
  );
}
