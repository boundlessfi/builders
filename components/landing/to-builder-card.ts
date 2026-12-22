import { builderCardFields } from '@/components/cards/builder-card-fields';
import type { BuilderCardView } from '@/components/cards/types';
import type { Schemas } from '@/lib/api/types';

/** One row of `GET /users/top-builders`. */
export type TopBuilder = Schemas['TopBuilderDto'];

export function toBuilderCard(builder: TopBuilder): BuilderCardView {
  return {
    ...builderCardFields(builder),
    followers: builder.followers,
    projects: builder.projects,
  };
}
