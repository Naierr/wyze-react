import type { IGuarantee, IShipping } from '@/types/bundle';
import type { IBundleTotals } from '@/utils/selection';

export interface IReviewSummaryProps {
  totals: IBundleTotals;
  shipping: IShipping;
  guarantee: IGuarantee;
  /** Term used for the "as low as $X/mo" financing line. */
  financingMonths: number;
}
