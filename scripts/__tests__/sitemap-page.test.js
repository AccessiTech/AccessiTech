import { describe, expect, it } from 'vitest';
import { sitemapPaths } from '../sitemap-page-plugin.js';

describe('sitemap page data', () => {
  it('uses only page locations, deduplicating repeated URLs', () => {
    const xml = `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
      xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
      <url><loc>https://www.accessi.tech/</loc><image:image><image:loc>https://www.accessi.tech/a.png</image:loc></image:image></url>
      <url><loc>https://www.accessi.tech/blog/example</loc></url>
      <url><loc>https://www.accessi.tech/blog/example</loc></url>
    </urlset>`;
    expect(sitemapPaths(xml)).toEqual(['/', '/blog/example']);
  });

  it('rejects invalid XML, missing locations, and external locations', () => {
    expect(() => sitemapPaths('<urlset>')).toThrow('Invalid sitemap XML');
    expect(() => sitemapPaths('<urlset><url><lastmod>2026</lastmod></url></urlset>')).toThrow(
      'missing its location'
    );
    expect(() =>
      sitemapPaths('<urlset><url><loc>https://example.com/</loc></url></urlset>')
    ).toThrow('unexpected URL');
  });
});
