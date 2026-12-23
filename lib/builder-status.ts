import type { BuilderCardStatus } from '@/components/cards/types';
import { formatLabel } from '@/components/discover/filter-rail';

/**
 * Human-readable labels for every builder availability status. This is the
 * single source of truth; builder cards, the filter rail, and the active
 * filter chips all read from here so the text is always identical.
 */
export const STATUS_LABEL: Record<BuilderCardStatus, string> = {
  AVAILABLE: 'Available',
  OPEN_TO_WORK: 'Open to work',
  BUSY: 'Busy',
  UNAVAILABLE: 'Unavailable',
};

/**
 * Returns the display label for a builder status value. Falls back to
 * `formatLabel` when the value is not in the map (e.g. a new API value).
 */
export function builderStatusLabel(status: string): string {
  return STATUS_LABEL[status as BuilderCardStatus] ?? formatLabel(status);
}
