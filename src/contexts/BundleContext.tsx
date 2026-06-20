import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';
import { CATALOG } from '@/data/catalog';
import { selectionKey } from '@/utils/selection';
import type {
  IInitialSelection,
  IProduct,
  SelectionMap,
} from '@/types/bundle';

// ── State & actions ───────────────────────────────────────────
interface IBundleState {
  selections: SelectionMap;
  /** Which accordion step is expanded. Empty string ⇒ all collapsed. */
  openStepId: string;
}

type BundleAction =
  | { type: 'set'; productId: string; variantId?: string; quantity: number; min: number; max: number }
  | { type: 'adjust'; productId: string; variantId?: string; delta: number; min: number; max: number }
  | { type: 'openStep'; stepId: string };

const STORAGE_KEY = 'wyze-bundle-builder:v1';

const clamp = (value: number, min: number, max: number): number =>
  Math.max(min, Math.min(max, value));

const writeQuantity = (
  selections: SelectionMap,
  productId: string,
  variantId: string | undefined,
  quantity: number,
): SelectionMap => {
  const key = selectionKey(productId, variantId);
  const next = { ...selections };
  // Drop empty buckets so the persisted map stays clean.
  if (quantity <= 0) delete next[key];
  else next[key] = quantity;
  return next;
};

const reducer = (state: IBundleState, action: BundleAction): IBundleState => {
  switch (action.type) {
    case 'set': {
      const quantity = clamp(action.quantity, action.min, action.max);
      return {
        ...state,
        selections: writeQuantity(state.selections, action.productId, action.variantId, quantity),
      };
    }
    case 'adjust': {
      const current = state.selections[selectionKey(action.productId, action.variantId)] ?? 0;
      const quantity = clamp(current + action.delta, action.min, action.max);
      return {
        ...state,
        selections: writeQuantity(state.selections, action.productId, action.variantId, quantity),
      };
    }
    case 'openStep':
      return {
        ...state,
        openStepId: state.openStepId === action.stepId ? '' : action.stepId,
      };
    default:
      return state;
  }
};

// ── Initial state — seed, or restore a saved system ───────────
const seedSelections = (initial: IInitialSelection[]): SelectionMap => {
  const map: SelectionMap = {};
  for (const item of initial) {
    map[selectionKey(item.productId, item.variantId)] = item.quantity;
  }
  return map;
};

const loadInitialState = (): IBundleState => {
  const fallback: IBundleState = {
    selections: seedSelections(CATALOG.initialSelections),
    openStepId: CATALOG.steps[0]?.id ?? '',
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<IBundleState>;
    return {
      selections: parsed.selections ?? fallback.selections,
      openStepId: parsed.openStepId ?? fallback.openStepId,
    };
  } catch (error) {
    console.warn('Could not restore saved bundle:', (error as Error).message);
    return fallback;
  }
};

// ── Context surface ───────────────────────────────────────────
interface IBundleContextValue {
  selections: SelectionMap;
  openStepId: string;
  setQuantity: (product: IProduct, variantId: string | undefined, quantity: number) => void;
  increment: (product: IProduct, variantId?: string) => void;
  decrement: (product: IProduct, variantId?: string) => void;
  openStep: (stepId: string) => void;
  /** Persist the current system to localStorage (the "Save for later" action). */
  saveForLater: () => void;
  /** True right after a save, until the next edit — drives the inline confirmation. */
  isSaved: boolean;
}

const BundleContext = createContext<IBundleContextValue | null>(null);

const quantityBounds = (product: IProduct): { min: number; max: number } => ({
  min: product.required ? 1 : 0,
  max: product.maxQuantity ?? Number.MAX_SAFE_INTEGER,
});

export const BundleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, undefined, loadInitialState);
  const [isSaved, setIsSaved] = useState(false);

  // Any edit invalidates a prior "Saved" confirmation.
  useEffect(() => {
    setIsSaved(false);
  }, [state.selections]);

  const setQuantity = useCallback<IBundleContextValue['setQuantity']>(
    (product, variantId, quantity) => {
      const { min, max } = quantityBounds(product);
      dispatch({ type: 'set', productId: product.id, variantId, quantity, min, max });
    },
    [],
  );

  const increment = useCallback<IBundleContextValue['increment']>((product, variantId) => {
    const { min, max } = quantityBounds(product);
    dispatch({ type: 'adjust', productId: product.id, variantId, delta: 1, min, max });
  }, []);

  const decrement = useCallback<IBundleContextValue['decrement']>((product, variantId) => {
    const { min, max } = quantityBounds(product);
    dispatch({ type: 'adjust', productId: product.id, variantId, delta: -1, min, max });
  }, []);

  const openStep = useCallback((stepId: string) => {
    dispatch({ type: 'openStep', stepId });
  }, []);

  const saveForLater = useCallback(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      setIsSaved(true);
    } catch (error) {
      console.warn('Could not save bundle:', (error as Error).message);
    }
  }, [state]);

  const value = useMemo<IBundleContextValue>(
    () => ({
      selections: state.selections,
      openStepId: state.openStepId,
      setQuantity,
      increment,
      decrement,
      openStep,
      saveForLater,
      isSaved,
    }),
    [state.selections, state.openStepId, setQuantity, increment, decrement, openStep, saveForLater, isSaved],
  );

  return <BundleContext.Provider value={value}>{children}</BundleContext.Provider>;
};

export const useBundle = (): IBundleContextValue => {
  const ctx = useContext(BundleContext);
  if (!ctx) throw new Error('useBundle must be used inside a BundleProvider');
  return ctx;
};
