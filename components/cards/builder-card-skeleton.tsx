import { Skeleton } from '@/components/ui/skeleton';

/**
 * Loading placeholder that mirrors the BuilderCard layout. `showStats` must
 * match the card it stands in for: the directory omits follower and project
 * counts, so reserving room for them here makes the grid jump on load. The
 * directory includes status and bio, so reserve that space instead.
 */
export function BuilderCardSkeleton({
  showStats = true,
}: {
  showStats?: boolean;
} = {}) {
  return (
    <div className='flex flex-col gap-5 rounded-2xl border border-border bg-ink p-4'>
      <div className='flex items-center gap-3'>
        <Skeleton className='size-10 shrink-0 rounded-full' />
        <div className='flex min-w-0 flex-1 flex-col gap-1.5'>
          <Skeleton className={showStats ? 'h-4 w-32 max-w-full' : 'h-5 w-32 max-w-full'} />
          <Skeleton className={showStats ? 'h-3.5 w-20 max-w-full' : 'h-[18px] w-20 max-w-full'} />
        </div>
      </div>

      {!showStats && <Skeleton className='h-5 w-20 rounded-full' />}

      <Skeleton className={showStats ? 'h-4 w-48 max-w-full' : 'h-5 w-48 max-w-full'} />

      <Skeleton className='h-4 w-28 max-w-full' />

      <div className='flex flex-wrap gap-1.5'>
        <Skeleton className='h-5 w-16 rounded-full' />
        <Skeleton className='h-5 w-20 rounded-full' />
        {showStats && <Skeleton className='h-5 w-14 rounded-full' />}
      </div>

      {showStats && (
        <>
          <span aria-hidden className='h-px w-full bg-border' />

          <div className='flex items-center gap-4'>
            <Skeleton className='h-4 w-24' />
            <Skeleton className='h-4 w-20' />
          </div>
        </>
      )}
    </div>
  );
}
