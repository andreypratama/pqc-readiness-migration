import { mockAssessment } from '../data/mockAssessment';
import { SystemDetailPanel } from '../components/systems/SystemDetailPanel';
import { SystemTable } from '../components/systems/SystemTable';

const selectedSystem = mockAssessment.systems[0];

export function K3Page() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">K3 Systems & Crypto Inventory</p>
            <h2>System-centric inventory with visible SBOM and CBOM readiness.</h2>
          </div>
        </div>
        <div className="inline-callout">
          <strong>Search and filters are mocked for demo breadth.</strong>
          <span>Server-side pagination and async imports belong to the full product implementation.</span>
        </div>
        <SystemTable systems={mockAssessment.systems} />
      </section>
      <SystemDetailPanel system={selectedSystem} />
    </div>
  );
}
