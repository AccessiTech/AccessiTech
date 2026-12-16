import { Link } from 'react-router-dom';
import ProductsPageLayout from './ProductsPageLayout';
import metadata from './oss-asaaps-meta';

const OSSASaaPs = () => (
  <ProductsPageLayout title="Open-source projects" metadata={metadata}>
    <header>
      <h1>Open-source projects</h1>
      <p>
        Open-source work gives people an opportunity to inspect, use, and contribute to shared tools
        and ideas. I use this space to share projects related to accessibility, software
        development, and AI-assisted workflows.
      </p>
    </header>
    <section aria-labelledby="explore-projects-heading">
      <h2 id="explore-projects-heading">Explore the work</h2>
      <p>
        Visit the <a href="https://github.com/AccessiTech">AccessiTech GitHub organization</a> to
        see available repositories and their current documentation. Each project has its own scope,
        maturity, contribution process, and license; check the repository before relying on or
        reusing it.
      </p>
      <p>
        <Link to="/products/endogenai">Explore EndogenAI</Link>
        {' · '}
        <Link to="/portfolio">See project work</Link>
      </p>
    </section>
  </ProductsPageLayout>
);

export default OSSASaaPs;
