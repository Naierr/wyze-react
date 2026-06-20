export interface IPriceTagProps {
  price: number;
  /** Struck-through compare-at. Rendered only when greater than `price`. */
  compareAt?: number;
  /** Appended to both prices, e.g. "/mo" for the recurring plan. */
  suffix?: string;
  /** `card` = builder-card pricing; `review` = compact review-line pricing. */
  variant?: 'card' | 'review';
  className?: string;
}
