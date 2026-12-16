import projects from '../src/pages/Portfolio/data/projects.json' with { type: 'json' };

export const portfolioPaths = [
  '/portfolio',
  '/portfolio/accessibility',
  '/portfolio/engineering',
  '/portfolio/design',
  '/portfolio/leadership',
  '/portfolio/nonprofit-social-justice',
  '/portfolio/projects',
  ...projects.map(project => `/portfolio/projects/${project.slug}`),
];

export function portfolioMetadataPath(path) {
  return `src/pages/Portfolio/meta/${path.slice(1).replaceAll('/', '--')}.js`;
}

export function portfolioMetadata(path) {
  const views = {
    '/portfolio': [
      'conor kelly',
      'Digital accessibility specialist, software engineer, and human-centered designer.',
    ],
    '/portfolio/accessibility': [
      'Digital accessibility and Section 508',
      'I help teams find and address barriers in digital experiences, bringing accessibility testing together with design and engineering.',
    ],
    '/portfolio/engineering': [
      'Software engineering',
      'I build and improve web experiences, working with design and product teams to turn requirements into usable, maintainable software.',
    ],
    '/portfolio/design': [
      'Human-centered design',
      "I use research, prototyping, and collaboration to understand people's needs and shape digital products around them.",
    ],
    '/portfolio/leadership': [
      'Project and technical leadership',
      'I collaborate across disciplines, help teams make decisions, and coordinate design and technical work from early ideas through delivery.',
    ],
    '/portfolio/nonprofit-social-justice': [
      'Nonprofit and social justice',
      'I bring design, engineering, and accessibility to work with organizations and communities advancing civic participation, education, childcare, clean water, and other social causes.',
    ],
    '/portfolio/projects': [
      'All projects',
      "Explore conor kelly's design, engineering, and accessibility work.",
    ],
  };
  let title;
  let description;
  if (Object.hasOwn(views, path)) {
    [title, description] = views[path];
  } else {
    const project = projects.find(item => path === `/portfolio/projects/${item.slug}`);
    if (!project) throw new Error(`Unknown portfolio path: ${path}`);
    title =
      project.slug === 'accessitech'
        ? 'AccessiTech'
        : project.slug === 'openclassrooms'
          ? 'OpenClassrooms'
          : project.title;
    description =
      project.slug === 'qube'
        ? 'For my University of Washington human-computer interaction and design capstone, I collaborated on Qübe: a physical prototype and companion app exploring how college students engage critically with news.'
        : project.slug === 'accessitech'
          ? 'I started AccessiTech to help organizations build more accessible digital products. My work includes accessibility consulting and remediation, and developing resources for designers and developers.'
          : project.slug === 'openclassrooms'
            ? 'As a web development mentor, I worked one-to-one with people learning HTML, CSS, and JavaScript. I reviewed projects and helped learners navigate development tools, resources, and portfolio work.'
            : project.description;
  }
  return {
    title:
      path === '/portfolio'
        ? 'conor kelly | Digital Accessibility & Software Engineering'
        : `${title} | conor kelly`,
    description,
    canonical: `https://www.accessi.tech${path}`,
  };
}
