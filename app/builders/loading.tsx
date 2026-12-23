import { BuildersViewFallback } from '@/components/discover/builders-view';
import { SiteFooter } from '@/components/layout/site-footer';
import { SiteHeader } from '@/components/layout/site-header';

export default function BuildersLoading() {
  return (
    <>
      <SiteHeader />
      <main id='main-content' tabIndex={-1} className='scroll-mt-20 focus:outline-none'>
        <BuildersViewFallback />
      </main>
      <SiteFooter />
    </>
  );
}
