import { render, screen, waitFor, within } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import {
  availability,
  ContactActions,
  featured,
  focuses,
  getProjects,
  Layout,
  PortfolioCollection,
  PortfolioFocus,
  PortfolioLinks,
  PortfolioNotFound,
  PortfolioOverview,
  PortfolioProject,
  ProjectList,
  projects as portfolioProjects,
} from './Portfolio';
import { HOME_URL } from '../../settings/strings';
import projects from './data/projects.json';
import media from './data/media.json';

function renderPage(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <Routes>
        <Route path="/portfolio" element={<PortfolioOverview />} />
        <Route path="/portfolio/projects" element={<PortfolioCollection />} />
        <Route path="/portfolio/projects/:slug" element={<PortfolioProject />} />
        <Route path="/portfolio/:focus" element={<PortfolioFocus />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('portfolio data and project selection', () => {
  it('retains the source collection while correcting the featured descriptions and titles', () => {
    expect(portfolioProjects).toHaveLength(28);
    expect(portfolioProjects.map(project => project.slug)).toEqual(
      projects.map(project => project.slug)
    );
    expect(getProjects(['accessitech'])[0]).toMatchObject({
      title: 'AccessiTech',
      description: expect.stringContaining('accessibility consulting and remediation'),
    });
    expect(getProjects(['openclassrooms'])[0]).toMatchObject({
      title: 'OpenClassrooms',
      description: expect.stringContaining('As a web development mentor'),
    });
    expect(getProjects(['qube'])[0].description).toContain(
      'human-computer interaction and design capstone'
    );
    expect(getProjects(['gisida'])[0].description).toBe(
      projects.find(project => project.slug === 'gisida')?.description
    );
    expect(availability).toBe("I'm open to full-time opportunities and contract work.");
  });

  it('returns requested projects in order, preserves duplicates, and accepts an empty selection', () => {
    expect(getProjects(['qube', 'gisida', 'qube']).map(project => project.slug)).toEqual([
      'qube',
      'gisida',
      'qube',
    ]);
    expect(getProjects([])).toEqual([]);
  });

  it('throws an informative error for an unknown project instead of dropping it', () => {
    expect(() => getProjects(['gisida', 'missing'])).toThrow('Unknown portfolio project: missing');
  });

  it('uses the intended featured and focus selections', () => {
    expect(featured).toEqual([
      'accessitech',
      'NBCVid',
      'gisida',
      'qube',
      'openBooks',
      'openclassrooms',
    ]);
    expect(Object.keys(focuses)).toEqual([
      'accessibility',
      'engineering',
      'design',
      'leadership',
      'nonprofit-social-justice',
    ]);
    expect(focuses.accessibility.projects).toEqual([
      'accessitech',
      'NBCVid',
      'openBooks',
      'nbcnews',
    ]);
    expect(focuses.engineering.projects).toEqual([
      'gisida',
      'NBCVid',
      'today',
      'TemplateFramework',
      'accessitech',
    ]);
    expect(focuses.design.projects).toEqual(['qube', 'openBooks', 'gisida', 'Water1stOrg', 'ROL']);
    expect(focuses.leadership.projects).toEqual([
      'gisida',
      'today',
      'Kidogo2',
      'Water1stOrg',
      'openclassrooms',
    ]);
    expect(focuses['nonprofit-social-justice'].projects).toEqual([
      'parityLab',
      'fenomenalFunds',
      'openBooks',
      'gisida',
      'accessitech',
      'ECDNeK',
      'Kidogo2',
      'Kidogo',
      'KCCI',
      'Water1stOrg',
      'Water1stCampaign',
      'LHAP',
      'upendo',
      'CPI',
    ]);
    for (const focus of Object.values(focuses)) {
      expect(getProjects(focus.projects)).toHaveLength(focus.projects.length);
    }
  });
});

describe('portfolio building blocks', () => {
  it('renders navigation links with the current view indicated', () => {
    render(
      <MemoryRouter initialEntries={['/portfolio/design']}>
        <PortfolioLinks />
      </MemoryRouter>
    );
    const navigation = screen.getByRole('navigation', { name: 'Portfolio navigation' });
    const links = within(navigation).getAllByRole('link');
    expect(links.map(link => link.getAttribute('href'))).toEqual([
      '/portfolio',
      ...Object.keys(focuses).map(focus => `/portfolio/${focus}`),
      '/portfolio/projects',
    ]);
    expect(within(navigation).getByRole('link', { name: 'Human-centered design' })).toHaveAttribute(
      'aria-current',
      'page'
    );
    expect(within(navigation).getByRole('link', { name: 'All projects' })).not.toHaveAttribute(
      'aria-current'
    );
  });

  it('provides equally styled links for employment and project inquiries', () => {
    render(
      <MemoryRouter>
        <ContactActions />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: "Let's work together" })).toBeInTheDocument();
    const role = screen.getByRole('link', { name: 'Discuss a role' });
    const project = screen.getByRole('link', { name: 'Discuss a project' });
    expect(role).toHaveAttribute('href', '/contact?inquiry=employment');
    expect(project).toHaveAttribute('href', '/contact?inquiry=consulting');
    expect(role).toHaveClass('btn-primary');
    expect(project).toHaveClass('btn-primary');
  });

  it('renders supplied project cards in order with detail links and Qübe credits', () => {
    render(
      <MemoryRouter>
        <ProjectList items={getProjects(['gisida', 'qube'])} />
      </MemoryRouter>
    );
    const cards = screen.getAllByRole('listitem');
    expect(cards).toHaveLength(2);
    expect(within(cards[0]).getByRole('link', { name: 'Gisida' })).toHaveAttribute(
      'href',
      '#project-gisida'
    );
    const gisidaLinks = within(cards[0]).getAllByRole('link', { name: 'View Gisida project' });
    expect(gisidaLinks).toHaveLength(2);
    expect(gisidaLinks[0]).toHaveAttribute('href', '/portfolio/projects/gisida');
    expect(gisidaLinks[0]).toHaveClass('btn');
    expect(gisidaLinks[1]).toHaveAttribute('href', '/portfolio/projects/gisida');
    const thumbnail = within(cards[0]).getByRole('img');
    expect(gisidaLinks[1]).toContainElement(thumbnail);
    const row = gisidaLinks[0].closest('.row');
    expect(row).toHaveClass('project-row');
    expect(row?.children).toHaveLength(2);
    expect(row?.children[0]).toHaveClass('col-12', 'col-md-8');
    expect(row?.children[0]).toContainElement(gisidaLinks[0]);
    expect(row?.children[0]).toContainElement(
      within(cards[0]).getByText(getProjects(['gisida'])[0].description)
    );
    expect(row?.children[1]).toHaveClass('col-12', 'col-md-4');
    expect(row?.children[1]).toContainElement(thumbnail);
    expect(
      within(cards[0]).getByRole('heading', { name: 'Gisida' }).closest('.section-anchor')
    ).toHaveProperty('nextElementSibling', row);
    expect(within(cards[0]).getByText(getProjects(['gisida'])[0].description)).toBeInTheDocument();
    expect(within(cards[0]).queryByText(/Created in collaboration/)).not.toBeInTheDocument();
    expect(within(cards[1]).getByRole('link', { name: 'Qübe' })).toHaveAttribute(
      'href',
      '#project-qube'
    );
    for (const link of within(cards[1]).getAllByRole('link', { name: 'View Qübe project' })) {
      expect(link).toHaveAttribute('href', '/portfolio/projects/qube');
    }
    expect(
      within(cards[1]).getByText('Created in collaboration with Erica Queen and Olivia Thom.')
    ).toBeInTheDocument();
  });

  it('renders an empty project list without cards', () => {
    render(
      <MemoryRouter>
        <ProjectList items={[]} />
      </MemoryRouter>
    );
    expect(screen.getByRole('list')).toBeEmptyDOMElement();
  });

  it('renders the layout heading, main landmark, children, and page metadata', async () => {
    render(
      <MemoryRouter>
        <Layout title="Example project" description="Example description" path="/portfolio/example">
          <p>Example content</p>
        </Layout>
      </MemoryRouter>
    );
    const main = screen.getByRole('main');
    expect(main).toHaveAttribute('id', 'main');
    expect(main).toHaveClass('portfolio-page');
    expect(
      within(main).getByRole('heading', { level: 2, name: 'Example project' })
    ).toBeInTheDocument();
    expect(within(main).getByText('Example content')).toBeInTheDocument();
    await waitFor(() => {
      expect(document.title).toBe('Example project | conor kelly');
      expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
        'content',
        'Example description'
      );
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `${HOME_URL}/portfolio/example`
      );
    });
  });

  it('renders a helpful not-found page with a return link', () => {
    render(
      <MemoryRouter>
        <PortfolioNotFound />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Portfolio page not found' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Return to the portfolio' })).toHaveAttribute(
      'href',
      '/portfolio'
    );
  });
});

describe('Portfolio', () => {
  it.each([
    '/portfolio',
    '/portfolio/accessibility',
    '/portfolio/engineering',
    '/portfolio/design',
    '/portfolio/leadership',
    '/portfolio/nonprofit-social-justice',
  ])('marks the selected work list for marker-free presentation on %s', path => {
    renderPage(path);
    const selectedList = screen
      .getByRole('heading', { name: 'Selected work' })
      .closest('.section-anchor')?.nextElementSibling;
    expect(selectedList).toHaveClass('selected-work-list');
    expect(selectedList?.tagName).toBe('UL');
  });

  it('keeps the complete collection as a regular list', () => {
    renderPage('/portfolio/projects');
    const list = screen
      .getByRole('heading', { name: 'Project collection' })
      .closest('.section-anchor')?.nextElementSibling;
    expect(list?.tagName).toBe('UL');
    expect(list).not.toHaveClass('selected-work-list');
  });

  it.each([
    '/portfolio',
    '/portfolio/accessibility',
    '/portfolio/engineering',
    '/portfolio/design',
    '/portfolio/leadership',
    '/portfolio/nonprofit-social-justice',
    '/portfolio/projects',
    '/portfolio/projects/qube',
    '/portfolio/projects/missing',
  ])('gives every heading on %s a unique shareable fragment', path => {
    const { container } = renderPage(path);
    const headings = within(screen.getByRole('main')).getAllByRole('heading');
    const ids = headings.map(heading => heading.id);
    expect(ids.every(Boolean)).toBe(true);
    expect(new Set(ids).size).toBe(ids.length);
    for (const heading of headings) {
      expect(heading.closest('a')).toHaveAttribute('href', `#${heading.id}`);
      expect(container.querySelectorAll(`[id="${heading.id}"]`)).toHaveLength(1);
    }
  });

  it.each([
    ['/portfolio', ['Home', 'Portfolio'], ['/']],
    [
      '/portfolio/accessibility',
      ['Home', 'Portfolio', 'Digital accessibility and Section 508'],
      ['/', '/portfolio'],
    ],
    [
      '/portfolio/nonprofit-social-justice',
      ['Home', 'Portfolio', 'Nonprofit and social justice'],
      ['/', '/portfolio'],
    ],
    ['/portfolio/projects', ['Home', 'Portfolio', 'All projects'], ['/', '/portfolio']],
    [
      '/portfolio/projects/qube',
      ['Home', 'Portfolio', 'All projects', 'Qübe'],
      ['/', '/portfolio', '/portfolio/projects'],
    ],
    [
      '/portfolio/projects/missing',
      ['Home', 'Portfolio', 'Portfolio page not found'],
      ['/', '/portfolio'],
    ],
  ])('renders breadcrumb hierarchy for %s', (path, labels, hrefs) => {
    renderPage(path);
    const breadcrumb = screen.getByRole('navigation', { name: /breadcrumb/i });
    expect(
      within(breadcrumb)
        .getAllByRole('listitem')
        .map(item => item.textContent)
    ).toEqual(labels);
    expect(
      within(breadcrumb)
        .getAllByRole('link')
        .map(link => link.getAttribute('href'))
    ).toEqual(hrefs);
    expect(within(breadcrumb).getAllByRole('listitem').at(-1)).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it('welcomes both audiences and has no automated accessibility violations', async () => {
    const { container } = renderPage('/portfolio');
    await waitFor(() => {
      expect(document.title).toBe('conor kelly | Digital Accessibility & Software Engineering');
      expect(document.querySelector('meta[property="og:title"]')).toHaveAttribute(
        'content',
        'conor kelly | Digital Accessibility & Software Engineering'
      );
      expect(document.querySelector('meta[name="twitter:title"]')).toHaveAttribute(
        'content',
        'conor kelly | Digital Accessibility & Software Engineering'
      );
      expect(document.querySelector('meta[property="og:url"]')).toHaveAttribute(
        'content',
        `${HOME_URL}/portfolio`
      );
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `${HOME_URL}/portfolio`
      );
    });
    expect(screen.getByRole('link', { name: 'Nonprofit and social justice' })).toHaveAttribute(
      'href',
      '/portfolio/nonprofit-social-justice'
    );
    expect(
      screen.getByText(/open to full-time opportunities and contract work/i)
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link', { name: 'Discuss a role' })[0]).toHaveAttribute(
      'href',
      '/contact?inquiry=employment'
    );
    expect(screen.getAllByRole('link', { name: 'Discuss a project' })[0]).toHaveAttribute(
      'href',
      '/contact?inquiry=consulting'
    );
    expect((await axe(container)).violations).toEqual([]);
  });

  it('renders the nonprofit focus with matching metadata and no automated accessibility violations', async () => {
    const { container } = renderPage('/portfolio/nonprofit-social-justice');
    const navigation = screen.getByRole('navigation', { name: 'Portfolio navigation' });
    expect(
      within(navigation).getByRole('link', { name: 'Nonprofit and social justice' })
    ).toHaveAttribute('aria-current', 'page');
    await waitFor(() => {
      expect(document.title).toBe('Nonprofit and social justice | conor kelly');
      expect(document.querySelector('meta[name="description"]')).toHaveAttribute(
        'content',
        focuses['nonprofit-social-justice'].description
      );
      expect(document.querySelector('link[rel="canonical"]')).toHaveAttribute(
        'href',
        `${HOME_URL}/portfolio/nonprofit-social-justice`
      );
    });
    expect((await axe(container)).violations).toEqual([]);
  });

  it('lists all 28 requested projects without Tutu Couture', () => {
    renderPage('/portfolio/projects');
    const main = screen.getByRole('main');
    const headings = within(main).getAllByRole('heading', { level: 4 });
    expect(headings).toHaveLength(28);
    expect(
      within(main).getAllByRole('link', {
        name: 'View Kenya Community Childcare Initiative project',
      })[0]
    ).toBeInTheDocument();
    expect(
      within(main).getAllByRole('link', { name: 'View Kidogo Branding project' })[0]
    ).toBeInTheDocument();
    expect(within(main).queryByText(/Tutu Couture/i)).not.toBeInTheDocument();
    expect(new Set(projects.map(project => project.slug)).size).toBe(28);
    for (const item of media) {
      expect(within(main).getByAltText(item.thumbnail.alt)).toHaveAttribute(
        'src',
        item.thumbnail.src
      );
    }
  });

  it('shows clearly labeled, unlinked gallery previews during local development', () => {
    renderPage('/portfolio/projects/TemplateFramework');
    const gallery = screen.getByRole('region', { name: 'Gallery preview' });
    expect(within(gallery).getByText(/Local preview only/)).toBeInTheDocument();
    const previews = media.find(item => item.slug === 'TemplateFramework')?.gallery ?? [];
    expect(previews).toHaveLength(4);
    const images = within(gallery).getAllByRole('img');
    expect(images).toHaveLength(previews.length);
    images.forEach((image, index) => {
      expect(image).toHaveAttribute('src', previews[index].src);
      expect(image).toHaveAttribute('alt', expect.stringContaining('description pending review'));
      expect(image.closest('a')).toBeNull();
    });

    expect(
      images.some(image => image.getAttribute('src')?.includes('TemplateFramework-Gal3b'))
    ).toBe(false);
  });

  it('links to the KCCI poster PDF with its accessibility review status', () => {
    renderPage('/portfolio/projects/KCCI');
    expect(
      screen.getByRole('link', {
        name: 'View KCCI research poster (PDF; accessibility review pending)',
      })
    ).toHaveAttribute('href', '/assets/portfolio/KCCI/KCCI-4.pdf');
  });

  it.each([
    ['accessibility', 'Digital accessibility and Section 508', 'AccessiTech'],
    ['engineering', 'Software engineering', 'Gisida'],
    ['design', 'Human-centered design', 'Qübe'],
    ['leadership', 'Project and technical leadership', 'Gisida'],
    ['nonprofit-social-justice', 'Nonprofit and social justice', 'Parity Lab'],
  ])('renders the %s focus with its curated first project', (path, title, first) => {
    renderPage(`/portfolio/${path}`);
    expect(screen.getByRole('heading', { level: 2, name: title })).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 4 })[0]).toHaveTextContent(first);
    const navigation = screen.getByRole('navigation', { name: 'Portfolio navigation' });
    expect(within(navigation).getByRole('link', { name: title })).toHaveAttribute(
      'aria-current',
      'page'
    );
  });

  it.each(Object.entries(focuses))('renders all curated %s projects in order', (path, focus) => {
    renderPage(`/portfolio/${path}`);
    expect(screen.getByText(focus.description)).toBeInTheDocument();
    expect(screen.getByText(availability)).toBeInTheDocument();
    expect(
      screen.getAllByRole('heading', { level: 4 }).map(heading => heading.textContent)
    ).toEqual(getProjects(focus.projects).map(project => project.title));
    expect(screen.getByRole('link', { name: 'All projects' })).toHaveAttribute(
      'href',
      '/portfolio/projects'
    );
  });

  it.each(portfolioProjects.map(project => [project.slug, project.title]))(
    'renders the project route for %s',
    (slug, expectedTitle) => {
      renderPage(`/portfolio/projects/${slug}`);
      expect(screen.getByRole('heading', { level: 2, name: expectedTitle })).toBeInTheDocument();
    }
  );

  it('credits both Qübe collaborators by their confirmed names', () => {
    renderPage('/portfolio/projects/qube');
    expect(
      screen.getByText('Created in collaboration with Erica Queen and Olivia Thom.')
    ).toBeInTheDocument();
  });

  it('shows project highlights and areas of work when present', () => {
    renderPage('/portfolio/projects/gisida');
    const project = getProjects(['gisida'])[0];
    expect(screen.getByRole('heading', { name: 'Project highlights' })).toBeInTheDocument();
    for (const bullet of project.bullets) expect(screen.getByText(bullet)).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Areas of work' })).toBeInTheDocument();
    expect(screen.getByText(project.tags.join(', '))).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Back to all projects' })).toHaveAttribute(
      'href',
      '/portfolio/projects'
    );
  });

  it.each([
    ['Water1stOrg', /custom WordPress theme/, /Carry 5 campaign/],
    ['Water1stCampaign', /Carry 5 campaign/, /custom WordPress theme/],
  ])('shows the correct highlights for %s', (slug, expected, unrelated) => {
    renderPage(`/portfolio/projects/${slug}`);
    expect(screen.getByText(expected)).toBeInTheDocument();
    expect(screen.queryByText(unrelated)).not.toBeInTheDocument();
  });

  it.each(['KCCI', 'openclassrooms'])(
    'omits project highlights for %s when there are no applicable bullets',
    slug => {
      renderPage(`/portfolio/projects/${slug}`);
      expect(screen.queryByRole('heading', { name: 'Project highlights' })).not.toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Areas of work' })).toBeInTheDocument();
    }
  );

  it('renders a not-found page when the focus parameter is absent', () => {
    render(
      <MemoryRouter>
        <PortfolioFocus />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Portfolio page not found' })).toBeInTheDocument();
  });

  it('renders a not-found page when the project parameter is absent', () => {
    render(
      <MemoryRouter>
        <PortfolioProject />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { name: 'Portfolio page not found' })).toBeInTheDocument();
  });

  it.each(['/portfolio/toString', '/portfolio/projects/missing'])(
    'handles unknown routes safely: %s',
    path => {
      renderPage(path);
      expect(screen.getByRole('heading', { name: 'Portfolio page not found' })).toBeInTheDocument();
    }
  );
});
