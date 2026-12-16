# AccessiTech

![Coverage](https://img.shields.io/badge/coverage-92%25-brightgreen)

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8.2-blue.svg)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-4.3.4-purple.svg)](https://vitejs.dev/)
[![Vitest](https://img.shields.io/badge/Vitest-latest-green.svg)](https://vitest.dev/)
[![Prettier](https://img.shields.io/badge/Prettier-3.2.5-ff69b4.svg)](https://prettier.io/)
[![License](https://img.shields.io/github/license/AccessiTech/AccessiTech.svg)](LICENSE)
[![WCAG 2.1 AA](https://img.shields.io/badge/WCAG_2.1-AA-green.svg)](https://www.w3.org/WAI/WCAG21/quickref/)
[![Website](https://img.shields.io/website?url=https%3A%2F%2Faccessitech.github.io%2FAccessiTech%2F)](https://accessitech.github.io/AccessiTech/)
[![Last Update](https://img.shields.io/github/last-commit/AccessiTech/AccessiTech.svg)](https://github.com/AccessiTech/AccessiTech/commits/main)

This repository hosts the AccessiTech homepage website, built with modern web technologies to provide an accessible and responsive user experience.

## The Why

AccessiTech believes access to technology is a human right, particularly when such technology promotes, protects, and/or facilitates other human rights.

Producing and publishing content on accessibility in technology, AccessiTech provides clear and concise information to help disabled peoples more readily utilize the accessibility options available in their lives in order to better enable them to pursue their passions in a digital world.

Through the proliferation, decentralization, and democratization of technology accessibility information, AccessiTech seeks to lower the barriers to entry for disabled peoples throughout design and development communities abroad.

Collaborating and promoting design and technology for social change, AccessiTech aims to help create an increasingly accessible world for all.

## 🚀 Quick Start

### Prerequisites

- Node.js v20.19.0+
- Yarn package manager

### Installation

1. Clone the repository

   ```bash
   git clone https://github.com/AccessiTech/AccessiTech.git
   cd AccessiTech
   ```

2. Use the project Node version

   ```bash
   nvm use
   ```

3. Install dependencies

   ```bash
   yarn install
   ```

4. Start the development server

   ```bash
   yarn dev
   ```

5. Open your browser to http://localhost:5173 to see the application

## 🛠️ Tech Stack

- **Frontend**: React 18 with TypeScript
- **State Management**: Redux Toolkit
- **Styling**: SCSS and Bootstrap
- **Routing**: React Router
- **Build Tool**: Vite
- **Static Site Generation**: Custom SSG implementation
- **Testing**: Vitest and React Testing Library
- **Code Quality**: ESLint, Prettier

## 📂 Project Structure

```
AccessiTech/
├── docs/               # Generated static site output
├── public/             # Static assets
│   └── data/           # Blog and WCAG data
├── scripts/            # Build scripts (RSS, sitemap)
├── src/
│   ├── App/            # Main application components
│   ├── assets/         # Images and other assets
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page components
│   ├── scss/           # Global styles
│   ├── settings/       # App configuration
│   └── store/          # Redux store setup and slices
└── ...config files     # Various configuration files
```

## 🧪 Testing

Run tests with:

```bash
yarn test
```

Run tests in watch mode during development:

```bash
yarn test:watch
```

Generate test coverage report:

```bash
yarn test:coverage
```

The pre-commit hook runs lint-staged, strict lint, and one non-watch test run.
`test:clean` remains a compatibility alias for `yarn test`; it does not kill
processes by name or port, and test failures propagate normally. No cleanup of
unrelated development servers or test sessions is performed.

Portfolio route metadata and sitemap entries also have a Node test:
`yarn test:portfolio:routes`. The static-generation script regenerates the
portfolio metadata modules from `scripts/portfolio-paths.js` before rendering
and creates directory index files for clean portfolio URLs after rendering.
Project descriptions and focus-view copy must remain consistent with that
metadata. Portfolio thumbnails and gallery assets are imported into
`public/assets/portfolio/` from the
personal portfolio using `node scripts/import-portfolio-media.mjs <portfolio-repository>`.
The importer refuses to overwrite different files. These public assets are copied
into production builds, although project pages show galleries only in the local
development client. Review image descriptions, rights, attribution and links
before enabling a public gallery. The Locksmith screenshot
with the obsolete interactive callout is excluded pending correction.

## 🧹 Code Formatting

Format your code with Prettier:

```bash
yarn format
```

Check if your code is formatted properly:

```bash
yarn format:check
```

Format all files in the codebase:

```bash
yarn format:all
```

## 🔄 Development Workflow

1. Create a feature branch from `main`
2. Make your changes
3. Run tests and ensure they pass
4. Format your code
5. Submit a pull request

## 🏗️ Building for Production

Generate a production build:

```bash
yarn build:prod
```

This will:

1. Generate RSS feed and sitemap
2. Build the application with Vite
3. Run the static site generator
4. Output to the `docs/` directory

The footer links to a human-readable `/sitemap` page. Its links are generated from
`public/sitemap.xml` at build time and are included in the prerendered HTML. Run
`yarn sitemap` after changing the site's published URLs before a standalone Vite
build; `yarn build:prod` regenerates the XML before building.

### GitHub Pages publishing

Use **Settings -> Pages -> Build and deployment -> Source: GitHub Actions** with
[the Pages workflow](.github/workflows/pages.yml). Switch the source before merging
this publishing change; the workflow builds and tests on Linux and uploads the
generated site. The previous branch-based Jekyll build can turn disclosure Markdown
into competing pages with generic metadata.

The [source marker](public/.nojekyll) is copied to `docs/.nojekyll` on every clean
build. Do not remove disclosure Markdown: React fetches it for client navigation.
Disclosure source names, RSS/sitemap URLs, metadata and footer links use lowercase
extensionless URLs, such as `/disclosures/accessibility`.

The final build step [prepares legacy aliases](scripts/prepare-pages.js) for
`ACCESSIBILITY` and `CONTRIBUTING` HTML/Markdown files. Their HTML keeps the lowercase
canonical; this preserves old uppercase and `.html` links without adding them to
the sitemap. A case-insensitive Mac resolves these aliases locally; Linux writes
the distinct files into the deployment artifact. Publish through the workflow,
not a manual upload of the Mac's `docs/` tree.

After deployment, check both lowercase and uppercase URLs, page-specific metadata,
canonical URLs, and client-side disclosure navigation; then repeat GSC inspection.

### Generated and client metadata

WCAG Explained articles use `/wcag/<id>` canonicals; ordinary blog articles retain
`/blog/<id>`. Both use the `www` host and omit an optional `.html` suffix.
At client startup, `adoptGeneratedMetadata` marks only the canonical and SEO meta
keys owned by `Metadata` for Helmet reconciliation. This allows Helmet to replace
the SSG tags rather than appending a second canonical/description after React mounts.
Other head content, including robots/verification tags, styles, icons, and scripts,
is left untouched. Open Graph uses `property`; Twitter uses `name`.

The metadata lifecycle tests load real generated heads and exercise WCAG, blog,
and consulting direct routes and client navigation. Run them after a production
build as well as against the committed output:

```bash
yarn vitest run src/pages/BlogEntry/__tests__/BlogEntry.metadata.test.tsx src/components/Metadata/__tests__/Metadata.test.tsx
```

These are local regression checks, not proof of Google indexing or a successful
production deployment.

SSR preloading parses RSS links with `URL.pathname`, so changing the canonical
hostname cannot corrupt Markdown source paths. Preloads are awaited before
rendering, and a missing source rejects the build rather than leaving an unhandled
background rejection.

## ♿ Accessibility Features

Our commitment to accessibility includes:

- **Semantic HTML**: Properly structured heading hierarchy and semantic elements
- **ARIA Labels**: Additional context for screen readers where needed
- **Keyboard Navigation**: Full keyboard support with visible focus indicators
- **Color Contrast**: WCAG 2.1 AA compliant color contrast ratios
- **Responsive Design**: Fully responsive layout with zoom support
- **Alternative Text**: All images include descriptive alt text
- **Screen Reader Support**: Tested with popular screen readers
- **Focus Management**: Proper focus handling for interactive elements
- **Reduced Motion**: Respects user preferences for reduced motion
- **Flexible Text**: Support for text resizing without breaking layouts

For more details about our accessibility testing or to report accessibility issues, please see our [testing documentation](testing/).

## 🧪 Testing & Quality

AccessiTech maintains rigorous accessibility and code quality standards:

- **Test Coverage**: ≥95% line coverage requirement
- **Accessibility Heuristics**: [10 testing heuristics](testing/ACCESSIBILITY_HEURISTICS.md) covering automated and manual verification
- **WCAG 2.2 AA Compliance**: Full [Success Criteria matrix](testing/WCAG_2_2_AA_COMPLIANCE.md) with test coverage mapping

Run the test suite:

```bash
yarn test
```

Generate coverage report:

```bash
yarn test:coverage
```

## 🤝 Contributing

We welcome contributions that help make technology more accessible for everyone! Please read our [Contributing Guide](CONTRIBUTING.md) for:

- Setup instructions and prerequisites
- Testing requirements (≥95% coverage)
- Accessibility testing protocols
- Pull request workflow
- Code formatting standards

Before contributing, please review our [Code of Conduct](CODE_OF_CONDUCT.md).

## 🌐 Community & Support

- 🖥️ <a href="https://accessitech.github.io/AccessiTech/" alt="AccessiTech Website" title="AccessiTech Website" target="_blank">AccessiTech Website</a>
- 👨‍💼 <a href="https://www.linkedin.com/company/accessitech/" alt="AccessiTech on LinkedIn" title="AccessiTech on LinkedIn" target="_blank">AccessiTech on LinkedIn</a>
- ⏯️ <a href="https://www.youtube.com/channel/UCcke0DIj4p7QMFEKyFTU8RA" alt="AccessiTech on YouTube" title="AccessiTech on YouTube" target="_blank">AccessiTech on YouTube</a>
- 🐦 <a href="https://twitter.com/accessiT3ch" alt="AccessiTech on Twitter" title="AccessiTech on Twitter" target="_blank">AccessiTech on Twitter</a>
  <!-- <a href="" alt="AccessiTech on Reddit" title="AccessiTech on Reddit" target="_blank">AccessiTech on Reddit</a> -->
  <!-- <a href="" alt="AccessiTech on Instagram" title="AccessiTech on Instagram" target="_blank"><img src="AccessiTech on Instagram"></a> -->

## About AccessiTech LLC

### Accessibility for Design Technologists

AccessiTech LLC is a social enterprise dedicated to removing barriers for disabled design technologists by producing and sharing relevant industry expertise and personal / professional exploration via content across multiple social, hosting, and streaming platforms.

As a social enterprise, AccessiTech LLC fosters positive social change by promoting and collaborating on emergent technologies aimed at increasing accessibility, inclusion, and equity for all.

## Collaboration

AccessiTech believes collaboration is a form of accessibility. We encourage anyone interested in accessibility, inclusive design, or emergent technologies to reach out!

### Accessibility of this Website

Accessibility has been at the forefront of the design and development of this site. That being said, we are here to learn as much as to share, if not more so! If you notice something that makes this site inaccessible to you, that's a mismatch and we want to address it! If we're doing something wrong or outdated, or if you have ideas of how to better implement accessibility in the design or development, let us know and we can find solutions together! While we're doing everything we can upfront, we know that implementing web accessibility is an ongoing and iterative process.

### Issues / Bugs / Requests

We are adamant believers in simple and descriptive [Issues](https://github.com/AccessiTech/AccessiTech/issues) as a primary means of discussing and collaborating on just about anything!

### Contributing to this Website

We are very open to collaboration. If you'd like to contribute, let us know in an issue and we can chat, or fork the repo and submit a pull request! See our [Contributing Guide](CONTRIBUTING.md) for details.

---

## Disclosures

AccessiTech is committed to transparency, accessibility, and ethical practices. For details on how we handle monetization, community, and accessibility, please see our disclosures:

- [Accessibility Disclosure](https://www.accessi.tech/disclosures/accessibility)
- [Advertisement Disclosure](https://www.accessi.tech/disclosures/ads)
- [Affiliate Link Disclosure](https://www.accessi.tech/disclosures/affiliate-links)
- [Code of Conduct Disclosure](https://www.accessi.tech/disclosures/code-of-conduct)
- [Contributing Disclosure](https://www.accessi.tech/disclosures/contributing)
- [Sponsored Content Disclosure](https://www.accessi.tech/disclosures/sponsored-content)
