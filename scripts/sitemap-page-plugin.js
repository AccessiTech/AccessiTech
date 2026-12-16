import fs from 'node:fs';
import path from 'node:path';
import { XMLParser, XMLValidator } from 'fast-xml-parser';

const moduleId = 'virtual:site-sitemap';
const resolvedId = `\0${moduleId}`;

export function sitemapPaths(xml, siteUrl = 'https://www.accessi.tech') {
  const validation = XMLValidator.validate(xml);
  if (validation !== true) throw new Error(`Invalid sitemap XML: ${validation.err.msg}`);
  const entries = new XMLParser().parse(xml).urlset?.url;
  if (!entries) throw new Error('Sitemap XML contains no page URLs');
  const paths = (Array.isArray(entries) ? entries : [entries]).map(entry => {
    if (typeof entry.loc !== 'string') throw new Error('Sitemap entry is missing its location');
    const url = new URL(entry.loc);
    if (url.origin !== siteUrl || url.search || url.hash) {
      throw new Error(`Sitemap contains an unexpected URL: ${entry.loc}`);
    }
    return url.pathname;
  });
  return [...new Set(paths)];
}

export function sitemapPagePlugin() {
  return {
    name: 'sitemap-page',
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    load(id) {
      if (id !== resolvedId) return;
      const file = path.resolve(process.cwd(), 'public/sitemap.xml');
      this.addWatchFile(file);
      return `export default ${JSON.stringify(sitemapPaths(fs.readFileSync(file, 'utf8')))};`;
    },
    handleHotUpdate({ file, server }) {
      if (file === path.resolve(process.cwd(), 'public/sitemap.xml')) {
        const module = server.moduleGraph.getModuleById(resolvedId);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      }
    },
  };
}
