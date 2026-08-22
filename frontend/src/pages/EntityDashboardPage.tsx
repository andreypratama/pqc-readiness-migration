import { Link } from 'react-router-dom';

import { mockAssessment } from '../data/mockAssessment';
import { MetricCard } from '../components/ui/MetricCard';
import { SectionCard } from '../components/ui/SectionCard';

export function EntityDashboardPage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Entity dashboard</p>
          <h2>One assessment workspace for K1-K5, evidence, validation, and submit readiness.</h2>
          <p className="hero-copy">
            This mockup focuses on breadth: the journey starts with readiness signals, then moves
            into the guided workspace without pretending the reconciled scoring engine already
            exists.
          </p>
        </div>
        <div className="hero-actions">
          <Link className="primary-link" to="/entity-admin/assessment">
            Continue Assessment
          </Link>
          <Link className="secondary-link" to="/entity-admin/assessment/review">
            Open validation view
          </Link>
        </div>
      </section>

      <section className="metric-grid">
        {mockAssessment.metrics.map((metric) => (
          <MetricCard key={metric.label} label={metric.label} value={metric.value} detail={metric.detail} />
        ))}
      </section>

      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">K1-K5 progress</p>
            <h2>Hybrid guided workspace overview</h2>
          </div>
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
