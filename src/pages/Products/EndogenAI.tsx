import { Link } from 'react-router-dom';
import ProductsPageLayout from './ProductsPageLayout';
import metadata from './endogenai-meta';

const EndogenAI = () => (
  <ProductsPageLayout title="EndogenAI" metadata={metadata}>
    <header>
      <h1>EndogenAI</h1>
      <p>
        EndogenAI is an open-source project exploring how teams can express working principles and
        governance practices in AI-assisted workflows. It is related to my interests in accessible
        technology, accountable systems, and the people affected by technical decisions.
      </p>
    </header>
    <section aria-labelledby="why-endogenai-matters-heading">
      <h2 id="why-endogenai-matters-heading">Why it matters</h2>
      <p>
        AI-assisted work raises questions about tool access, decisions, documentation, and human
        oversight. Clearer practices can help a team examine those questions, but tools and written
        rules do not eliminate risk or replace human judgment.
      </p>
    </section>
    <section aria-labelledby="explore-endogenai-heading">
      <h2 id="explore-endogenai-heading">Explore the project</h2>
      <p>
        Review the <a href="https://github.com/EndogenAI">EndogenAI GitHub organization</a> for
        current repositories, documentation, licenses, and project status. To discuss how
        accessibility or governance relates to your own work,{' '}
        <Link to="/contact">get in touch</Link>.
      </p>
    </section>
  </ProductsPageLayout>
);

export default EndogenAI;
