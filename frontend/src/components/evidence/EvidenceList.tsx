import type { EvidenceItem } from '../../data/mockAssessment';

type EvidenceListProps = {
  items: EvidenceItem[];
};

export function EvidenceList({ items }: EvidenceListProps) {
  return (
    <div className="stack-list">
      {items.map((item) => (
        <article className="section-card" key={item.title}>
          <div className="question-header">
            <h3>{item.title}</h3>
            <span className="pill">{item.status}</span>
          </div>
          <p>{item.detail}</p>
          <small>
            {item.method} · {item.classification}
          </small>
        </article>
      ))}
    </div>
  );
}
