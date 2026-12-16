import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { portfolioMetadataPath, portfolioPaths } from './portfolio-paths.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
for (const path of portfolioPaths) {
  const destination = resolve(root, portfolioMetadataPath(path));
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(
    destination,
    `import { portfolioMetadata } from '../../../../scripts/portfolio-paths.js';\n\nexport default portfolioMetadata(${JSON.stringify(path)});\n`
  );
}
console.log(`Generated metadata for ${portfolioPaths.length} portfolio routes.`);
