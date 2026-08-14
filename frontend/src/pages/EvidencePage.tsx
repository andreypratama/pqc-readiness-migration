import { mockAssessment } from '../data/mockAssessment';
import { EvidenceList } from '../components/evidence/EvidenceList';

export function EvidencePage() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Evidence Hub</p>
            <h2>Hybrid evidence model across uploaded, referenced, and offline verification.</h2>
          </div>
        </div>
        <EvidenceList items={mockAssessment.evidenceItems} />
      </section>
    </div>
  );
}
