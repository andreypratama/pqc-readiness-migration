import { mockAssessment } from '../data/mockAssessment';
import { CalculationDrawer } from '../components/systems/CalculationDrawer';
import { SystemDetailPanel } from '../components/systems/SystemDetailPanel';

const selectedSystem = mockAssessment.systems[0];

export function K4Page() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">K4 Risk Assessment</p>
            <h2>Explainable risk preview for priority systems.</h2>
          </div>
        </div>
        <button className="primary-link primary-button" type="button">
          View Calculation
        </button>
      </section>
      <SystemDetailPanel system={selectedSystem} />
      <CalculationDrawer system={selectedSystem} />
    </div>
  );
}
