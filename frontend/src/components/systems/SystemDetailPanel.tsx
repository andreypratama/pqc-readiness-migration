import type { MockSystem } from '../../data/mockAssessment';

type SystemDetailPanelProps = {
  system: MockSystem;
};

export function SystemDetailPanel({ system }: SystemDetailPanelProps) {
  return (
    <article className="section-card">
      <div className="question-header">
        <h3>{system.name}</h3>
        <span className="pill">{system.status}</span>
      </div>
      <p>{system.recommendation}</p>
      <dl className="detail-grid">
        <div>
          <dt>Quantum Weakness</dt>
          <dd>{system.quantumWeakness}</dd>
        </div>
        <div>
          <dt>Impact</dt>
          <dd>{system.impact}</dd>
        </div>
        <div>
          <dt>Migration Effort</dt>
          <dd>{system.migrationEffort}</dd>
        </div>
        <div>
          <dt>Derived Risk</dt>
          <dd>{system.derivedRisk}</dd>
        </div>
      </dl>
    </article>
  );
}
