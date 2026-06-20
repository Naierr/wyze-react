import './styles.scss';
import Builder from '@/components/Builder';
import ReviewPanel from '@/components/ReviewPanel';

/**
 * The two-column experience: builder on the left, the live review panel beside it.
 * At tablet width and below it collapses to a single column with the review below
 * the builder.
 */
const BundleBuilder: React.FC = () => (
  <main className="bundle-builder">
    <div className="bundle-builder-inner">
      <div className="bundle-builder-main">
        <Builder />
      </div>
      <div className="bundle-builder-aside">
        <ReviewPanel />
      </div>
    </div>
  </main>
);

export default BundleBuilder;
