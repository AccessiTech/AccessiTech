import { Link, useNavigate } from 'react-router-dom';
import CalendlyButton from '../CalendlyButton/CalendlyButton';
import { Button, Col, Row } from 'react-bootstrap';
import './getStartedSection.scss';

interface GetStartedSectionProps {
  page: string;
  inquiryParam?: string;
  leftParagraph?: string;
  rightParagraph?: string;
  leftButtonLabel?: string;
  rightButtonLabel?: string;
}

const DEFAULT_LEFT_PARAGRAPH = 'Prefer to talk directly? You can schedule a call.';

const DEFAULT_RIGHT_PARAGRAPH =
  "Hiring for a role or looking for help with a project? I'm open to full-time opportunities and contract work. Tell me what you need, and we can talk about the next step.";

const DEFAULT_LEFT_BUTTON = 'Schedule a call';
const DEFAULT_RIGHT_BUTTON = 'Get in touch';

const GetStartedSection: React.FC<GetStartedSectionProps> = ({
  page,
  inquiryParam = page,
  leftParagraph = DEFAULT_LEFT_PARAGRAPH,
  rightParagraph = DEFAULT_RIGHT_PARAGRAPH,
  leftButtonLabel = DEFAULT_LEFT_BUTTON,
  rightButtonLabel = DEFAULT_RIGHT_BUTTON,
}) => {
  const navigate = useNavigate();

  return (
    <section className={`product-next-steps ${page}`}>
      <h3 className="w-100">Let&apos;s talk about the work</h3>
      <Row>
        <Col className="mt-4 mt-md-0">
          <p>{rightParagraph}</p>
          <Button
            className="w-100"
            onClick={() => navigate(`/contact?inquiry=${inquiryParam}`)}
            data-testid={`${page}-hub-message-btn`}
          >
            {rightButtonLabel}
          </Button>
        </Col>
        <Col className="mt-4 mt-md-0">
          <p>{leftParagraph}</p>
          <CalendlyButton label={leftButtonLabel} className="mb-4 w-100" />
        </Col>
      </Row>
      <p>
        <Link to="/portfolio">Explore my work</Link>
      </p>
    </section>
  );
};

export default GetStartedSection;
