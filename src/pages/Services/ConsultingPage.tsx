import { useNavigate } from 'react-router-dom';
import { Breadcrumb, Button, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Metadata from '../../components/Metadata/Metadata';
import { HOME_URL } from '../../settings/strings';
import {
  CONSULTING_HEADER,
  CONSULTING_INTRO,
  ASAAPS_HEADER,
  ASAAPS_DESC,
  AI_INTEGRATION_HEADER,
  AI_INTEGRATION_DESC,
  QA_HEADER,
  QA_DESC,
} from '../../components/Services/Services';

export const CONSULTING_META_TITLE = 'Accessibility Consulting & Development | AccessiTech';
export const CONSULTING_META_DESC =
  'Explore accessibility testing, inclusive software design and development, and AI governance work with conor kelly.';

export const ASAAPS_DELIVERABLES = [
  'Reviewing an interface or design for accessibility considerations',
  'Developing or improving web interfaces and reusable components',
  'Addressing identified accessibility barriers in an agreed scope',
  'Collaborating with your team and documenting relevant decisions',
];
export const AI_INTEGRATION_DELIVERABLES = [
  'Considering how AI-enabled workflows affect people',
  'Clarifying accountability, decision-making, and human review',
  'Reviewing accessibility in AI-related interfaces and content',
  'Exploring relevant open-source work such as EndogenAI',
];
export const QA_DELIVERABLES = [
  'Reviewing an agreed set of pages, components, or user journeys',
  'Manual keyboard and assistive-technology checks within scope',
  'Using automated checks alongside manual testing where useful',
  'Documenting barriers and practical next steps for your team',
];

const CONSULTING_AREAS = [
  {
    id: 'qa',
    title: QA_HEADER,
    description: QA_DESC,
    deliverables: QA_DELIVERABLES,
    href: '/services/consulting/qa',
    linkLabel: 'Explore accessibility testing',
  },
  {
    id: 'asaaps',
    title: ASAAPS_HEADER,
    description: ASAAPS_DESC,
    deliverables: ASAAPS_DELIVERABLES,
    href: '/services/consulting/asaaps',
    linkLabel: 'Explore accessible design and development',
  },
  {
    id: 'ai-integration',
    title: AI_INTEGRATION_HEADER,
    description: AI_INTEGRATION_DESC,
    deliverables: AI_INTEGRATION_DELIVERABLES,
    href: '/services/consulting/ai-integration',
    linkLabel: 'Explore AI governance and accessibility',
  },
];

const ConsultingPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Row className="breadcrumb-row product-page">
        <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
          <Metadata
            title={CONSULTING_META_TITLE}
            description={CONSULTING_META_DESC}
            canonical={`${HOME_URL}/services/consulting`}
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
            <Breadcrumb.Item active>{CONSULTING_HEADER}</Breadcrumb.Item>
          </Breadcrumb>
        </Col>
      </Row>

      <Row className="content-row">
        <main
          id="main"
          aria-label={CONSULTING_HEADER}
          className="product-page"
          data-testid="consulting-hub"
        >
          <Col>
            <Row>
              <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
                <section className="product-overview">
                  <h2>{CONSULTING_HEADER}</h2>
                  <p>{CONSULTING_INTRO}</p>

                  <Row>
                    {CONSULTING_AREAS.map(area => (
                      <Col
                        key={area.id}
                        xs={12}
                        lg={4}
                        className="consulting-service-card"
                        data-testid={`consulting-card-${area.id}`}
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
                            data-testid={`consulting-card-${area.id}-learn-more-btn`}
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
                <section aria-labelledby="consulting-contact">
                  <h3 id="consulting-contact">Let's talk about the work</h3>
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

export default ConsultingPage;
