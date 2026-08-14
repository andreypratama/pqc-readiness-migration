import { mockAssessment } from '../data/mockAssessment';
import { ValidationPanel } from '../components/review/ValidationPanel';

export function ReviewPage() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">Review and Validation</p>
            <h2>Errors block submission, warnings keep quality visible, and info maintains context.</h2>
          </div>
        </div>
        <ValidationPanel issues={mockAssessment.validationIssues} />
      </section>
    </div>
  );
}
