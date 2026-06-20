import './styles.scss';
import { useState } from 'react';
import PriceTag from '@/components/PriceTag';
import { useBundle } from '@/contexts/BundleContext';
import { formatPrice } from '@/utils/format';
import type { IReviewSummaryProps } from './types';

/**
 * Everything below the line items: shipping, the satisfaction guarantee, financing,
 * the (computed) total with savings, the checkout CTA and the save-for-later link.
 * Totals are derived live from the selection, so they recalculate as quantities change.
 */
const ReviewSummary: React.FC<IReviewSummaryProps> = ({
  totals,
  shipping,
  guarantee,
  financingMonths,
}) => {
  const { saveForLater, isSaved } = useBundle();
  const [confirmed, setConfirmed] = useState(false);

  const monthly = financingMonths > 0 ? totals.activeTotal / financingMonths : 0;

  const handleCheckout = () => {
    setConfirmed(true);
    window.setTimeout(() => setConfirmed(false), 4000);
  };

  return (
    <div className="review-summary">
      <div className="review-summary-shipping">
        <img className="review-summary-shipping-icon" src="/images/fast-shipping.svg" alt="" />
        <span className="review-summary-shipping-label">{shipping.label}</span>
        <PriceTag variant="review" price={shipping.price} compareAt={shipping.compareAt} />
      </div>

      <div className="review-summary-guarantee">
        <img className="review-summary-guarantee-badge" src={guarantee.image} alt="" />
        <div className="review-summary-guarantee-text">
          <p className="review-summary-guarantee-title">{guarantee.title}</p>
          <p className="review-summary-guarantee-desc">{guarantee.description}</p>
        </div>
      </div>

      <div className="review-summary-totals">
        <span className="review-summary-financing">as low as {formatPrice(monthly)}/mo</span>
        <span className="review-summary-amounts">
          {totals.savings > 0 && (
            <span className="review-summary-compare">{formatPrice(totals.compareTotal)}</span>
          )}
          <span className="review-summary-total">{formatPrice(totals.activeTotal)}</span>
        </span>
      </div>

      {totals.savings > 0 && (
        <p className="review-summary-savings">
          Congrats! You&rsquo;re saving {formatPrice(totals.savings)} on your security bundle!
        </p>
      )}

      <button type="button" className="review-summary-checkout" onClick={handleCheckout}>
        {confirmed ? '🎉 Order placed!' : 'Checkout'}
      </button>

      <button type="button" className="review-summary-save" onClick={saveForLater}>
        {isSaved ? 'Saved ✓' : 'Save my system for later'}
      </button>
    </div>
  );
};

export default ReviewSummary;
