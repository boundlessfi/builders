import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

vi.mock('next/font/google', () => ({
  Plus_Jakarta_Sans: () => ({ variable: '--font-jakarta' }),
  Bebas_Neue: () => ({ variable: '--font-bebas' }),
}));

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
  useRouter: () => ({ push: vi.fn(), replace: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock('next/image', () => ({
  default: (props: Record<string, unknown>) => {
    const { src, alt, width, height, className } = props;
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={String(src)}
        alt={String(alt ?? '')}
        width={Number(width)}
        height={Number(height)}
        className={className ? String(className) : undefined}
      />
    );
  },
}));

vi.mock('@/providers', () => ({
  Providers: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

vi.mock('@/components/landing', () => ({
  FeaturedProjects: () => <section data-testid='featured-projects' />,
  featuredProjectsQueryKey: ['featured-projects'],
  fetchFeaturedProjects: vi.fn(async () => ({ data: [] })),
  fetchTopBuilders: vi.fn(async () => []),
  fetchTotal: vi.fn(async () => 0),
  LANDING_REVALIDATE_SECONDS: 180,
  STATS: [],
  StatsStrip: () => <section data-testid='stats-strip' />,
  TopBuilders: () => <section data-testid='top-builders' />,
  topBuildersQueryKey: ['top-builders'],
  WantToBuild: () => <section data-testid='want-to-build' />,
}));

vi.mock('@/components/discover/builders-view', () => ({
  BuildersView: () => <section data-testid='builders-view' />,
  BuildersViewFallback: () => <section data-testid='builders-fallback' />,
}));

vi.mock('@/components/discover/use-builders', () => ({
  BUILDERS_REVALIDATE_SECONDS: 60,
  buildersKeys: {
    list: () => ['builders', 'list'],
    filters: ['builders', 'filters'],
  },
  fetchBuilderFilters: vi.fn(async () => ({
    skills: [],
    countries: [],
    statuses: [],
  })),
  fetchBuilders: vi.fn(async () => ({
    data: [],
    pagination: { page: 1, limit: 12, total: 0, totalPages: 0, hasNext: false, hasPrev: false },
  })),
  parseBuildersQueryParams: vi.fn(() => ({ page: 1, limit: 12 })),
}));

import AboutPage from '@/app/about/page';
import BuildersPage from '@/app/builders/page';
import BuildersLoading from '@/app/builders/loading';
import ErrorPage from '@/app/error';
import RootLayout from '@/app/layout';
import NotFound from '@/app/not-found';
import Home from '@/app/page';

function assertSingleMainLandmark(html: string, options: { expectHeaderAndFooter: boolean }) {
  const mainMatches = html.match(/<main\b[^>]*>/g) ?? [];
  expect(mainMatches).toHaveLength(1);

  const mainTag = mainMatches[0];
  expect(mainTag).toContain('id="main-content"');
  expect(mainTag).toContain('tabindex="-1"');
  expect(mainTag).toContain('scroll-mt-20');

  if (options.expectHeaderAndFooter) {
    const headerClose = html.indexOf('</header>');
    const mainOpen = html.indexOf('<main');
    const mainClose = html.indexOf('</main>');
    const footerOpen = html.indexOf('<footer');

    expect(headerClose).toBeGreaterThan(-1);
    expect(mainOpen).toBeGreaterThan(headerClose);
    expect(mainClose).toBeGreaterThan(mainOpen);
    expect(footerOpen).toBeGreaterThan(mainClose);
  }
}

describe('Skip link and main landmarks', () => {
  it('places a visually-hidden-until-focused Skip to content link first in RootLayout', () => {
    const html = renderToStaticMarkup(
      <RootLayout>
        <header>
          <a href='/builders'>Builders</a>
        </header>
        <main id='main-content' tabIndex={-1}>
          Content
        </main>
      </RootLayout>
    );

    const firstLinkMatch = html.match(/<a\b[^>]*>[^<]*<\/a>/);
    expect(firstLinkMatch?.[0]).toContain('href="#main-content"');
    expect(firstLinkMatch?.[0]).toContain('Skip to content');
    expect(firstLinkMatch?.[0]).toContain('sr-only');
    expect(firstLinkMatch?.[0]).toContain('focus:not-sr-only');
    expect(html.indexOf('Skip to content')).toBeLessThan(html.indexOf('<header>'));
  });

  it('renders exactly one main#main-content outside header and footer on /, /about, /builders, not-found, and error', async () => {
    const withQueryClient = (element: ReactNode) =>
      renderToStaticMarkup(
        <QueryClientProvider client={new QueryClient()}>
          {element}
        </QueryClientProvider>
      );

    const homeHtml = withQueryClient(await Home());
    assertSingleMainLandmark(homeHtml, { expectHeaderAndFooter: true });

    const aboutHtml = renderToStaticMarkup(<AboutPage />);
    assertSingleMainLandmark(aboutHtml, { expectHeaderAndFooter: true });

    const buildersHtml = withQueryClient(
      await BuildersPage({ searchParams: Promise.resolve({}) })
    );
    assertSingleMainLandmark(buildersHtml, { expectHeaderAndFooter: true });

    const loadingHtml = renderToStaticMarkup(<BuildersLoading />);
    assertSingleMainLandmark(loadingHtml, { expectHeaderAndFooter: true });

    const notFoundHtml = renderToStaticMarkup(<NotFound />);
    assertSingleMainLandmark(notFoundHtml, { expectHeaderAndFooter: true });

    const errorHtml = renderToStaticMarkup(
      <ErrorPage error={new Error('boom')} unstable_retry={() => {}} />
    );
    assertSingleMainLandmark(errorHtml, { expectHeaderAndFooter: true });
  });
});
