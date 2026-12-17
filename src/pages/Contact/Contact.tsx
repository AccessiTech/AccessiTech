import { Row, Col, Breadcrumb } from 'react-bootstrap';
import Metadata from '../../components/Metadata/Metadata';
import ContactForm from '../../components/ContactForm/ContactForm';
import CalendlyButton from '../../components/CalendlyButton/CalendlyButton';
import metadata from './meta';

export const CONTACT_META_TITLE = metadata.title;
export const CONTACT_META_DESC = metadata.description;
export const CONTACT_HEADING = 'Get in Touch';
export const CONTACT_INTRO =
  "Hiring for a role or looking for help with a project? I'm open to full-time opportunities and contract work. Email me, use the form below, or schedule a call.";
export const CONTACT_CALENDLY_LABEL = 'Prefer to schedule directly? Book a call.';

export const Contact = () => {
  return (
    <>
      <Row className="content-row">
        <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
          <Metadata {...metadata} />
          <main id="main" className="contact-page" aria-label="Contact AccessiTech">
            <Breadcrumb className="breadcrumb-container">
              <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
              <Breadcrumb.Item active>Contact</Breadcrumb.Item>
            </Breadcrumb>

            <h2>{CONTACT_HEADING}</h2>
            <p>{CONTACT_INTRO}</p>
            <p>
              Email <a href="mailto:conor@accessi.tech">conor@accessi.tech</a>.
            </p>

            <CalendlyButton
              label={CONTACT_CALENDLY_LABEL}
              className="mb-4 btn btn-primary btn-lg"
            />

            <ContactForm />
          </main>
        </Col>
      </Row>
    </>
  );
};

export default Contact;
