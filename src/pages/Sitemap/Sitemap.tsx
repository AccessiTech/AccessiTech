import { Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import paths from 'virtual:site-sitemap';
import Metadata from '../../components/Metadata/Metadata';
import metadata from './meta';

export const groups: Record<string, string> = {
  blog: 'Blog articles',
  disclosures: 'Disclosures',
  portfolio: 'Portfolio',
  products: 'Products and resources',
  services: 'Services',
  wcag: 'WCAG articles',
};

export function label(path: string): string {
  if (path === '/') return 'Home';
  return decodeURIComponent(path.split('/').filter(Boolean).join(' / '))
    .replace(/[-_]+/g, ' ')
    .replace(/([a-z])([A-Z])/g, '$1 $2')
    .replace(/\bwcag\b/gi, 'WCAG')
    .replace(/^./, char => char.toUpperCase());
}

export const sections = Object.entries(
  paths.reduce<Record<string, string[]>>((result, path) => {
    const first = path.split('/')[1];
    const group = groups[first] || 'Main pages';
    (result[group] ||= []).push(path);
    return result;
  }, {})
).sort(([a], [b]) => (a === 'Main pages' ? -1 : b === 'Main pages' ? 1 : a.localeCompare(b)));

export default function Sitemap() {
  return (
    <Row className="content-row">
      <main id="main" className="sitemap-page" aria-label="Sitemap">
        <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
          <Metadata {...metadata} />
          <h1>Sitemap</h1>
          <p>Browse pages and resources across AccessiTech.</p>
          {sections.map(([heading, links]) => (
            <section key={heading}>
              <h2>{heading}</h2>
              <ul>
                {links
                  .slice()
                  .sort((a, b) => label(a).localeCompare(label(b)))
                  .map(path => (
                    <li key={path}>
                      <Link to={path}>{label(path)}</Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </Col>
      </main>
    </Row>
  );
}
