import { builderCardFields } from '@/components/cards/builder-card-fields';
import type { BuilderCardView } from '@/components/cards/types';

import type { BuilderListItemDto } from './use-builders';

/**
 * Map a `/users/directory` row to the card view model. This is intentionally
 * separate from `to-builder-card.ts` (which maps `/users/top-builders` rows)
 * because the DTOs differ: the directory row has nullable name/username, no
 * followers/projects counts, and extra fields like bio, status, and joinedAt.
 */
export function toDirectoryBuilderCard(
  builder: BuilderListItemDto
): BuilderCardView {
  return {
    ...builderCardFields(builder),
    status: builder.status ?? undefined,
    bio: builder.bio?.trim() || undefined,
  };
}
