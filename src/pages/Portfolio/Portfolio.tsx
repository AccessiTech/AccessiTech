import { Breadcrumb, Col, Row } from 'react-bootstrap';
import { Link, NavLink, useParams } from 'react-router-dom';
import Metadata from '../../components/Metadata/Metadata';
import { HOME_URL } from '../../settings/strings';
import sourceProjects from './data/projects.json';
import media from './data/media.json';
import './Portfolio.scss';

export const projects = sourceProjects.map(project => ({
  ...project,
  title:
    project.slug === 'accessitech'
      ? 'AccessiTech'
      : project.slug === 'openclassrooms'
        ? 'OpenClassrooms'
        : project.title,
  description:
    project.slug === 'accessitech'
      ? 'I started AccessiTech to help organizations build more accessible digital products. My work includes accessibility consulting and remediation, and developing resources for designers and developers.'
      : project.slug === 'openclassrooms'
        ? 'As a web development mentor, I worked one-to-one with people learning HTML, CSS, and JavaScript. I reviewed projects and helped learners navigate development tools, resources, and portfolio work.'
        : project.slug === 'qube'
          ? 'For my University of Washington human-computer interaction and design capstone, I collaborated on Qübe: a physical prototype and companion app exploring how college students engage critically with news.'
          : project.description,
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
        <li>
          <NavLink to="/portfolio" end>
            Portfolio overview
          </NavLink>
        </li>
        {Object.entries(focuses).map(([key, focus]) => (
          <li key={key}>
            <NavLink to={`/portfolio/${key}`}>{focus.title}</NavLink>
          </li>
        ))}
        <li>
          <NavLink to="/portfolio/projects" end>
            All projects
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export function ContactActions() {
  return (
    <section>
      <h3>Let's work together</h3>
      <p>
        Whether you're hiring for a role or looking for help with a project, I'd love to hear what
        you need.
      </p>
      <p>
        <Link className="btn btn-primary me-3 mb-2" to="/contact?inquiry=employment">
          Discuss a role
        </Link>
        <Link className="btn btn-primary mb-2" to="/contact?inquiry=consulting">
          Discuss a project
        </Link>
      </p>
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
      {items.map(project => (
        <li key={project.slug}>
          <h4>
            <Link to={`/portfolio/projects/${project.slug}`}>{project.title}</Link>
          </h4>
          <img
            className="project-thumbnail"
            src={getProjectMedia(project.slug).thumbnail.src}
            alt={getProjectMedia(project.slug).thumbnail.alt}
            loading="lazy"
          />
          <p>{project.description}</p>
          {project.slug === 'qube' && (
            <p>Created in collaboration with Erica Queen and Olivia Thom.</p>
          )}
        </li>
      ))}
    </ul>
  );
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
          <h2>{title}</h2>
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
      <p>
        <Link className="btn btn-primary me-3 mb-2" to="/contact?inquiry=employment">
          Discuss a role
        </Link>
        <Link className="btn btn-primary mb-2" to="/contact?inquiry=consulting">
          Discuss a project
        </Link>
      </p>
      <h3>Explore my work</h3>
      <PortfolioLinks />
      <h3>Selected work</h3>
      <ProjectList items={getProjects(featured)} selected />
      <p>
        <Link to="/portfolio/projects">Browse all projects</Link>
      </p>
      <h3>A little more about me</h3>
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
      <h3>Selected work</h3>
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
      <h3>Project collection</h3>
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
      {project.slug === 'qube' && <p>Created in collaboration with Erica Queen and Olivia Thom.</p>}
      {project.bullets.length > 0 && project.slug !== 'openclassrooms' && (
        <>
          <h3>Project highlights</h3>
          <ul>
            {project.bullets.map(bullet => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </>
      )}
      {project.tags.length > 0 && (
        <>
          <h3>Areas of work</h3>
          <p>{project.tags.join(', ')}</p>
        </>
      )}
      {import.meta.env.DEV && !import.meta.env.SSR && (
        <section aria-labelledby="gallery-preview-heading">
          <h3 id="gallery-preview-heading">Gallery preview</h3>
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
