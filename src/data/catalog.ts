import type { ICatalog } from '@/types/bundle';
import catalogJson from './catalog.json';

/**
 * Single source of truth for the builder. Today it's a local JSON file; the shape
 * is exactly what a `GET /catalog` endpoint would return, so swapping to a fetch
 * is a one-line change here — every component reads the typed `CATALOG`, never the
 * raw JSON. The `as ICatalog` cast is the one place we vouch for the JSON's shape.
 */
export const CATALOG = catalogJson as ICatalog;
