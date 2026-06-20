import type { IReviewLine } from '@/types/bundle';

export interface IReviewSectionProps {
  /** Category subheading, e.g. "Cameras". */
  title: string;
  lines: IReviewLine[];
}
