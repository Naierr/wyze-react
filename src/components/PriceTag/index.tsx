import './styles.scss';
import classNames from 'classnames';
import { formatPrice } from '@/utils/format';
import type { IPriceTagProps } from './types';

/** Struck-through compare-at + active price. A zero price renders as "FREE". */
const PriceTag: React.FC<IPriceTagProps> = ({
  price,
  compareAt,
  suffix = '',
  variant = 'card',
  className,
}) => {
  const isFree = price === 0;
  const hasCompare = compareAt !== undefined && compareAt > price;

  return (
    <span className={classNames('price-tag', `price-tag-${variant}`, className)}>
      {hasCompare && (
        <span className="price-tag-compare">
          {formatPrice(compareAt)}
          {suffix}
        </span>
      )}
      <span className={classNames('price-tag-active', { 'price-tag-free': isFree })}>
        {isFree ? 'FREE' : `${formatPrice(price)}${suffix}`}
      </span>
    </span>
  );
};

export default PriceTag;
