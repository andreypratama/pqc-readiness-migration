import type { MockSystem } from '../../data/mockAssessment';

type CalculationDrawerProps = {
  system: MockSystem;
};

export function CalculationDrawer({ system }: CalculationDrawerProps) {
  return (
    <article className="section-card calculation-drawer">
      <div className="question-header">
        <h3>View Calculation</h3>
        <span className="pill">Demo explanation</span>
      </div>
      <p>
        This mock explanation keeps the three-factor risk narrative visible without claiming the
        official scoring matrix is finalized.
      </p>
      <ul className="bullet-list">
        <li>Quantum Weakness: {system.quantumWeakness}</li>
        <li>Impact: {system.impact}</li>
        <li>Migration Effort: {system.migrationEffort}</li>
        <li>Result Preview: {system.derivedRisk}</li>
      </ul>
    </article>
  );
}
