import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  writeFileSync,
  constants,
} from 'node:fs';
import { dirname, isAbsolute, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourceRoot = process.argv[2];
if (!sourceRoot)
  throw new Error('Usage: node scripts/import-portfolio-media.mjs <portfolio-repository>');

const source = resolve(sourceRoot);
const imageRoot = resolve(source, 'public/images');
const targetRoot = resolve(root, 'public/assets/portfolio');
const output = resolve(root, 'src/pages/Portfolio/data/media.json');
const index = JSON.parse(readFileSync(resolve(source, 'public/data/portfolio.json'), 'utf8'));
const projects = JSON.parse(
  readFileSync(resolve(root, 'src/pages/Portfolio/data/projects.json'), 'utf8')
);
const restored = {
  KCCI: {
    url: 'KCCI/KCCI-Feat.jpg',
    alt: 'Kenya Community Childcare Initiative logo on a blue background',
  },
  Kidogo: {
    url: 'Kidogo1/Kidogo-1-Curriculum-th.jpg',
    alt: 'Kidogo curriculum handbook shown open beside its cover',
  },
};

const files = new Map();
function addImage(file) {
  const clean = file.replace(/^\/+/, '');
  const input = resolve(imageRoot, clean);
  const destination = resolve(targetRoot, clean);
  const check = relative(imageRoot, input);
  if (!clean || isAbsolute(check) || check === '..' || check.startsWith(`..${sep}`)) {
    throw new Error(`Invalid image path: ${file}`);
  }
  if (!existsSync(input)) throw new Error(`Missing image: ${input}`);
  if (existsSync(destination) && !readFileSync(input).equals(readFileSync(destination))) {
    throw new Error(`Destination already exists with different content: ${destination}`);
  }
  files.set(destination, input);
  return `/assets/portfolio/${clean}`;
}

const media = projects.map(project => {
  const thumbnail = index.experience[project.slug]?.mainImage ?? restored[project.slug];
  if (!thumbnail?.url || !thumbnail?.alt) {
    throw new Error(`Missing thumbnail or description: ${project.slug}`);
  }
  return {
    slug: project.slug,
    thumbnail: { src: addImage(thumbnail.url), alt: thumbnail.alt },
    gallery: project.gallery
      .filter(image => image.gal !== '/TemplateFramework/TemplateFramework-Gal3b.jpg')
      .map(image => ({
        src: addImage(image.gal),
        ...(image.fullRes === '/KCCI/KCCI-4.pdf' ? { pdf: addImage(image.fullRes) } : {}),
      })),
  };
});

const content = `${JSON.stringify(media, null, 2)}\n`;
if (existsSync(output) && readFileSync(output, 'utf8') !== content) {
  throw new Error(`Media manifest already exists with different content: ${output}`);
}
for (const [destination, input] of files) {
  if (!existsSync(destination)) {
    mkdirSync(dirname(destination), { recursive: true });
    copyFileSync(input, destination, constants.COPYFILE_EXCL);
  }
}
if (!existsSync(output)) writeFileSync(output, content, { flag: 'wx' });
console.log(
  `Imported ${media.length} thumbnail records and ${media.reduce((count, item) => count + item.gallery.length, 0)} gallery previews (${files.size} distinct files).`
);
