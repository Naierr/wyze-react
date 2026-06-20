import type { IVariant } from '@/types/bundle';

export interface IVariantSelectorProps {
  variants: IVariant[];
  /** Currently active variant — the one the card's stepper is bound to. */
  selectedVariantId: string;
  onSelect: (variantId: string) => void;
  /** Product title, for the group's accessible label. */
  productTitle: string;
}
