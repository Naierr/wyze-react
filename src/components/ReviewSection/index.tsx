import './styles.scss';
import ReviewLine from '@/components/ReviewLine';
import type { IReviewSectionProps } from './types';

/** A category group in the review panel: subheading + its lines. */
const ReviewSection: React.FC<IReviewSectionProps> = ({ title, lines }) => (
  <div className="review-section">
    <p className="review-section-title">{title}</p>
    <div className="review-section-lines">
      {lines.map((line) => (
        <ReviewLine key={line.key} line={line} />
      ))}
    </div>
  </div>
);

export default ReviewSection;
