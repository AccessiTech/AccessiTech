import type { ReactNode } from 'react';
import { Breadcrumb, Col, Row } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import Metadata from '../../components/Metadata/Metadata';
import './ProductsPages.scss';

export interface ProductsPageMetadata {
  title: string;
  description: string;
  canonical: string;
  siteName: string;
  twitterCreator: string;
  image: string;
  imageAlt: string;
}

interface ProductsPageLayoutProps {
  title: string;
  metadata: ProductsPageMetadata;
  children: ReactNode;
}

/** Provides consistent metadata, breadcrumbs, and a single main landmark for Products pages. */
const ProductsPageLayout = ({ title, metadata, children }: ProductsPageLayoutProps) => {
  const navigate = useNavigate();

  return (
    <>
      <Row className="breadcrumb-row product-page">
        <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
          <Metadata {...metadata} />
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
            {title !== 'Products and resources' && (
              <Breadcrumb.Item
                href="/products"
                onClick={(event: React.MouseEvent) => {
                  event.preventDefault();
                  navigate('/products');
                }}
              >
                Products and resources
              </Breadcrumb.Item>
            )}
            <Breadcrumb.Item active>{title}</Breadcrumb.Item>
          </Breadcrumb>
        </Col>
      </Row>
      <Row className="content-row">
        <main id="main" className="product-page products-content-page" aria-label={title}>
          <Col xs={12} sm={{ span: 10, offset: 1 }} lg={{ span: 8, offset: 2 }}>
            {children}
          </Col>
        </main>
      </Row>
    </>
  );
};

export default ProductsPageLayout;
