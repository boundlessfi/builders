import { afterEach, describe, expect, it, vi } from 'vitest';

import sitemap from '@/app/sitemap';

afterEach(() => {
  vi.useRealTimers();
});

describe('sitemap', () => {
  it('sets real lastModified dates for static pages and omits it for /builders', () => {
    const entries = sitemap();

    expect(entries).toHaveLength(3);

    const byUrl = Object.fromEntries(entries.map((entry) => [entry.url, entry]));

    expect(byUrl['https://builders.boundlessfi.xyz/']?.lastModified).toBe(
      '2026-11-24'
    );
    expect(byUrl['https://builders.boundlessfi.xyz/about']?.lastModified).toBe(
      '2026-10-22'
    );
    expect('lastModified' in byUrl['https://builders.boundlessfi.xyz/builders']!).toBe(
      false
    );
  });

  it('produces identical output across different build dates', () => {
    vi.useFakeTimers();

    vi.setSystemTime(new Date('2026-12-17T12:00:00Z'));
    const first = sitemap();

    vi.setSystemTime(new Date('2027-01-05T12:00:00Z'));
    const second = sitemap();

    expect(second).toEqual(first);
  });
});
