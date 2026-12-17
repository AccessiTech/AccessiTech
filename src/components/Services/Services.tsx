import { Breadcrumb, Col, Row } from 'react-bootstrap';
import { Link } from 'react-router-dom';

import './Services.scss';
import { SectionHeader } from '../SectionHeader/SectionHeader';

export const CONSULTING_HEADER = 'Accessibility consulting and development';
export const CONSULTING_INTRO =
  "Accessibility work is most useful when it connects people's experiences with decisions a team can act on. I bring accessibility testing, software engineering, quality assurance (QA), and human-centered design (HCD) together to help teams understand barriers and make practical progress.";
export const ASAAPS_HEADER = 'Accessible design and development';
export const ASAAPS_DESC =
  'Consider accessibility in design and implementation, whether you are building a new feature or improving an existing experience. Work can include interfaces, reusable patterns, and collaboration with your team.';
export const AI_INTEGRATION_HEADER = 'AI governance and accessibility';
export const AI_INTEGRATION_DESC =
  'Explore how people, accessibility, and accountability fit into the way your team uses AI tools and builds AI-enabled systems.';
export const QA_HEADER = 'Accessibility testing and QA';
export const QA_DESC =
  'Examine an agreed set of pages, features, or workflows against relevant accessibility requirements. Manual and automated methods can help identify barriers and give your team practical next steps.';

export const MENTORSHIP_HEADER = 'Mentorship and training';
export const MENTORSHIP_INTRO =
  'I support people and teams who want to build accessibility skills through practical discussion, feedback, and resources that connect accessibility to real work.';
export const CCCS_HEADER = 'Accessible learning content';
export const CCCS_DESC =
  'Discuss curriculum and learning-content projects for organizations, educators, and teams that want to consider accessibility in their learning materials.';
export const COACHING_HEADER = 'Coaching and workshops';
export const COACHING_DESC =
  'Talk through a learning goal, project, or team challenge. Depending on the scope, support may include individual coaching, project feedback, or a workshop for a team.';
export const OPENCLASSROOMS_HEADER = 'OpenClassrooms mentorship';
export const OPENCLASSROOMS_DESC =
  'Read about past mentorship experience supporting people learning web development. This is a historical account, not a current OpenClassrooms offering.';

// link should be text end aligned
export const LearnMoreInlineLink = ({ href }: { href: string }) => (
  <Link to={href} className="learn-more-inline-link text-end d-block">
    Learn more <span aria-hidden="true">→</span>
  </Link>
);

const Services = ({ hub = false }: { hub?: boolean }) => {
  return (
    <section id="services-row" data-testid="services">
      <Row className={`services-row consulting ${hub ? 'hub-header-row' : ''}`}>
        <Col sm={12} md={{ span: 8, offset: 2 }}>
          {hub && (
            <Breadcrumb className="breadcrumb-container">
              <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
              <Breadcrumb.Item active>Services</Breadcrumb.Item>
            </Breadcrumb>
          )}
          {hub && (
            <header className="service-section services-intro">
              <h1>Digital accessibility services</h1>
              <p>
                I&apos;m conor kelly, a digital accessibility specialist with a background in
                software engineering and human-centered design. Through AccessiTech, I work with
                people and teams who want to identify barriers, build more accessible digital
                experiences, and strengthen their accessibility practice.
              </p>
              <p className="services-hiring-focus">
                <strong>
                  I&apos;m open to full-time opportunities and contract work. If you&apos;re hiring,
                  I&apos;d be glad to hear about the role.
                </strong>{' '}
                If you need help with a particular project, tell me what you need and we can talk
                about a next step.
              </p>
              <div className="services-actions">
                <Link className="btn btn-lg btn-primary" to="/contact">
                  Get in touch about a role or project
                </Link>
                <Link className="btn btn-lg btn-outline-primary" to="/portfolio">
                  Explore my work
                </Link>
              </div>
            </header>
          )}
          <section className="service-section" aria-labelledby="consulting">
            <SectionHeader id="consulting" title={CONSULTING_HEADER} use="h2" />
            <p>{CONSULTING_INTRO}</p>
            <Row className="service-area-cards">
              <Col key="qa" xs={12} xl={6} className="service-area-card-col">
                <article className="service-area-card">
                  <SectionHeader id="qa" title={QA_HEADER} use="h3" />
                  <p>{QA_DESC}</p>
                  <LearnMoreInlineLink href="/services/consulting/qa" />
                </article>
              </Col>
              <Col key="asaaps" xs={12} xl={6} className="service-area-card-col">
                <article className="service-area-card">
                  <SectionHeader id="asaaps" title={ASAAPS_HEADER} use="h3" />
                  <p>{ASAAPS_DESC}</p>
                  <LearnMoreInlineLink href="/services/consulting/asaaps" />
                </article>
              </Col>
              <Col key="ai-integration" xs={12} xl={6} className="service-area-card-col">
                <article className="service-area-card">
                  <SectionHeader id="ai-integration" title={AI_INTEGRATION_HEADER} use="h3" />
                  <p>{AI_INTEGRATION_DESC}</p>
                  <LearnMoreInlineLink href="/services/consulting/ai-integration" />
                </article>
              </Col>
            </Row>
            <p className="services-actions">
              <Link className="btn btn-lg btn-outline-primary" to="/services/consulting">
                Explore accessibility consulting and development
              </Link>
            </p>
          </section>
        </Col>
      </Row>
      <Row className={`services-row mentorship ${hub ? 'hub-header-row' : ''}`}>
        <Col sm={12} md={{ span: 8, offset: 2 }}>
          <section className="service-section" aria-labelledby="mentorship">
            <SectionHeader id="mentorship" title={MENTORSHIP_HEADER} use="h2" />
            <p>{MENTORSHIP_INTRO}</p>
            <Row className="service-area-cards">
              <Col key="coaching" xs={12} xl={6} className="service-area-card-col">
                <article className="service-area-card">
                  <SectionHeader id="coaching" title={COACHING_HEADER} use="h3" />
                  <p>{COACHING_DESC}</p>
                  <LearnMoreInlineLink href="/services/mentorship/coaching" />
                </article>
              </Col>
              <Col key="cccs" xs={12} xl={6} className="service-area-card-col">
                <article className="service-area-card">
                  <SectionHeader id="cccs" title={CCCS_HEADER} use="h3" />
                  <p>{CCCS_DESC}</p>
                  <LearnMoreInlineLink href="/services/mentorship/cccs" />
                </article>
              </Col>
              {/* <Col key="openclassrooms" xs={12} xl={6} className="service-area-card-col">
                <article className="service-area-card">
                  <SectionHeader id="openclassrooms" title={OPENCLASSROOMS_HEADER} use="h3" />
                  <p>{OPENCLASSROOMS_DESC}</p>
                  <LearnMoreInlineLink href="/services/mentorship/openclassrooms" />
                </article>
              </Col> */}
            </Row>
            {/* should be a CTA button */}
            <p className="services-actions">
              <Link className="btn btn-lg btn-outline-primary" to="/services/mentorship">
                Explore mentorship and training
              </Link>
            </p>
          </section>
        </Col>
      </Row>
    </section>
  );
};

export default Services;
