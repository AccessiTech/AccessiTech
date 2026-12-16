import { Link } from 'react-router-dom';
import ProductsPageLayout from './ProductsPageLayout';
import metadata from './cccs-meta';

const CCCs = () => (
  <ProductsPageLayout title="Accessible curriculum and content" metadata={metadata}>
    <header>
      <h1>Accessible curriculum and content</h1>
      <p>
        Learning materials work best when their intended audience can access and use them. I can
        discuss curriculum and content projects for educators, organizations, and teams who want to
        consider accessibility as part of the work.
      </p>
    </header>
    <section aria-labelledby="what-we-can-discuss-heading">
      <h2 id="what-we-can-discuss-heading">What we can discuss</h2>
      <ul>
        <li>The people you want to reach and the learning goals you have in mind.</li>
        <li>New or existing learning materials and the formats they use.</li>
        <li>Accessibility considerations, review needs, and practical next steps.</li>
        <li>The scope and deliverables appropriate to your project.</li>
      </ul>
      <p>
        For self-directed reading, explore the <Link to="/wcag">WCAG learning resources</Link>. For
        learning support, see <Link to="/services/mentorship">mentorship and training</Link>.
      </p>
      <p className="products-primary-cta">
        <Link to="/contact" className="btn btn-primary">
          Discuss a content project
        </Link>
      </p>
    </section>
  </ProductsPageLayout>
);

export default CCCs;
