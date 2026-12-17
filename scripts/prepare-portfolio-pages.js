import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { portfolioPaths } from './portfolio-paths.js';

export function preparePortfolioPages(outputDir) {
  for (const route of portfolioPaths) {
    const source = join(outputDir, `${route}.html`);
    if (!existsSync(source)) throw new Error(`Missing generated portfolio page: ${source}`);
  }
  for (const route of portfolioPaths) {
    const directory = join(outputDir, route);
    mkdirSync(directory, { recursive: true });
    copyFileSync(join(outputDir, `${route}.html`), join(directory, 'index.html'));
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  preparePortfolioPages('docs');
  console.log(`Prepared directory indexes for ${portfolioPaths.length} portfolio routes.`);
}
