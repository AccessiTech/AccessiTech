import { Row, Col, Breadcrumb } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import Metadata from '../../components/Metadata/Metadata';
import metadata from './meta';
import './About.scss';

export const ABOUT_META_TITLE = metadata.title;
export const ABOUT_META_DESC = metadata.description;

const About = () => (
  <>
    <Row className="breadcrumb-row">
      <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
        <Metadata {...metadata} />
        <Breadcrumb className="breadcrumb-container">
          <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
          <Breadcrumb.Item active>About</Breadcrumb.Item>
        </Breadcrumb>
      </Col>
    </Row>
    <Row className="content-row">
      <main id="main" aria-label="About conor" className="about-page">
        <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
          <h2>About conor</h2>
          <p>
            I&apos;m conor kelly, a digital accessibility specialist, software engineer, and
            human-centered designer. I help teams identify barriers, build accessible digital
            experiences, and make technology work better for the people who use it.
          </p>
          <p>
            My work has taken me across news, humanitarian data, education, and nonprofit
            organizations. I&apos;ve worked on web interfaces and data visualization, collaborated
            on research and prototypes, and helped teams improve the accessibility of their
            products. Those experiences taught me to bring design, engineering, and the people
            affected by a decision into the same conversation.
          </p>
          <section className="about-section">
            <h3>Why accessibility matters to me</h3>
            <p>
              I was diagnosed with Psoriatic Arthritis in my early 20s. A flare in 2020 made
              sustained keyboard use painful and changed how I experienced the tools I relied on for
              work. It deepened my commitment to accessibility—not only for people using technology,
              but also for disabled designers and developers who build it.
            </p>
            <p>
              I believe accessibility is part of how we make better decisions throughout a project:
              listening to people, testing what we build, and addressing barriers together. My own
              experience informs that work, while collaboration with people with different
              experiences keeps it grounded.
            </p>
          </section>
          <section className="about-section">
            <h3>AccessiTech and the work ahead</h3>
            <p>
              AccessiTech is my business and a home for the resources and projects I share with the
              accessibility and developer communities. Through it, I take on consulting and contract
              work and share what I&apos;m learning. I&apos;m also interested in AI governance and
              how AI can support accessibility.
            </p>
            <p>
              I&apos;m open to full-time opportunities and contract work. Whether you&apos;re hiring
              for a role or looking for help with a project, I&apos;d love to hear what you need.
            </p>
            <p>
              <Link to="/portfolio">Explore my work</Link> · <Link to="/contact">Get in touch</Link>
            </p>
          </section>
        </Col>
      </main>
    </Row>
  </>
);

export default About;
