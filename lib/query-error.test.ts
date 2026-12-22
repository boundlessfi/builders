import { QueryClient, QueryObserver } from '@tanstack/react-query';
import { expect, it } from 'vitest';

import { showQueryError } from './query-error';

it('tracks real query failures through retries without leaking into a new query key', async () => {
  const client = new QueryClient({
    defaultOptions: { queries: { retry: false, gcTime: Infinity } },
  });
  let fail = true;
  let finish: () => void = () => {};
  const queryFn = async () => {
    await new Promise<void>(resolve => { finish = resolve; });
    if (fail) throw new Error('Unavailable');
    return ['Builder'];
  };
  const observer = new QueryObserver(client, { queryKey: ['builders', 1], queryFn });
  const unsubscribe = observer.subscribe(() => {});
  try {
    expect(showQueryError(observer.getCurrentResult())).toBe(false);
    const firstRequest = observer.refetch();
    finish();
    await firstRequest;
    expect(showQueryError(observer.getCurrentResult())).toBe(true);

    fail = false;
    const retry = observer.refetch();
    expect(observer.getCurrentResult().isPending).toBe(true);
    expect(showQueryError(observer.getCurrentResult())).toBe(true);
    finish();
    await retry;
    expect(showQueryError(observer.getCurrentResult())).toBe(false);

    fail = true;
    const backgroundRefresh = observer.refetch();
    expect(showQueryError(observer.getCurrentResult())).toBe(false);
    finish();
    await backgroundRefresh;
    expect(observer.getCurrentResult().data).toEqual(['Builder']);
    expect(showQueryError(observer.getCurrentResult())).toBe(true);

    const cachedRetry = observer.refetch();
    expect(showQueryError(observer.getCurrentResult())).toBe(true);
    fail = false;
    finish();
    await cachedRetry;
    expect(showQueryError(observer.getCurrentResult())).toBe(false);

    observer.setOptions({ queryKey: ['builders', 2], queryFn });
    expect(observer.getCurrentResult().isPending).toBe(true);
    expect(showQueryError(observer.getCurrentResult())).toBe(false);
    const nextPage = observer.refetch();
    finish();
    await nextPage;
  } finally {
    unsubscribe();
    client.clear();
  }
});
