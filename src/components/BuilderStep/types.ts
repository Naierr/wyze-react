import type { ReactNode } from 'react';
import type { IStep } from '@/types/bundle';

export interface IBuilderStepProps {
  step: IStep;
  /** 0-based position — drives the "STEP {index + 1} OF {total}" eyebrow. */
  index: number;
  total: number;
  isOpen: boolean;
  selectedCount: number;
  onToggle: () => void;
  /** Advance to the following step (the "Next: …" button). */
  onNext: () => void;
  children: ReactNode;
}
