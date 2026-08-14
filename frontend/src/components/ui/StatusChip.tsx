import type { ReactNode } from 'react';

import type { Tone } from '../../data/mockAssessment';

type StatusChipProps = {
  tone: Tone;
  children: ReactNode;
};

export function StatusChip({ tone, children }: StatusChipProps) {
  return <span className={`status-chip tone-${tone}`}>{children}</span>;
}
