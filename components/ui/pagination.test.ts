import { describe, expect, it } from 'vitest';

import { pageList } from '@/components/ui/pagination';

describe('pageList', () => {
  it('returns a single page when pageCount is 1', () => {
    expect(pageList(1, 1)).toEqual([1]);
  });

  it('returns every page without gaps when pageCount is 7 or fewer', () => {
    expect(pageList(2, 4)).toEqual([1, 2, 3, 4]);
    expect(pageList(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(pageList(4, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(pageList(7, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('shows a trailing gap when on the first page of a long list', () => {
    expect(pageList(1, 20)).toEqual([1, 2, 'gap', 20]);
    expect(pageList(2, 20)).toEqual([1, 2, 3, 'gap', 20]);
    expect(pageList(3, 20)).toEqual([1, 2, 3, 4, 'gap', 20]);
  });

  it('shows leading and trailing gaps around a middle page of a long list', () => {
    expect(pageList(10, 20)).toEqual([1, 'gap', 9, 10, 11, 'gap', 20]);
  });

  it('shows a leading gap when on the last page of a long list', () => {
    expect(pageList(20, 20)).toEqual([1, 'gap', 19, 20]);
    expect(pageList(19, 20)).toEqual([1, 'gap', 18, 19, 20]);
    expect(pageList(18, 20)).toEqual([1, 'gap', 17, 18, 19, 20]);
  });
});
