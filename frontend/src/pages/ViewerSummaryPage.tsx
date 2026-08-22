export function ViewerSummaryPage() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Read-only summary</p>
            <h2>Assessment progress and key findings</h2>
          </div>
        </div>
        <div className="stack-list">
          <article className="section-card">
            <h3>Current status</h3>
            <p>The active cycle remains in self-assessment with unresolved validation warnings.</p>
          </article>
          <article className="section-card">
            <h3>Key attention areas</h3>
            <p>K3 inventory completeness and K4 evidence justification remain the main blockers.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
