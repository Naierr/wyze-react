import './styles.scss';
import classNames from 'classnames';
import { MinusIcon, PlusIcon } from '@/components/icons';
import type { IQuantityStepperProps } from './types';

/**
 * Presentational stepper — holds no quantity of its own. Both the builder cards and
 * the review-panel lines render this and feed it value + handlers from the bundle
 * context, which is how the two stay in lock-step.
 */
const QuantityStepper: React.FC<IQuantityStepperProps> = ({
  value,
  onDecrement,
  onIncrement,
  canDecrement,
  canIncrement,
  label,
  variant = 'card',
}) => (
  <div className={classNames('quantity-stepper', `quantity-stepper-${variant}`)}>
    <button
      type="button"
      className="quantity-stepper-button quantity-stepper-minus"
      onClick={onDecrement}
      disabled={!canDecrement}
      aria-label={`Decrease ${label} quantity`}
    >
      <MinusIcon className="quantity-stepper-icon" />
    </button>

    <span className="quantity-stepper-value">{value}</span>

    <button
      type="button"
      className="quantity-stepper-button quantity-stepper-plus"
      onClick={onIncrement}
      disabled={!canIncrement}
      aria-label={`Increase ${label} quantity`}
    >
      <PlusIcon className="quantity-stepper-icon" />
    </button>
  </div>
);

export default QuantityStepper;
