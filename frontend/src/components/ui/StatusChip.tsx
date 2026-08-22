import type { ReactNode } from 'react';

import type { Tone } from '../../data/mockAssessment';

type StatusChipProps = {
  tone: Tone;
  icon?: string;
  children: ReactNode;
};

export function StatusChip({ tone, icon, children }: StatusChipProps) {
  return (
    <span className={`status-chip tone-${tone}`}>
      {icon ? <span aria-hidden="true">{icon}</span> : null}
      <span>{children}</span>
    </span>
  );
}
