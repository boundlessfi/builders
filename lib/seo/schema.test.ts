import { describe, expect, it } from 'vitest';

import { organizationSchema } from '@/lib/seo/schema';

describe('organizationSchema', () => {
  it('includes Telegram and all configured social URLs in sameAs', () => {
    const schema = organizationSchema();

    expect(schema['@type']).toBe('Organization');
    expect(schema.sameAs).toEqual([
      'https://x.com/boundless_fi',
      'https://www.linkedin.com/company/boundlesshq',
      'https://github.com/boundlessfi',
      'https://discord.gg/7zJKnpCTKE',
      'https://t.me/boundlessfi',
    ]);
  });
});
