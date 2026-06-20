export interface IQuantityStepperProps {
  value: number;
  onDecrement: () => void;
  onIncrement: () => void;
  /** Minus enabled — false at the floor (0, or 1 for a required line). */
  canDecrement: boolean;
  /** Plus enabled — false at a product's max quantity. */
  canIncrement: boolean;
  /** Accessible noun the button labels are built from, e.g. "Wyze Cam v4 — White". */
  label: string;
  /** `card` = builder-card stepper; `review` = compact review-line stepper. */
  variant?: 'card' | 'review';
}
