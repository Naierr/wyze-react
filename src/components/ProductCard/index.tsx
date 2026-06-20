import './styles.scss';
import { useState } from 'react';
import classNames from 'classnames';
import Badge from '@/components/Badge';
import PriceTag from '@/components/PriceTag';
import VariantSelector from '@/components/VariantSelector';
import QuantityStepper from '@/components/QuantityStepper';
import { useBundle } from '@/contexts/BundleContext';
import { getProductQuantity, getVariantQuantity } from '@/utils/selection';
import type { IProductCardProps } from './types';

/**
 * One builder card, rendered entirely from product data — every element (badge,
 * variants, recurring suffix, required floor) is optional and driven by the JSON,
 * so there's no per-product markup.
 *
 * Variant quantities are independent: the active chip is local UI state, and the
 * stepper reads/writes whichever variant is active. Add 2 of Red then switch to
 * Blue and the stepper reads 0 — the 2 Red are untouched and still on the review.
 */
const ProductCard: React.FC<IProductCardProps> = ({ product }) => {
  const { selections, increment, decrement } = useBundle();

  const hasVariants = Boolean(product.variants?.length);
  const [activeVariantId, setActiveVariantId] = useState<string | undefined>(
    product.variants?.[0]?.id,
  );
  const variantId = hasVariants ? activeVariantId : undefined;
  const activeVariant = product.variants?.find((variant) => variant.id === variantId);

  const quantity = getVariantQuantity(selections, product.id, variantId);
  const isSelected = getProductQuantity(selections, product) > 0;

  const min = product.required ? 1 : 0;
  const max = product.maxQuantity ?? Number.MAX_SAFE_INTEGER;
  const suffix = product.recurring ? '/mo' : '';
  const stepperLabel = activeVariant ? `${product.title} — ${activeVariant.label}` : product.title;

  return (
    <article className={classNames('product-card', { 'product-card-selected': isSelected })}>
      <div className="product-card-media">
        {product.badge && <Badge className="product-card-badge">{product.badge}</Badge>}
        <img className="product-card-image" src={product.image} alt={product.title} loading="lazy" />
      </div>

      <div className="product-card-body">
        <div className="product-card-head">
          <h3 className="product-card-title">
            {product.title}
            {product.required && <span className="product-card-required">Required</span>}
          </h3>
          <p className="product-card-description">
            {product.description}{' '}
            {product.learnMoreUrl && (
              <a className="product-card-learn" href={product.learnMoreUrl}>
                Learn More
              </a>
            )}
          </p>
        </div>

        {hasVariants && product.variants && (
          <VariantSelector
            variants={product.variants}
            selectedVariantId={variantId ?? ''}
            onSelect={setActiveVariantId}
            productTitle={product.title}
          />
        )}

        <div className="product-card-footer">
          <QuantityStepper
            value={quantity}
            onDecrement={() => decrement(product, variantId)}
            onIncrement={() => increment(product, variantId)}
            canDecrement={quantity > min}
            canIncrement={quantity < max}
            label={stepperLabel}
          />
          <PriceTag price={product.price} compareAt={product.compareAt} suffix={suffix} />
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
