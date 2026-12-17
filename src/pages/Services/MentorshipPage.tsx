import { useNavigate } from 'react-router-dom';
import { Breadcrumb, Button, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Metadata from '../../components/Metadata/Metadata';
import { HOME_URL } from '../../settings/strings';
import {
  MENTORSHIP_HEADER,
  MENTORSHIP_INTRO,
  CCCS_HEADER,
  CCCS_DESC,
  COACHING_HEADER,
  COACHING_DESC,
  OPENCLASSROOMS_HEADER,
  OPENCLASSROOMS_DESC,
} from '../../components/Services/Services';

export const MENTORSHIP_META_TITLE = 'Accessibility Mentorship & Training | AccessiTech';
export const MENTORSHIP_META_DESC =
  'Explore practical accessibility mentoring, workshops, learning content, and conor kelly’s past mentorship experience.';

export const COACHING_DELIVERABLES = [
  'Understanding accessibility requirements and how they relate to a project',
  'Building confidence with keyboard and assistive-technology testing',
  'Bringing accessibility into design, development, and QA workflows',
  'Reviewing a project or discussing a career in accessible technology',
];
export const CCCS_DELIVERABLES = [
  'Developing or improving accessible curriculum and learning materials',
  'Discussing content, formats, and accessibility considerations',
  'Connecting learning goals with the needs of the intended audience',
];
export const OPENCLASSROOMS_DELIVERABLES = [
  'Past mentorship supporting learners studying web development',
  'Project-based learning and feedback',
  'Historical experience only; no current OpenClassrooms partnership or enrollment',
];

const MENTORSHIP_AREAS = [
  {
    id: 'coaching',
    title: COACHING_HEADER,
    description: COACHING_DESC,
    deliverables: COACHING_DELIVERABLES,
    href: '/services/mentorship/coaching',
    linkLabel: 'Explore coaching and workshops',
  },
  {
    id: 'cccs',
    title: CCCS_HEADER,
    description: CCCS_DESC,
    deliverables: CCCS_DELIVERABLES,
    href: '/services/mentorship/cccs',
    linkLabel: 'Explore accessible learning content',
  },
  {
    id: 'openclassrooms',
    title: OPENCLASSROOMS_HEADER,
    description: OPENCLASSROOMS_DESC,
    deliverables: OPENCLASSROOMS_DELIVERABLES,
    href: '/services/mentorship/openclassrooms',
    linkLabel: 'Read about past OpenClassrooms mentorship',
  },
];

const MentorshipPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Row className="breadcrumb-row product-page">
        <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
          <Metadata
            title={MENTORSHIP_META_TITLE}
            description={MENTORSHIP_META_DESC}
            canonical={`${HOME_URL}/services/mentorship`}
            siteName="AccessiTech"
            twitterCreator="@accessiT3ch"
          />
          <Breadcrumb className="breadcrumb-container">
            <Breadcrumb.Item
              href="/"
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                navigate('/');
              }}
            >
              Home
            </Breadcrumb.Item>
            <Breadcrumb.Item
              href="/services"
              onClick={(e: React.MouseEvent) => {
                e.preventDefault();
                navigate('/services');
              }}
            >
              Services
            </Breadcrumb.Item>
            <Breadcrumb.Item active>{MENTORSHIP_HEADER}</Breadcrumb.Item>
          </Breadcrumb>
        </Col>
      </Row>

      <Row className="content-row">
        <main
          id="main"
          aria-label={MENTORSHIP_HEADER}
          className="product-page"
          data-testid="mentorship-hub"
        >
          <Col>
            <Row>
              <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
                <section className="product-overview">
                  <h2>{MENTORSHIP_HEADER}</h2>
                  <p>{MENTORSHIP_INTRO}</p>

                  <Row>
                    {MENTORSHIP_AREAS.map(area => (
                      <Col
                        key={area.id}
                        xs={12}
                        lg={6}
                        className="mentorship-service-card"
                        data-testid={`mentorship-card-${area.id}`}
                      >
                        <div className="service-card-inner">
                          <div>
                            <h3>{area.title}</h3>
                            <p>{area.description}</p>
                            <ul>
                              {area.deliverables.map((d, i) => (
                                <li key={i}>{d}</li>
                              ))}
                            </ul>
                          </div>
                          <Button
                            variant="outline-primary"
                            className="mt-3 w-100 learn-more-btn"
                            onClick={() => navigate(area.href)}
                            data-testid={`mentorship-card-${area.id}-learn-more-btn`}
                          >
                            {area.linkLabel}
                          </Button>
                        </div>
                      </Col>
                    ))}
                  </Row>
                </section>
              </Col>
            </Row>
            <Row className="getStartedRow">
              <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
                <section aria-labelledby="mentorship-contact">
                  <h3 id="mentorship-contact">Let's talk about the work</h3>
                  <p>
                    Hiring for a role or looking for help with a project? I&apos;m open to full-time
                    opportunities and contract work. Tell me what you need, and we can talk about
                    the next step.
                  </p>
                  <p>
                    <Link to="/contact">Get in touch</Link>
                    {' · '}
                    <Link to="/portfolio">Explore my work</Link>
                  </p>
                </section>
              </Col>
            </Row>
          </Col>
        </main>
      </Row>
    </>
  );
};

export default MentorshipPage;
