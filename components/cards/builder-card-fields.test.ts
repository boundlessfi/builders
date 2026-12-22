import { describe, expect, it } from 'vitest';

import { toDirectoryBuilderCard } from '@/components/discover/to-builder-directory-card';
import { toBuilderCard } from '@/components/landing/to-builder-card';

const builder = {
  id: '123',
  name: null,
  username: null,
  image: null,
  country: null,
  location: null,
  bio: null,
  status: null,
  joinedAt: '2026-01-01T00:00:00Z',
  followers: 0,
  projects: 0,
  skills: ['Rust', 'Go', 'React', 'SQL', 'CSS', 'Python', 'Java'],
};

describe.each([
  { page: 'home', map: toBuilderCard },
  { page: 'directory', map: toDirectoryBuilderCard },
])('$page builder card', ({ map }) => {
  it('keeps the first four skills and counts the remainder', () => {
    const card = map(builder);
    expect(card.skills).toEqual(['Rust', 'Go', 'React', 'SQL']);
    expect(card.hiddenSkillCount).toBe(3);
  });

  it.each([0, 2, 4])('hides no skills when given %i', (count) => {
    const skills = builder.skills.slice(0, count);
    expect(map({ ...builder, skills })).toMatchObject({
      skills,
      hiddenSkillCount: 0,
    });
  });

  it('falls back to the username, then Builder', () => {
    expect(map({ ...builder, username: 'ada' }).displayName).toBe('ada');
    expect(map(builder).displayName).toBe('Builder');
    expect(map(builder).detailUrl).toBeUndefined();
  });
});
