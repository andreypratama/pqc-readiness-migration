import { Link } from 'react-router-dom';

import type { Tone } from '../../data/mockAssessment';
import { StatusChip } from './StatusChip';

type SectionCardProps = {
  title: string;
  summary: string;
  href: string;
  progress: string;
  tone: Tone;
};

export function SectionCard({ title, summary, href, progress, tone }: SectionCardProps) {
  return (
    <article className="section-card">
      <div className="section-card-header">
        <div>
          <h3>{title}</h3>
          <p>{summary}</p>
        </div>
        <StatusChip tone={tone}>{progress}</StatusChip>
      </div>
      <Link className="secondary-link" to={href}>
        Open section
      </Link>
    </article>
  );
}
