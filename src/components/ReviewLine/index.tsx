import './styles.scss';
import PriceTag from '@/components/PriceTag';
import QuantityStepper from '@/components/QuantityStepper';
import { useBundle } from '@/contexts/BundleContext';
import type { IReviewLineProps } from './types';

/**
 * One summary row. Its stepper shares the bundle context with the matching builder
 * card, so editing either side updates both. Recurring lines (the plan) show no
 * stepper here — they're managed in their own step — matching the design. Pricing
 * is the line total (unit × quantity).
 */
const ReviewLine: React.FC<IReviewLineProps> = ({ line }) => {
  const { increment, decrement } = useBundle();
  const { product, variant, quantity, lineActive, lineCompareAt } = line;

  const min = product.required ? 1 : 0;
  const max = product.maxQuantity ?? Number.MAX_SAFE_INTEGER;
  const showStepper = !product.recurring;
  const suffix = product.recurring ? '/mo' : '';
  const stepperLabel = variant ? `${product.title} — ${variant.label}` : product.title;

  return (
    <div className="review-line">
      <img className="review-line-thumb" src={product.image} alt="" loading="lazy" />

      <span className="review-line-name">
        {product.title}
        {product.required && <span className="review-line-tag"> (Required)</span>}
        {variant && <span className="review-line-variant">{variant.label}</span>}
      </span>

      <div className="review-line-controls">
        {showStepper && (
          <QuantityStepper
            variant="review"
            value={quantity}
            onDecrement={() => decrement(product, variant?.id)}
            onIncrement={() => increment(product, variant?.id)}
            canDecrement={quantity > min}
            canIncrement={quantity < max}
            label={stepperLabel}
          />
        )}
        <PriceTag variant="review" price={lineActive} compareAt={lineCompareAt} suffix={suffix} />
      </div>
    </div>
  );
};

export default ReviewLine;
