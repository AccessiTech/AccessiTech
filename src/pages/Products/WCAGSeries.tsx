import { Link } from 'react-router-dom';
import ProductsPageLayout from './ProductsPageLayout';
import metadata from './wcag-series-meta';

const WCAGSeries = () => (
  <ProductsPageLayout title="WCAG learning resources" metadata={metadata}>
    <header>
      <h1>WCAG learning resources</h1>
      <p>
        The Web Content Accessibility Guidelines (WCAG) provide a shared foundation for making web
        content more accessible. AccessiTech&apos;s WCAG collection explores guidelines and
        accessibility topics for designers, developers, testers, and anyone learning how digital
        experiences can create barriers.
      </p>
    </header>
    <section aria-labelledby="how-to-use-heading">
      <h2 id="how-to-use-heading">How to use the collection</h2>
      <p>
        Start with a topic relevant to your work, or browse the collection to build familiarity over
        time. These resources support learning; they do not replace the{' '}
        <a href="https://www.w3.org/TR/WCAG22/">official WCAG standard</a> or an evaluation of your
        particular product.
      </p>
      <p>
        <Link to="/wcag">Browse WCAG resources</Link>
        {' · '}
        <Link to="/services/consulting/qa">Discuss accessibility testing</Link>
      </p>
    </section>
  </ProductsPageLayout>
);

export default WCAGSeries;
