import type { UseQueryResult } from '@tanstack/react-query';

/** Keep the error action mounted while a failed initial query retries. */
export function showQueryError(
  query: Pick<UseQueryResult, 'isError' | 'isPending' | 'errorUpdatedAt'>
): boolean {
  // Without cached data, refetch resets status to pending but retains the
  // last error timestamp. A new query key starts with no error timestamp.
  return query.isError || (query.isPending && query.errorUpdatedAt > 0);
}
