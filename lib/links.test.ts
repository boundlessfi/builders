import { describe, expect, it } from 'vitest';

import { externalLinkProps } from '@/lib/links';

describe('externalLinkProps', () => {
  it('opens absolute http and https links in a new tab with noopener noreferrer', () => {
    expect(externalLinkProps('https://boundlessfi.xyz/blog')).toEqual({
      target: '_blank',
      rel: 'noopener noreferrer',
    });
    expect(externalLinkProps('http://localhost:3000/docs')).toEqual({
      target: '_blank',
      rel: 'noopener noreferrer',
    });
  });

  it('returns an empty object for local routes, fragments, and non-http schemes', () => {
    expect(externalLinkProps('/')).toEqual({});
    expect(externalLinkProps('/builders')).toEqual({});
    expect(externalLinkProps('#faq')).toEqual({});
    expect(externalLinkProps('?page=2')).toEqual({});
    expect(externalLinkProps('mailto:hello@boundlessfi.xyz')).toEqual({});
  });
});
