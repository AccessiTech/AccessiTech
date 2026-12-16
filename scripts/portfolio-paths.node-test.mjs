import assert from 'node:assert/strict';
import test from 'node:test';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import config from '../ssg.config.js';
import { generateSitemap } from './sitemap.js';
import { portfolioMetadata, portfolioMetadataPath, portfolioPaths } from './portfolio-paths.js';
import { preparePortfolioPages } from './prepare-portfolio-pages.js';

test('about and contact routes register page-specific static metadata', () => {
  for (const [route, metadata] of [
    ['/about', 'src/pages/About/meta.ts'],
    ['/contact', 'src/pages/Contact/meta.ts'],
  ]) {
    const index = config.staticPaths.indexOf(route);
    assert.ok(index >= 0);
    assert.equal(config.staticMetaData[index], metadata);
  }
  assert.ok(!config.staticPaths.includes('/services/mentorship/sotc'));
  assert.ok(!config.staticMetaData.includes('src/pages/Services/mentorship/sotc-meta.ts'));
  assert.equal(config.staticMetaData[config.staticPaths.indexOf('/404')], 'src/pages/404/meta.ts');
  assert.equal(
    config.staticMetaData[config.staticPaths.indexOf('/sitemap')],
    'src/pages/Sitemap/meta.ts'
  );
});

test('all portfolio routes have matching metadata and sitemap entries', async () => {
  assert.equal(portfolioPaths.length, 35);
  assert.equal(new Set(portfolioPaths).size, 35);
  assert.equal(config.staticPaths.length, config.staticMetaData.length);
  const { sitemap } = generateSitemap();
  assert.equal(
    portfolioMetadata('/portfolio').title,
    'conor kelly | Digital Accessibility & Software Engineering'
  );
  for (const path of portfolioPaths) {
    const index = config.staticPaths.indexOf(path);
    assert.ok(index >= 0, path);
    assert.equal(config.staticMetaData[index], portfolioMetadataPath(path));
    const module = await import(`../${portfolioMetadataPath(path)}`);
    assert.deepEqual(module.default, portfolioMetadata(path));
    assert.ok(sitemap.includes(`<loc>https://www.accessi.tech${path}</loc>`), path);
  }
});

test('staged media records preserve approved corrections without the missing locksmith link', () => {
  const records = JSON.parse(
    readFileSync(new URL('../src/pages/Portfolio/data/projects.json', import.meta.url), 'utf8')
  );
  const gallery = slug => records.find(project => project.slug === slug).gallery;
  assert.ok(gallery('qube').some(item => item.thumb === '/qube/qube-4-prototype-gal.jpg'));
  assert.ok(gallery('NBCVid').some(item => item.fullRes === '/NBCVid/NBCVid-2-StateTestPage.jpg'));
  assert.ok(gallery('nbcnews').some(item => item.fullRes === '/nbcnews/nbcnews-3.jpg'));
  assert.ok(gallery('msnbc').some(item => item.fullRes === '/msnbc/msnbc-1a.jpg'));
  assert.ok(gallery('KCCI').some(item => item.fullRes === '/KCCI/KCCI-4.pdf'));
  assert.ok(!JSON.stringify(gallery('TemplateFramework')).includes('Locksmith.html'));
});

test('all included projects have existing public thumbnails and gallery images', () => {
  const records = JSON.parse(
    readFileSync(new URL('../src/pages/Portfolio/data/projects.json', import.meta.url), 'utf8')
  );
  const media = JSON.parse(
    readFileSync(new URL('../src/pages/Portfolio/data/media.json', import.meta.url), 'utf8')
  );
  assert.deepEqual(
    media.map(item => item.slug),
    records.map(item => item.slug)
  );
  assert.equal(
    media.reduce((sum, item) => sum + item.gallery.length, 0),
    133
  );
  for (const item of media) {
    assert.match(item.thumbnail.src, /^\/assets\/portfolio\//);
    assert.ok(item.thumbnail.alt.trim(), item.slug);
    assert.ok(statSync(new URL(`../public${item.thumbnail.src}`, import.meta.url)).isFile());
    for (const image of item.gallery) {
      assert.match(image.src, /^\/assets\/portfolio\//);
      assert.ok(statSync(new URL(`../public${image.src}`, import.meta.url)).isFile());
      if (image.pdf) {
        assert.match(image.pdf, /^\/assets\/portfolio\//);
        assert.ok(statSync(new URL(`../public${image.pdf}`, import.meta.url)).isFile());
      }
    }
  }
  assert.ok(!JSON.stringify(media).includes('TemplateFramework-Gal3b.jpg'));
});

test('prepares a clean-URL index for every generated page and rejects missing output', () => {
  const root = mkdtempSync(join(tmpdir(), 'portfolio-pages-test-'));
  try {
    assert.throws(() => preparePortfolioPages(root), /Missing generated portfolio page/);
    for (const route of portfolioPaths) {
      const source = join(root, `${route}.html`);
      mkdirSync(dirname(source), { recursive: true });
      writeFileSync(source, route);
    }
    preparePortfolioPages(root);
    for (const route of portfolioPaths) {
      assert.equal(readFileSync(join(root, route, 'index.html'), 'utf8'), route);
    }
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
