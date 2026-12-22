'use client';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export function LoadError({
  message,
  onRetry,
  isRetrying,
  className,
}: {
  message: string;
  onRetry: () => void;
  isRetrying: boolean;
  className?: string;
}) {
  return (
    <div className={cn('flex flex-col items-center gap-3 text-center', className)}>
      <p role='alert' className='text-body-sm text-muted-foreground'>
        {message}
      </p>
      <Button
        type='button'
        intent='secondary'
        appearance='outline'
        size='small'
        onClick={onRetry}
        disabled={isRetrying}
        loading={isRetrying}
        aria-busy={isRetrying}
      >
        Try again
      </Button>
    </div>
  );
}
