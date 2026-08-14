import { mockAssessment } from '../data/mockAssessment';
import { QuestionCard } from '../components/questionnaire/QuestionCard';

export function K2Page() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">K2 Organization Profile</p>
            <h2>Guided profile, supplier context, and migration team scope.</h2>
          </div>
        </div>
        <div className="stack-list">
          {mockAssessment.k2Questions.map((question) => (
            <QuestionCard key={question.prompt} {...question} />
          ))}
        </div>
      </section>
    </div>
  );
}
