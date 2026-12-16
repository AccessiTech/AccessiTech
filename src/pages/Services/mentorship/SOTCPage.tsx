import { Breadcrumb, Col, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import Metadata from '../../../components/Metadata/Metadata';
import { HOME_URL } from '../../../settings/strings';

export const SOTC_META_TITLE = 'State of the Code — legacy page | AccessiTech';
export const SOTC_META_DESC =
  'Legacy information page. State of the Code is not currently being promoted as an active program.';

const SOTCPage = () => {
  const navigate = useNavigate();

  return (
    <>
      <Row className="breadcrumb-row product-page">
        <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
          <Metadata
            title={SOTC_META_TITLE}
            description={SOTC_META_DESC}
            canonical={`${HOME_URL}/services/mentorship/sotc`}
            siteName="AccessiTech"
            twitterCreator="@accessiT3ch"
          />
          <Breadcrumb className="breadcrumb-container">
            <Breadcrumb.Item
              href="/"
              onClick={(event: React.MouseEvent) => {
                event.preventDefault();
                navigate('/');
              }}
            >
              Home
            </Breadcrumb.Item>
            <Breadcrumb.Item
              href="/services/mentorship"
              onClick={(event: React.MouseEvent) => {
                event.preventDefault();
                navigate('/services/mentorship');
              }}
            >
              Mentorship and training
            </Breadcrumb.Item>
            <Breadcrumb.Item active>State of the Code (legacy page)</Breadcrumb.Item>
          </Breadcrumb>
        </Col>
      </Row>
      <Row className="content-row">
        <main
          id="main"
          aria-labelledby="sotc-legacy-title"
          className="product-page"
          data-testid="sotc-legacy-page"
        >
          <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
            <section className="product-overview">
              <h1 id="sotc-legacy-title">State of the Code: legacy page</h1>
              <p>
                This page is retained as a neutral legacy reference. State of the Code is not
                currently being promoted, and no launch or participation details are available here.
                There is no signup or interest list on this page.
              </p>
              <p>
                To explore current learning material, visit{' '}
                <Link to="/wcag">the WCAG learning resources</Link>.
              </p>
            </section>
          </Col>
        </main>
      </Row>
    </>
  );
};

export default SOTCPage;
