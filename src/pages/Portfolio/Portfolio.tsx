import { Breadcrumb, Col, Row } from 'react-bootstrap';
import { Link, NavLink, useParams } from 'react-router-dom';
import Metadata from '../../components/Metadata/Metadata';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import { HOME_URL } from '../../settings/strings';
import sourceProjects from './data/projects.json';
import media from './data/media.json';
import './Portfolio.scss';

type Project = (typeof sourceProjects)[number];
type ProjectCopy = Pick<Project, 'title' | 'description'>;

const PROJECT_COPY: Partial<Record<Project['slug'], Partial<ProjectCopy>>> = {
  accessitech: {
    title: 'AccessiTech',
    description:
      'I started AccessiTech to help organizations build more accessible digital products. My work includes accessibility consulting and remediation, and developing resources for designers and developers.',
  },
  openclassrooms: {
    title: 'OpenClassrooms',
    description:
      'As a web development mentor, I worked one-to-one with people learning HTML, CSS, and JavaScript. I reviewed projects and helped learners navigate development tools, resources, and portfolio work.',
  },
  qube: {
    description:
      'For my University of Washington human-computer interaction and design capstone, I collaborated on Qübe: a physical prototype and companion app exploring how college students engage critically with news.',
  },
};

const PROJECT_PRESENTATION: Partial<
  Record<Project['slug'], { credit?: string; showHighlights?: boolean }>
> = {
  qube: { credit: 'Created in collaboration with Erica Queen and Olivia Thom.' },
  openclassrooms: { showHighlights: false },
};

export const projects = sourceProjects.map(project => ({
  ...project,
  ...PROJECT_COPY[project.slug],
}));

export const focuses = {
  accessibility: {
    title: 'Digital accessibility and Section 508',
    description:
      'I help teams find and address barriers in digital experiences, bringing accessibility testing together with design and engineering.',
    projects: ['accessitech', 'NBCVid', 'openBooks', 'nbcnews'],
  },
  engineering: {
    title: 'Software engineering',
    description:
      'I build and improve web experiences, working with design and product teams to turn requirements into usable, maintainable software.',
    projects: ['gisida', 'NBCVid', 'today', 'TemplateFramework', 'accessitech'],
  },
  design: {
    title: 'Human-centered design',
    description:
      "I use research, prototyping, and collaboration to understand people's needs and shape digital products around them.",
    projects: ['qube', 'openBooks', 'gisida', 'Water1stOrg', 'ROL'],
  },
  leadership: {
    title: 'Project and technical leadership',
    description:
      'I collaborate across disciplines, help teams make decisions, and coordinate design and technical work from early ideas through delivery.',
    projects: ['gisida', 'today', 'Kidogo2', 'Water1stOrg', 'openclassrooms'],
  },
  'nonprofit-social-justice': {
    title: 'Nonprofit and social justice',
    description:
      'I bring design, engineering, and accessibility to work with organizations and communities advancing civic participation, education, childcare, clean water, and other social causes.',
    projects: [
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
    ],
  },
} as const;

export const featured = ['accessitech', 'NBCVid', 'gisida', 'qube', 'openBooks', 'openclassrooms'];
export const availability = "I'm open to full-time opportunities and contract work.";

const PORTFOLIO_NAVIGATION_ITEMS = [
  { label: 'Portfolio overview', to: '/portfolio', end: true },
  ...Object.entries(focuses).map(([focus, item]) => ({
    label: item.title,
    to: `/portfolio/${focus}`,
    end: false,
  })),
  { label: 'All projects', to: '/portfolio/projects', end: true },
];

const INQUIRY_ACTIONS = [
  { label: 'Discuss a role', to: '/contact?inquiry=employment', className: 'me-3 mb-2' },
  { label: 'Discuss a project', to: '/contact?inquiry=consulting', className: 'mb-2' },
];

function getProjectMedia(slug: string) {
  const projectMedia = media.find(item => item.slug === slug);
  if (!projectMedia) throw new Error(`Missing portfolio media: ${slug}`);
  return projectMedia;
}

export function getProjects(slugs: readonly string[]) {
  return slugs.map(slug => {
    const project = projects.find(item => item.slug === slug);
    if (!project) throw new Error(`Unknown portfolio project: ${slug}`);
    return project;
  });
}

export function PortfolioLinks() {
  return (
    <nav aria-label="Portfolio navigation">
      <ul>
        {PORTFOLIO_NAVIGATION_ITEMS.map(item => (
          <li key={item.to}>
            <NavLink to={item.to} end={item.end}>
              {item.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function InquiryActions() {
  return (
    <p>
      {INQUIRY_ACTIONS.map(action => (
        <Link key={action.to} className={`btn btn-primary ${action.className}`} to={action.to}>
          {action.label}
        </Link>
      ))}
    </p>
  );
}

export function ContactActions() {
  return (
    <section>
      <SectionHeader id="lets-work-together" title="Let's work together" use="h3" />
      <p>
        Whether you're hiring for a role or looking for help with a project, I'd love to hear what
        you need.
      </p>
      <InquiryActions />
    </section>
  );
}

export function ProjectList({
  items,
  selected = false,
}: {
  items: typeof projects;
  selected?: boolean;
}) {
  return (
    <ul className={selected ? 'selected-work-list' : undefined}>
      {items.map(project => {
        const thumbnail = getProjectMedia(project.slug).thumbnail;
        const projectPath = `/portfolio/projects/${project.slug}`;
        return (
          <li key={project.slug}>
            <SectionHeader id={`project-${project.slug}`} title={project.title} use="h4" />
            <Row className="project-row">
              <Col xs={12} md={8}>
                <p>{project.description}</p>
                <ProjectCredit slug={project.slug} />
                <Link className="btn btn-primary mb-2" to={projectPath}>
                  View {project.title} project
                </Link>
              </Col>
              <Col xs={12} md={4}>
                <Link to={projectPath} aria-label={`View ${project.title} project`}>
                  <img
                    className="project-thumbnail"
                    src={thumbnail.src}
                    alt={thumbnail.alt}
                    loading="lazy"
                  />
                </Link>
              </Col>
            </Row>
          </li>
        );
      })}
    </ul>
  );
}

function ProjectCredit({ slug }: { slug: Project['slug'] }) {
  const credit = PROJECT_PRESENTATION[slug]?.credit;
  return credit ? <p>{credit}</p> : null;
}

export function Layout({
  title,
  metadataTitle,
  description,
  path,
  parent,
  children,
}: {
  title: string;
  metadataTitle?: string;
  description: string;
  path: string;
  parent?: 'portfolio' | 'projects';
  children: React.ReactNode;
}) {
  return (
    <Row className="content-row">
      <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
        <Metadata
          title={metadataTitle ?? `${title} | conor kelly`}
          description={description}
          canonical={`${HOME_URL}${path}`}
        />
        <main id="main" className="portfolio-page">
          <Breadcrumb className="breadcrumb-container">
            <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/' }}>
              Home
            </Breadcrumb.Item>
            {parent && (
              <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/portfolio' }}>
                Portfolio
              </Breadcrumb.Item>
            )}
            {parent === 'projects' && (
              <Breadcrumb.Item linkAs={Link} linkProps={{ to: '/portfolio/projects' }}>
                All projects
              </Breadcrumb.Item>
            )}
            <Breadcrumb.Item active>{parent ? title : 'Portfolio'}</Breadcrumb.Item>
          </Breadcrumb>
          <SectionHeader id="portfolio-page-title" title={title} use="h2" />
          {children}
        </main>
      </Col>
    </Row>
  );
}

export function PortfolioOverview() {
  return (
    <Layout
      title="conor kelly"
      metadataTitle="conor kelly | Digital Accessibility & Software Engineering"
      description="Digital accessibility specialist, software engineer, and human-centered designer."
      path="/portfolio"
    >
      <p>Digital accessibility specialist, software engineer, and human-centered designer</p>
      <p>
        Hi, I'm conor. I help teams identify barriers, build accessible digital experiences, and
        make technology work better for the people who use it.
      </p>
      <p>{availability}</p>
      <InquiryActions />
      <SectionHeader id="explore-my-work" title="Explore my work" use="h3" />
      <PortfolioLinks />
      <SectionHeader id="selected-work" title="Selected work" use="h3" />
      <ProjectList items={getProjects(featured)} selected />
      <p>
        <Link to="/portfolio/projects">Browse all projects</Link>
      </p>
      <SectionHeader id="about-me" title="A little more about me" use="h3" />
      <p>
        My background brings together accessibility, engineering, and design. AccessiTech is my
        business and a home for the resources and projects I share with the accessibility and
        developer communities.
      </p>
      <p>
        <Link to="/about">More about conor</Link>
        {' · '}
        <Link to="/wcag">Accessibility resources</Link>
      </p>
      <ContactActions />
    </Layout>
  );
}

export function PortfolioFocus() {
  const { focus } = useParams();
  if (!focus || !Object.prototype.hasOwnProperty.call(focuses, focus)) return <PortfolioNotFound />;
  const item = focuses[focus as keyof typeof focuses];
  return (
    <Layout
      title={item.title}
      description={item.description}
      path={`/portfolio/${focus}`}
      parent="portfolio"
    >
      <p>{item.description}</p>
      <p>{availability}</p>
      <PortfolioLinks />
      <SectionHeader id="selected-work" title="Selected work" use="h3" />
      <ProjectList items={getProjects(item.projects)} selected />
      <ContactActions />
    </Layout>
  );
}

export function PortfolioCollection() {
  return (
    <Layout
      title="All projects"
      description="Explore conor kelly's design, engineering, and accessibility work."
      path="/portfolio/projects"
      parent="portfolio"
    >
      <PortfolioLinks />
      <SectionHeader id="project-collection" title="Project collection" use="h3" />
      <ProjectList items={projects} />
      <ContactActions />
    </Layout>
  );
}

export function PortfolioProject() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  if (!project) return <PortfolioNotFound />;
  return (
    <Layout
      title={project.title}
      description={project.description}
      path={`/portfolio/projects/${project.slug}`}
      parent="projects"
    >
      <p>{project.description}</p>
      <ProjectCredit slug={project.slug} />
      {project.bullets.length > 0 &&
        PROJECT_PRESENTATION[project.slug]?.showHighlights !== false && (
          <>
            <SectionHeader id="project-highlights" title="Project highlights" use="h3" />
            <ul>
              {project.bullets.map(bullet => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </>
        )}
      {project.tags.length > 0 && (
        <>
          <SectionHeader id="areas-of-work" title="Areas of work" use="h3" />
          <p>{project.tags.join(', ')}</p>
        </>
      )}
      {import.meta.env.DEV && !import.meta.env.SSR && (
        <section aria-labelledby="gallery-preview-heading">
          <SectionHeader id="gallery-preview-heading" title="Gallery preview" use="h3" />
          <p>
            Local preview only: image descriptions, permissions, and links still need review before
            publication.
          </p>
          <ul className="gallery-preview">
            {getProjectMedia(project.slug).gallery.map((image, index) => (
              <li key={image.src}>
                <figure>
                  <img
                    src={image.src}
                    alt={`Preview ${index + 1} from ${project.title}: description pending review`}
                    loading="lazy"
                  />
                  <figcaption>Image {index + 1}: description pending review</figcaption>
                  {'pdf' in image && (
                    <a href={image.pdf}>
                      View KCCI research poster (PDF; accessibility review pending)
                    </a>
                  )}
                </figure>
              </li>
            ))}
          </ul>
        </section>
      )}
      <p>
        <Link to="/portfolio/projects">Back to all projects</Link>
      </p>
      <PortfolioLinks />
      <ContactActions />
    </Layout>
  );
}

export function PortfolioNotFound() {
  return (
    <Layout
      title="Portfolio page not found"
      description="The requested portfolio page could not be found."
      path="/portfolio"
      parent="portfolio"
    >
      <p>That portfolio page could not be found.</p>
      <Link to="/portfolio">Return to the portfolio</Link>
    </Layout>
  );
}
