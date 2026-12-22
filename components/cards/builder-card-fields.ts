import type { Schemas } from '@/lib/api/types';
import { profileUrl } from '@/lib/main-app';

import type { BuilderCardView } from './types';

const MAX_VISIBLE_SKILLS = 4;

type BuilderSummary = Schemas['TopBuilderDto'] | Schemas['BuilderListItemDto'];

/** Fields shared by the home page and directory cards. */
export function builderCardFields(builder: BuilderSummary): BuilderCardView {
  const skills = builder.skills ?? [];
  const visible = skills.slice(0, MAX_VISIBLE_SKILLS);

  return {
    id: builder.id,
    displayName: builder.name ?? builder.username ?? 'Builder',
    username: builder.username ?? '',
    avatarSrc: builder.image ?? undefined,
    location: builder.location ?? builder.country ?? undefined,
    skills: visible,
    hiddenSkillCount: skills.length - visible.length,
    detailUrl: builder.username ? profileUrl(builder.username) : undefined,
  };
}
