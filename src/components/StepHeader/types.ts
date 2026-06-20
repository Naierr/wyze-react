import type { IStep } from '@/types/bundle';

export interface IStepHeaderProps {
  step: IStep;
  isOpen: boolean;
  /** Distinct products chosen in this step — the "N selected" count. */
  selectedCount: number;
  onToggle: () => void;
}
