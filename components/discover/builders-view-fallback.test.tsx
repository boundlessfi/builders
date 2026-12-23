import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { BuildersViewFallback } from './builders-view';
import { BUILDERS_PAGE_SIZE } from './use-builders';

describe('BuildersViewFallback', () => {
  it('reserves the directory layout and provides a non-interactive loading state', () => {
    const html = renderToStaticMarkup(<BuildersViewFallback />);

    expect(html).toContain('Discover the people building what is next');
    expect(html).toContain('role="status"');
    expect(html).toContain('Loading builders');
    expect(html).toContain('Builders appear here once their profile is complete');
    expect(html).toMatch(/<button[^>]*disabled[^>]*>How to get listed<\/button>/);
    expect(html).toContain('hidden w-[260px] shrink-0 lg:block');
    expect(html).toContain('lg:hidden');
    expect(html).toContain('grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4');
    expect(html.match(/rounded-2xl border border-border bg-ink p-4/g)).toHaveLength(BUILDERS_PAGE_SIZE);
    expect(html).not.toContain('<input');
  });
});
