import './styles.scss';
import classNames from 'classnames';
import type { CSSProperties } from 'react';
import type { IVariantSelectorProps } from './types';

/**
 * Row of colour chips. Selecting one makes it the active variant; the card's
 * stepper then reads/writes *that* variant's quantity. The selected chip gets a
 * subtle highlight, but per the brief the behaviour (active variant flows through
 * to the stepper and review panel) is the part that matters.
 */
const VariantSelector: React.FC<IVariantSelectorProps> = ({
  variants,
  selectedVariantId,
  onSelect,
  productTitle,
}) => (
  <div className="variant-selector" role="group" aria-label={`${productTitle} colour`}>
    {variants.map((variant) => {
      const isActive = variant.id === selectedVariantId;
      return (
        <button
          key={variant.id}
          type="button"
          className={classNames('variant-chip', { 'variant-chip-active': isActive })}
          aria-pressed={isActive}
          onClick={() => onSelect(variant.id)}
        >
          <span
            className="variant-chip-swatch"
            style={{ '--swatch': variant.swatch } as CSSProperties}
            aria-hidden="true"
          />
          <span className="variant-chip-label">{variant.label}</span>
        </button>
      );
    })}
  </div>
);

export default VariantSelector;
