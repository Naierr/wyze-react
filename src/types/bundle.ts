/**
 * Domain types for the bundle builder. The whole app renders from a single JSON
 * catalog (`src/data/catalog.json`) shaped exactly like this — swap the import for
 * an API fetch and nothing downstream changes.
 */

/** Review-panel grouping. A product's `category` decides which subheading it lands
 *  under on the right, independent of which builder step it's configured in. */
export enum ProductCategory {
  CAMERAS = 'Cameras',
  SENSORS = 'Sensors',
  ACCESSORIES = 'Accessories',
  PLAN = 'Plan',
}

/** Step-header icon keys — resolved to a component in the StepHeader registry. */
export type StepIcon = 'camera' | 'plan' | 'sensors' | 'protection';

/** A selectable colour/finish. Each variant tracks its own quantity, so "Red ×2"
 *  and "Blue ×0" of the same product are independent. */
export interface IVariant {
  id: string;
  label: string;
  /** CSS colour for the swatch chip (the Figma shows per-colour thumbnails; we
   *  only have one render per product, so a colour swatch stands in for it). */
  swatch: string;
}

export interface IProduct {
  id: string;
  /** Which accordion step this card lives in. */
  stepId: string;
  category: ProductCategory;
  title: string;
  description: string;
  /** "Learn More" target rendered after the description. */
  learnMoreUrl?: string;
  image: string;
  /** Discount lozenge, e.g. "Save 22%". Absent ⇒ no badge. */
  badge?: string;
  /** Struck-through compare-at price. Absent ⇒ no discount shown. */
  compareAt?: number;
  /** Active unit price. */
  price: number;
  /** Monthly subscription (the plan) — shown with a `/mo` suffix and kept out of
   *  the one-time hardware total. */
  recurring?: boolean;
  /** Colour options. Absent/empty ⇒ no selector, a single quantity for the card. */
  variants?: IVariant[];
  /** Required line (the hub) — can't be removed; its stepper minus is locked. */
  required?: boolean;
  /** Hard cap on quantity (e.g. a plan is 0 or 1). */
  maxQuantity?: number;
}

export interface IStep {
  id: string;
  /** "STEP {order} OF {total}" is derived from array position. */
  title: string;
  icon: StepIcon;
  /** Label for the advance button; absent on the final step. */
  nextLabel?: string;
}

export interface IInitialSelection {
  productId: string;
  variantId?: string;
  quantity: number;
}

export interface IShipping {
  label: string;
  compareAt: number;
  price: number;
}

export interface IGuarantee {
  image: string;
  title: string;
  description: string;
}

export interface ICatalog {
  steps: IStep[];
  products: IProduct[];
  shipping: IShipping;
  guarantee: IGuarantee;
  /** Term used to derive the "as low as $X/mo" financing line. */
  financingMonths: number;
  initialSelections: IInitialSelection[];
}

/** Map of selectionKey → quantity (see `utils/selection.ts`). The one piece of
 *  state that drives the entire UI; this is also what gets persisted. */
export type SelectionMap = Record<string, number>;

/** A resolved review-panel row: a product+variant combination with quantity > 0. */
export interface IReviewLine {
  key: string;
  product: IProduct;
  variant?: IVariant;
  quantity: number;
  lineCompareAt: number;
  lineActive: number;
}
