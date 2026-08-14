import { mockAssessment } from '../data/mockAssessment';
import { LadderCard } from '../components/questionnaire/LadderCard';

export function K5Page() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">K5 Maturity</p>
            <h2>Maturity ladder view across eight domains.</h2>
          </div>
        </div>
        <div className="maturity-grid">
          {mockAssessment.maturityDomains.map((domain) => (
            <LadderCard key={domain.title} {...domain} />
          ))}
        </div>
      </section>
    </div>
  );
}
