import { describe, expect, it } from 'vitest';

import { validateHtmlSeo } from '@/scripts/seo-check.mjs';

const VALID_HTML = `<!DOCTYPE html>
<html>
  <head>
    <meta name="description" content="Discover builders shipping on Stellar through Boundless." />
    <link rel="canonical" href="https://builders.boundlessfi.xyz/builders" />
    <meta property="og:image" content="https://builders.boundlessfi.xyz/opengraph-image.png" />
    <meta name="twitter:card" content="summary_large_image" />
  </head>
</html>`;

describe('validateHtmlSeo', () => {
  it('passes when all required SEO tags have non-empty attributes', () => {
    expect(validateHtmlSeo(VALID_HTML)).toEqual([]);
  });

  it('supports reversed attribute order, single quotes, and apostrophes inside values', () => {
    const html = `
      <meta content="Boundless's builder directory" name="description" />
      <link href='https://builders.boundlessfi.xyz/' rel='canonical' />
      <meta content='https://builders.boundlessfi.xyz/og.png' property='og:image' />
      <meta content="summary_large_image" name="twitter:card" />
    `;

    expect(validateHtmlSeo(html)).toEqual([]);
  });

  it('fails when content or href attributes are empty strings', () => {
    const html = `
      <meta name="description" content="" />
      <link rel="canonical" href="" />
      <meta property="og:image" content='' />
      <meta name="twitter:card" content="" />
    `;

    expect(validateHtmlSeo(html)).toEqual([
      'empty or missing content on og:image',
      'empty or missing content on twitter:card',
      'empty or missing href on canonical',
      'empty or missing content on description',
    ]);
  });

  it('fails when content or href attributes contain only whitespace', () => {
    const html = `
      <meta name="description" content="   " />
      <link rel="canonical" href="\t\n " />
      <meta property="og:image" content=" " />
      <meta name="twitter:card" content="  " />
    `;

    expect(validateHtmlSeo(html)).toEqual([
      'empty or missing content on og:image',
      'empty or missing content on twitter:card',
      'empty or missing href on canonical',
      'empty or missing content on description',
    ]);
  });

  it('fails when content or href attributes are omitted or only present on data-* attributes', () => {
    const html = `
      <meta name="description" data-content="ignored" />
      <link rel="canonical" data-href="https://builders.boundlessfi.xyz/" />
      <meta property="og:image" />
      <meta name="twitter:card" />
    `;

    expect(validateHtmlSeo(html)).toEqual([
      'empty or missing content on og:image',
      'empty or missing content on twitter:card',
      'empty or missing href on canonical',
      'empty or missing content on description',
    ]);
  });

  it('fails when required SEO tags are missing entirely', () => {
    expect(validateHtmlSeo('<html><head></head></html>')).toEqual([
      'missing og:image',
      'missing twitter:card',
      'missing canonical',
      'missing description',
    ]);
  });
});
