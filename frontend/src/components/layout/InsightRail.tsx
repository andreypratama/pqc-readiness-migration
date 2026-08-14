import { mockAssessment } from '../../data/mockAssessment';

export function InsightRail() {
  return (
    <aside className="insight-panel">
      <section className="panel-card">
        <p className="eyebrow">Submission blockers</p>
        <ul className="bullet-list">
          {mockAssessment.blockers.map((blocker) => (
            <li key={blocker}>{blocker}</li>
          ))}
        </ul>
      </section>

      <section className="panel-card">
        <p className="eyebrow">Recent timeline</p>
        <ul className="timeline-list">
          {mockAssessment.timeline.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
