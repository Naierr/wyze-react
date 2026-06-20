import { describe, it, expect } from 'vitest';
import {
  selectionKey,
  getVariantQuantity,
  getProductQuantity,
  getStepSelectedCount,
  buildReviewLines,
  computeTotals,
} from './selection';
import { ProductCategory } from '@/types/bundle';
import type { IProduct, IShipping, SelectionMap } from '@/types/bundle';

const cam: IProduct = {
  id: 'cam',
  stepId: 'cameras',
  category: ProductCategory.CAMERAS,
  title: 'Cam',
  description: '',
  image: '',
  price: 10,
  compareAt: 15,
  variants: [
    { id: 'white', label: 'White', swatch: '#fff' },
    { id: 'black', label: 'Black', swatch: '#000' },
  ],
};

const doorbell: IProduct = {
  id: 'bell',
  stepId: 'cameras',
  category: ProductCategory.CAMERAS,
  title: 'Bell',
  description: '',
  image: '',
  price: 20, // no compareAt
};

const plan: IProduct = {
  id: 'plan',
  stepId: 'plan',
  category: ProductCategory.PLAN,
  title: 'Plan',
  description: '',
  image: '',
  price: 9.99,
  compareAt: 12.99,
  recurring: true,
};

const products = [cam, doorbell, plan];
const shipping: IShipping = { label: 'Ship', compareAt: 5, price: 0 };

// Cam: White ×1, Black ×2 (independent buckets); Bell ×1; Plan ×1.
const selections: SelectionMap = {
  [selectionKey('cam', 'white')]: 1,
  [selectionKey('cam', 'black')]: 2,
  [selectionKey('bell')]: 1,
  [selectionKey('plan')]: 1,
};

describe('selectionKey', () => {
  it('keys variants and variant-less products distinctly', () => {
    expect(selectionKey('cam', 'white')).toBe('cam::white');
    expect(selectionKey('bell')).toBe('bell');
  });
});

describe('quantities', () => {
  it('reads each variant bucket independently', () => {
    expect(getVariantQuantity(selections, 'cam', 'white')).toBe(1);
    expect(getVariantQuantity(selections, 'cam', 'black')).toBe(2);
    expect(getVariantQuantity(selections, 'cam', 'grey')).toBe(0);
  });

  it('sums variants for a product total', () => {
    expect(getProductQuantity(selections, cam)).toBe(3);
    expect(getProductQuantity(selections, doorbell)).toBe(1);
  });

  it('counts distinct selected products per step', () => {
    expect(getStepSelectedCount(selections, products, 'cameras')).toBe(2); // cam + bell
    expect(getStepSelectedCount(selections, products, 'plan')).toBe(1);
    expect(getStepSelectedCount({}, products, 'cameras')).toBe(0);
  });
});

describe('buildReviewLines', () => {
  it('emits one line per variant with quantity > 0, with line totals', () => {
    const lines = buildReviewLines(selections, products);
    expect(lines).toHaveLength(4); // cam white, cam black, bell, plan

    const black = lines.find((l) => l.key === 'cam::black')!;
    expect(black.quantity).toBe(2);
    expect(black.lineActive).toBe(20); // 10 × 2
    expect(black.lineCompareAt).toBe(30); // 15 × 2

    const bell = lines.find((l) => l.key === 'bell')!;
    expect(bell.lineCompareAt).toBe(20); // no compareAt ⇒ falls back to price
  });
});

describe('computeTotals', () => {
  it('excludes recurring lines, folds in shipping, derives savings', () => {
    const lines = buildReviewLines(selections, products);
    const totals = computeTotals(lines, shipping);

    // active: cam white 10 + cam black 20 + bell 20 + shipping 0  (plan excluded)
    expect(totals.activeTotal).toBe(50);
    // compare: 15 + 30 + 20 + shipping 5
    expect(totals.compareTotal).toBe(70);
    expect(totals.savings).toBe(20);
  });
});
