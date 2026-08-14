import { mockAssessment } from '../data/mockAssessment';
import { QuestionCard } from '../components/questionnaire/QuestionCard';

export function K1Page() {
  return (
    <div className="page-stack">
      <section className="page-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">K1 Identity</p>
            <h2>Organization master and assessment-specific respondents.</h2>
          </div>
        </div>
        <div className="stack-list">
          {mockAssessment.k1Questions.map((question) => (
            <QuestionCard key={question.prompt} {...question} />
          ))}
        </div>
      </section>
    </div>
  );
}
