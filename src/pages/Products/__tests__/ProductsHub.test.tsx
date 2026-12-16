import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../utils/__tests__/renderWithProviders';
import ProductsHub from '../ProductsHub';
import metadata from '../meta';

vi.mock('../../../components/Metadata/Metadata', () => ({
  __esModule: true,
  default: ({ title, description }: { title: string; description: string }) => (
    <div data-testid="metadata" data-title={title} data-description={description} />
  ),
}));

describe('ProductsHub page', () => {
  it('renders the approved heading, hiring-first CTA, and resource sections', () => {
    renderWithProviders(<ProductsHub />, { route: '/products' });

    expect(screen.getByRole('heading', { level: 1, name: 'Products and resources' })).toBeVisible();
    expect(screen.getByText(/open to full-time opportunities and contract work/i)).toBeVisible();
    expect(screen.getAllByRole('link', { name: 'Get in touch' })[0]).toHaveAttribute(
      'href',
      '/contact'
    );
    for (const section of [
      'WCAG learning resources',
      'Open-source projects',
      'EndogenAI',
      'Accessible learning content',
      'Articles',
    ]) {
      expect(screen.getByRole('heading', { level: 2, name: section })).toBeVisible();
    }
  });

  it('preserves the intended routes with descriptive links', () => {
    renderWithProviders(<ProductsHub />, { route: '/products' });

    expect(screen.getByRole('link', { name: 'Browse WCAG resources' })).toHaveAttribute(
      'href',
      '/wcag'
    );
    expect(screen.getByRole('link', { name: 'Explore open-source work' })).toHaveAttribute(
      'href',
      '/products/oss-asaaps'
    );
    expect(screen.getByRole('link', { name: 'Explore EndogenAI' })).toHaveAttribute(
      'href',
      '/products/endogenai'
    );
    expect(screen.getByRole('link', { name: 'Explore curriculum and content' })).toHaveAttribute(
      'href',
      '/products/cccs'
    );
    expect(screen.getByRole('link', { name: 'Read the blog' })).toHaveAttribute('href', '/blog');
  });

  it('uses the same title and description as static metadata', () => {
    renderWithProviders(<ProductsHub />, { route: '/products' });
    const meta = screen.getByTestId('metadata');

    expect(meta).toHaveAttribute('data-title', metadata.title);
    expect(meta).toHaveAttribute('data-description', metadata.description);
  });
});
