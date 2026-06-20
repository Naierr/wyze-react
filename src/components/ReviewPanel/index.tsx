import './styles.scss';
import ReviewSection from '@/components/ReviewSection';
import ReviewSummary from '@/components/ReviewSummary';
import { CATALOG } from '@/data/catalog';
import { useBundle } from '@/contexts/BundleContext';
import { buildReviewLines, computeTotals } from '@/utils/selection';
import { ProductCategory } from '@/types/bundle';

/** Review-panel grouping order (independent of the builder's step order). */
const CATEGORY_ORDER: ProductCategory[] = [
  ProductCategory.CAMERAS,
  ProductCategory.SENSORS,
  ProductCategory.ACCESSORIES,
  ProductCategory.PLAN,
];

/**
 * The right column: a live mirror of the configured system. Everything here is
 * derived from the selection map — sections, line totals, grand total — so it
 * recomputes on every change with no duplicated state.
 */
const ReviewPanel: React.FC = () => {
  const { selections } = useBundle();
  const { products, shipping, guarantee, financingMonths } = CATALOG;

  const lines = buildReviewLines(selections, products);
  const totals = computeTotals(lines, shipping);
  const isEmpty = lines.length === 0;

  return (
    <aside className="review-panel" aria-label="Your security system">
      <header className="review-panel-head">
        <h2 className="review-panel-title">Your security system</h2>
        <p className="review-panel-subtitle">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </header>

      {isEmpty ? (
        <p className="review-panel-empty">
          Your system is empty — add a product on the left to get started.
        </p>
      ) : (
        <div className="review-panel-sections">
          {CATEGORY_ORDER.map((category) => {
            const categoryLines = lines.filter((line) => line.product.category === category);
            if (!categoryLines.length) return null;
            return <ReviewSection key={category} title={category} lines={categoryLines} />;
          })}
        </div>
      )}

      <ReviewSummary
        totals={totals}
        shipping={shipping}
        guarantee={guarantee}
        financingMonths={financingMonths}
      />
    </aside>
  );
};

export default ReviewPanel;
