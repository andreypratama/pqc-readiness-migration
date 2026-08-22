export function FinalApproverDecisionPage() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Approval decision</p>
            <h2>Final review summary</h2>
          </div>
        </div>
        <article className="section-card">
          <h3>Approval boundary</h3>
          <p>
            This role can approve or return for revision, but all technical results remain
            read-only at this stage.
          </p>
          <div className="hero-actions">
            <button className="primary-link primary-button" type="button">
              Approve
            </button>
            <button className="secondary-link" type="button">
              Return for Revision
            </button>
          </div>
        </article>
      </section>
    </div>
  );
}
