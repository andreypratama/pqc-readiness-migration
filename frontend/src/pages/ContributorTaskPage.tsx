export function ContributorTaskPage() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Assigned tasks</p>
            <h2>Contribution queue for inventory, questionnaires, and evidence</h2>
          </div>
        </div>
        <div className="stack-list">
          <article className="section-card">
            <h3>K2 supplier dependency clarification</h3>
            <p>Update the supplier scope note and attach supporting evidence reference.</p>
          </article>
          <article className="section-card">
            <h3>K3 system owner correction</h3>
            <p>Confirm the accountable owner for the payment switch inventory record.</p>
          </article>
        </div>
      </section>
    </div>
  );
}
