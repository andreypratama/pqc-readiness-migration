import { Link } from 'react-router-dom';

import { mockAssessment } from '../data/mockAssessment';
import { SectionCard } from '../components/ui/SectionCard';

export function AssessmentOverviewPage() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Assessment workspace</p>
            <h2>Stay oriented across K1-K5, evidence, and pre-submission validation.</h2>
          </div>
          <Link className="primary-link" to="/entity-admin/assessment/k1">
            Resume next step
          </Link>
        </div>
        <div className="stack-list">
          {mockAssessment.sections.map((section) => (
            <SectionCard
              key={section.key}
              title={section.title}
              summary={section.summary}
              href={section.href}
              progress={section.progress}
              tone={section.tone}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
