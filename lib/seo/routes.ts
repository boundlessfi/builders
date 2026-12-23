export type RouteEntry = {
  slug: string;
  label: string;
  /** ISO date (YYYY-MM-DD) of the last real content change. Omit for live lists. */
  lastModified?: string;
  changeFrequency:
    | 'always'
    | 'hourly'
    | 'daily'
    | 'weekly'
    | 'monthly'
    | 'yearly'
    | 'never';
  priority: number;
};

export const routes: RouteEntry[] = [
  {
    slug: '/',
    label: 'Home',
    lastModified: '2026-11-24',
    changeFrequency: 'weekly',
    priority: 1,
  },
  {
    slug: '/about',
    label: 'About',
    lastModified: '2026-10-22',
    changeFrequency: 'monthly',
    priority: 0.5,
  },
  {
    slug: '/builders',
    label: 'Builders',
    changeFrequency: 'daily',
    priority: 0.9,
  },
];
