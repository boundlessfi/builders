// @vitest-environment jsdom

import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { BuildersView } from '@/components/discover/builders-view';
import { FeaturedProjects } from '@/components/landing/featured-projects';
import { TopBuilders } from '@/components/landing/top-builders';
import { LoadError } from '@/components/ui/load-error';

const { push, replace, searchParams } = vi.hoisted(() => ({
  push: vi.fn(),
  replace: vi.fn(),
  searchParams: new URLSearchParams('q=Ada&skills=Rust&country=IN&status=AVAILABLE&sort=name_asc&page=2'),
}));

vi.mock('next/navigation', () => ({
  useRouter: () => ({ push, replace }),
  useSearchParams: () => searchParams,
}));

// Layout animation is unrelated to query recovery and requires browser APIs.
vi.mock('@/components/marketing/reveal', () => ({
  Reveal: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

const pagination = { page: 2, limit: 12, total: 24, totalPages: 2, hasNext: false, hasPrev: true };
const builder = {
  id: 'ada', name: 'Ada Builder', username: 'ada', image: null,
  bio: null, country: 'IN', location: null, status: 'AVAILABLE',
  skills: ['Rust'], joinedAt: '2026-01-01T00:00:00Z', followers: 3, projects: 2,
};
const facets = {
  skills: [{ value: 'Rust', count: 24 }],
  countries: [{ value: 'IN', count: 24 }], statuses: ['AVAILABLE'],
};
const project = {
  id: 'stellar-project', slug: 'stellar-project', title: 'Stellar Project',
  publicStatus: 'LIVE', creator: { name: 'Ada Builder', image: null },
  _count: { comments: 0 }, isFeatured: true,
};

function response(data: unknown) {
  return new Response(JSON.stringify({ success: true, data }), {
    headers: { 'Content-Type': 'application/json' },
  });
}

let client: QueryClient;
afterEach(() => {
  cleanup();
  client?.clear();
  vi.unstubAllGlobals();
  vi.clearAllMocks();
});

it('announces the message and prevents retry clicks while busy', () => {
  const onRetry = vi.fn();
  const { rerender } = render(
    <LoadError message='Could not load.' onRetry={onRetry} isRetrying={false} />
  );
  expect(screen.getByRole('alert').textContent).toBe('Could not load.');
  const button = screen.getByRole('button', { name: 'Try again' });
  expect(button.getAttribute('type')).toBe('button');
  fireEvent.click(button);
  expect(onRetry).toHaveBeenCalledTimes(1);
  rerender(<LoadError message='Could not load.' onRetry={onRetry} isRetrying />);
  expect((button as HTMLButtonElement).disabled).toBe(true);
  fireEvent.click(button);
  expect(onRetry).toHaveBeenCalledTimes(1);
});

describe.each([
  { name: 'builders directory', Component: BuildersView, path: '/users/directory', message: 'Builders could not be loaded right now.', data: { data: [builder], pagination }, recovered: 'Ada Builder' },
  { name: 'filter rail', Component: BuildersView, path: '/users/filters', message: 'Filters could not be loaded right now.', data: facets, recovered: 'Rust (24)' },
  { name: 'top builders', Component: TopBuilders, path: '/users/top-builders', message: 'Top builders could not be loaded right now.', data: [builder], recovered: 'Ada Builder' },
  { name: 'featured projects', Component: FeaturedProjects, path: '/projects/featured', message: 'Featured projects could not be loaded right now.', data: { data: [project], pagination }, recovered: 'Stellar Project' },
])('$name', ({ Component, path, message, data, recovered }) => {
  it('keeps the retry action mounted, allows another attempt after failure, and recovers without navigation', async () => {
    let finishRetry: (value: Response) => void = () => {};
    const requests: string[] = [];
    const fetchMock = vi.fn((input: string | URL | Request) => {
      const url = String(input);
      if (!url.includes(path)) {
        return Promise.resolve(response(url.includes('/users/filters') ? facets : { data: [builder], pagination }));
      }
      requests.push(url);
      if (requests.length === 1) return Promise.resolve(new Response(null, { status: 503 }));
      return new Promise<Response>(resolve => { finishRetry = resolve; });
    });
    vi.stubGlobal('fetch', fetchMock);
    client = new QueryClient({ defaultOptions: { queries: { retry: false, gcTime: Infinity } } });
    render(<QueryClientProvider client={client}><Component /></QueryClientProvider>);

    expect((await screen.findByRole('alert')).textContent).toBe(message);
    const button = screen.getByRole('button', { name: 'Try again' }) as HTMLButtonElement;
    button.focus();
    fireEvent.click(button);
    await waitFor(() => expect(button.disabled).toBe(true));
    expect(screen.getByRole('button', { name: 'Try again' })).toBe(button);
    expect(screen.getByRole('alert').textContent).toBe(message);
    expect(document.activeElement).toBe(button);
    fireEvent.click(button);
    expect(requests).toHaveLength(2);

    await act(async () => finishRetry(new Response(null, { status: 503 })));
    await waitFor(() => expect(button.disabled).toBe(false));
    fireEvent.click(button);
    await waitFor(() => expect(button.disabled).toBe(true));
    await act(async () => finishRetry(response(data)));
    expect(await screen.findByText(recovered)).toBeDefined();
    await waitFor(() => expect(screen.queryByRole('alert')).toBeNull());
    expect(requests).toHaveLength(3);
    expect(new Set(requests).size).toBe(1);
    expect(push).not.toHaveBeenCalled();
    expect(replace).not.toHaveBeenCalled();
    if (path === '/users/directory') {
      const params = new URL(requests[0]).searchParams;
      expect(Object.fromEntries(params)).toMatchObject({ search: 'Ada', skills: 'Rust', country: 'IN', status: 'AVAILABLE', sort: 'name_asc', page: '2' });
    }
  });
});
