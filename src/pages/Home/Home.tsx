import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
// import SplashSocials from '../../components/SplashSocials/SplashSocials';
// import { SPLASH_BG } from '../../settings/strings';
import Services from '../../components/Services/Services';
import './Home.scss';
import { Button, ButtonGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Metadata from '../../components/Metadata/Metadata';
import metadata from '../../App/meta';

import {
  PURPOSE_PIC_SIZES,
  PURPOSE_PIC_SRCSET,
  PURPOSE_PIC_URL_1024,
} from '../../settings/settings';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import GetStartedSection from '../../components/GetStartedSection/GetStartedSection';
export const CLICK_TO_COPY = 'click to copy link';

const splashRowStyle = {
  // backgroundImage: SPLASH_BG,
};

export const APP_ROOT = 'App Root';
export const SKIP_TO_MAIN_CONTENT = 'Skip to main content';
export const ABOUT_ACCESSITECH = 'About AccessiTech';
export const COPY_SUCCESS_MESSAGE = 'Copied!';
export const COPY_FAIL_MESSAGE = 'Unable to copy to clipboard';
export const PURPOSE_PIC_ALT = 'Conor looking into the camera and smiling';

// Tagline
export const PRETAGLINE = 'conor kelly | Digital Accessibility & Software Engineering';
export const TAGLINE =
  'Built disabled, not despite it — accessible consulting and development, from websites to AI systems';

// WHY
export const WHY_HEADER = 'Accessibility in practice';
export const WHY_P1 = `I'm conor, a digital accessibility specialist with a background in software engineering and human-centered design. I help teams identify barriers, build accessible digital experiences, and make technology work better for the people who use it.`;
export const WHY_P2 = ``;
export const WHY_P3 = ``;

// CTA
export const CTA_HEADER = "Let's work together";
export const CTA_P1 = `I'm open to full-time opportunities and contract work. Hiring for a role or looking for help with a project? I'd love to hear what you need.`;
export const CTA_P2 = `Explore my work or get in touch to talk about what your team needs.`;

// WHO
export const WHO_HEADER = 'About conor and AccessiTech';
export const WHO_P1 = `AccessiTech is my business and a home for the resources and projects I share with the accessibility and developer communities.`;
export const WHO_P2 = ``;
export const WHO_P3 = ``;

// Backwards-compat export (used in existing tests)
export const VISION_P3 = `${WHO_P1} ${WHY_P1}`;

// PRODUCTS
export const PRODUCTS_HEADER = 'Products and resources';
export const PRODUCTS_OVERVIEW_P1 = `AccessiTech is a home for resources and projects I share with the accessibility and developer communities. Explore practical learning material, open-source work, and writing about accessible technology.`;
export const PRODUCTS_OVERVIEW_P2 = `Explore WCAG learning resources, open-source projects, and articles about accessible technology.`;
export const PRODUCTS_OVERVIEW_P3 = `For project-based support, explore my services or get in touch.`;

export const WCAG_SERIES_TITLE = 'WCAG Series';
export const WCAG_SERIES_DESC = 'Explore articles about WCAG and accessible digital experiences.';
export const OSS_TITLE = 'Open-source projects';
export const OSS_DESC =
  'Explore publicly shared projects related to accessibility, software development, and AI-assisted workflows.';
export const CCCS_TITLE = 'Curriculum & Content Creation';
export const CCCS_DESC = 'Discuss accessible curriculum and learning materials for your audience.';
export const BLOG_TITLE = 'Blog';
export const BLOG_DESC =
  'Thought leadership on accessibility, AI governance, disability justice, founder journey reflections, and case studies.';

// CONTACT
export const CONTACT_HEADER = 'Get in touch';
export const CONTACT_P1 = `Prefer to talk directly? You can schedule a call.`;
export const CONTACT_P2 =
  "Hiring for a role or looking for help with a project? I'm open to full-time opportunities and contract work. Tell me what you need, and we can talk about the next step.";

export const Home = () => {
  const navigate = useNavigate();
  return (
    <>
      {/* Tagline */}
      <Row className="splash-row" style={splashRowStyle}>
        <Col xs={12} md={{ span: 8, offset: 2 }}>
          <Metadata {...metadata} />
          <h2>{PRETAGLINE}</h2>
          <span>{TAGLINE}</span>
          {/* <SplashSocials /> */}
        </Col>
      </Row>

      <main id="main" aria-label={ABOUT_ACCESSITECH}>
        {/* WHY */}
        <Row className="why-row">
          <Col xs={12} md={{ span: 5, offset: 2 }}>
            <SectionHeader
              title={WHY_HEADER}
              id="why"
              use="h2"
              linkTitle={CLICK_TO_COPY}
              successText={COPY_SUCCESS_MESSAGE}
              failText={COPY_FAIL_MESSAGE}
            />
            <p>{WHY_P1}</p>
            <SectionHeader
              title={WHO_HEADER}
              id="who"
              use="h3"
              linkTitle={CLICK_TO_COPY}
              successText={COPY_SUCCESS_MESSAGE}
              failText={COPY_FAIL_MESSAGE}
            />
            <p>{WHO_P1}</p>
          </Col>
          <Col
            className="purpose-image"
            xs={{ span: 8, offset: 2 }}
            md={{ span: 3, offset: 0 }}
            aria-label="image"
          >
            <img
              srcSet={PURPOSE_PIC_SRCSET}
              sizes={PURPOSE_PIC_SIZES}
              src={PURPOSE_PIC_URL_1024}
              // width="1024" // this fixes the lighthouse score but,
              className="purpose-picture"
              alt={PURPOSE_PIC_ALT}
              title={PURPOSE_PIC_ALT}
            />
          </Col>
          {/* <div className="who-ctas">
              <Button
                data-testid="who-about-btn"
                variant="outline-primary"
                onClick={() => navigate('/about')}
              >
                Learn more about my story
              </Button>
              <Button
                data-testid="who-contact-btn"
                variant="outline-primary"
                onClick={() => navigate('/contact')}
              >
                Schedule a consultation
              </Button>
            </div> */}
        </Row>
        {/* WHO
        <Row className="who-row">
        </Row> */}

        {/* CTA */}
        <section id="cta-section">
          <Row className="cta-header-row">
            <Col
              xs={12}
              md={{ span: 8, offset: 2 }}
              lg={{ span: 6, offset: 3 }}
              xl={{ span: 4, offset: 4 }}
              className="text-center"
            >
              <SectionHeader
                title={CTA_HEADER}
                id="cta"
                use="h2"
                linkTitle={CLICK_TO_COPY}
                successText={COPY_SUCCESS_MESSAGE}
                failText={COPY_FAIL_MESSAGE}
              />
              <p>{CTA_P1}</p>
              <ButtonGroup className="w-100">
                <Button
                  className="btn btn-primary btn-lg w-100"
                  onClick={() => navigate('/contact')}
                >
                  Get in touch
                </Button>
                <Button
                  className="btn btn-primary btn-lg w-100"
                  onClick={() => navigate('/portfolio')}
                >
                  Explore my work
                </Button>
              </ButtonGroup>
            </Col>
          </Row>
        </section>

        {/* SERVICES */}
        <Services />

        {/* PRODUCTS OVERVIEW */}
        <section id="products-section">
          <Row className="products-overview-row">
            <Col xs={12} md={{ span: 8, offset: 2 }}>
              <SectionHeader
                title={PRODUCTS_HEADER}
                id="products"
                use="h2"
                linkTitle={CLICK_TO_COPY}
                successText={COPY_SUCCESS_MESSAGE}
                failText={COPY_FAIL_MESSAGE}
              />
              <p>{PRODUCTS_OVERVIEW_P1}</p>
              {/* <p>{PRODUCTS_OVERVIEW_P2}</p>
            <p>{PRODUCTS_OVERVIEW_P3}</p> */}
            </Col>
          </Row>
        </section>

        {/* PRODUCT CARDS */}
        <Row className="products-row">
          <Col xs={12} md={{ span: 4, offset: 2 }} className="product-card">
            <h3>{WCAG_SERIES_TITLE}</h3>
            <p>{WCAG_SERIES_DESC}</p>
            <Button
              data-testid="product-card-btn-wcag"
              variant="outline-primary"
              onClick={() => navigate('/products/wcag-series')}
            >
              Learn more
            </Button>
          </Col>
          <Col xs={12} md={{ span: 4 }} className="product-card mt-5 mt-md-0">
            <h3>{OSS_TITLE}</h3>
            <p>{OSS_DESC}</p>
            <Button
              data-testid="product-card-btn-oss"
              variant="outline-primary"
              onClick={() => navigate('/products/oss-asaaps')}
            >
              Learn more
            </Button>
          </Col>
          {/* <Col xs={12} md={{ span: 4, offset: 2 }} className="product-card mt-5 mt-md-0">
            <h3>{CCCS_TITLE}</h3>
            <p>{CCCS_DESC}</p>
            <Button
              data-testid="product-card-btn-cccs"
              variant="outline-primary"
              onClick={() => navigate('/products/cccs')}
            >
              Learn more
            </Button>
          </Col> */}
        </Row>

        {/* EXPLORE ALL PRODUCTS */}
        {/* <Row className="products-explore-row">
          <Col xs={12} className="text-center">
            <Button
              data-testid="explore-products-btn"
              variant="secondary"
              size="lg"
              onClick={() => navigate('/products')}
            >
              Explore all products
            </Button>
          </Col>
        </Row> */}

        {/* CONTACT */}
        <Row className="contact-row getStartedRow">
          <Col xs={12} md={{ span: 8, offset: 2 }} className="text-center">
            <GetStartedSection page="home" leftParagraph={CONTACT_P1} rightParagraph={CONTACT_P2} />
          </Col>
        </Row>
      </main>
    </>
  );
};

export default Home;
