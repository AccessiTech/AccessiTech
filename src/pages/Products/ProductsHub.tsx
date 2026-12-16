import { Link } from 'react-router-dom';
import ProductsPageLayout from './ProductsPageLayout';
import metadata from './meta';

const ProductsHub = () => (
  <ProductsPageLayout title="Products and resources" metadata={metadata}>
    <header>
      <h1>Products and resources</h1>
      <p>
        AccessiTech is a home for resources and projects I share with the accessibility and
        developer communities. Explore practical learning material, open-source work, and writing
        about accessible technology.
      </p>
      <p className="products-primary-cta">
        I&apos;m open to full-time opportunities and contract work. Hiring for a role or looking for
        help with a project? <Link to="/contact">Get in touch</Link>.
      </p>
    </header>

    <section className="products-hub-section" aria-labelledby="wcag-resources-heading">
      <h2 id="wcag-resources-heading">WCAG learning resources</h2>
      <p>
        Explore articles about the Web Content Accessibility Guidelines (WCAG), with explanations
        for people designing, building, and testing digital experiences.
      </p>
      <p>
        <Link to="/wcag">Browse WCAG resources</Link>
        {' · '}
        <Link to="/products/wcag-series">About the series</Link>
      </p>
    </section>

    <section className="products-hub-section" aria-labelledby="open-source-heading">
      <h2 id="open-source-heading">Open-source projects</h2>
      <p>
        Explore publicly shared code and related work. Projects differ in purpose and maturity, so
        check each repository for its documentation, license, and current status.
      </p>
      <p>
        <Link to="/products/oss-asaaps">Explore open-source work</Link>
      </p>
    </section>

    <section className="products-hub-section" aria-labelledby="endogenai-heading">
      <h2 id="endogenai-heading">EndogenAI</h2>
      <p>
        Learn about an open-source project exploring governance in AI-assisted workflows and its
        relationship to my work.
      </p>
      <p>
        <Link to="/products/endogenai">Explore EndogenAI</Link>
      </p>
    </section>

    <section className="products-hub-section" aria-labelledby="accessible-learning-heading">
      <h2 id="accessible-learning-heading">Accessible learning content</h2>
      <p>
        Looking for help with curriculum or learning materials? Explore project-based content work
        and discuss the needs of your audience.
      </p>
      <p>
        <Link to="/products/cccs">Explore curriculum and content</Link>
      </p>
    </section>

    <section className="products-hub-section" aria-labelledby="articles-heading">
      <h2 id="articles-heading">Articles</h2>
      <p>Read more about accessibility, technology, and the ideas behind my work.</p>
      <p>
        <Link to="/blog">Read the blog</Link>
      </p>
    </section>

    <p>
      <Link to="/portfolio">Explore my work</Link>
      {' · '}
      <Link to="/contact">Get in touch</Link>
    </p>
  </ProductsPageLayout>
);

export default ProductsHub;
