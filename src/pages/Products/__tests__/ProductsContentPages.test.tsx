import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../utils/__tests__/renderWithProviders';
import CCCs from '../CCCs';
import OSSASaaPs from '../OSSASaaPs';
import WCAGSeries from '../WCAGSeries';
import cccsMetadata from '../cccs-meta';
import ossMetadata from '../oss-asaaps-meta';
import wcagMetadata from '../wcag-series-meta';

vi.mock('../../../components/Metadata/Metadata', () => ({
  __esModule: true,
  default: ({ title, description }: { title: string; description: string }) => (
    <div data-testid="metadata" data-title={title} data-description={description} />
  ),
}));

describe('Products content pages', () => {
  it('renders WCAG learning guidance and its genuine references', () => {
    renderWithProviders(<WCAGSeries />, { route: '/products/wcag-series' });

    expect(
      screen.getByRole('heading', { level: 1, name: 'WCAG learning resources' })
    ).toBeVisible();
    expect(screen.getByRole('link', { name: 'official WCAG standard' })).toHaveAttribute(
      'href',
      'https://www.w3.org/TR/WCAG22/'
    );
    expect(screen.getByRole('link', { name: 'Discuss accessibility testing' })).toHaveAttribute(
      'href',
      '/services/consulting/qa'
    );
    expect(screen.getByTestId('metadata')).toHaveAttribute('data-title', wcagMetadata.title);
    expect(screen.getByTestId('metadata')).toHaveAttribute(
      'data-description',
      wcagMetadata.description
    );
  });

  it('describes open-source project status without making blanket claims', () => {
    renderWithProviders(<OSSASaaPs />, { route: '/products/oss-asaaps' });

    expect(screen.getByRole('heading', { level: 1, name: 'Open-source projects' })).toBeVisible();
    expect(screen.getByText(/Each project has its own scope, maturity/i)).toBeVisible();
    expect(screen.getByRole('link', { name: 'AccessiTech GitHub organization' })).toHaveAttribute(
      'href',
      'https://github.com/AccessiTech'
    );
    expect(screen.getByTestId('metadata')).toHaveAttribute('data-title', ossMetadata.title);
    expect(screen.getByTestId('metadata')).toHaveAttribute(
      'data-description',
      ossMetadata.description
    );
  });

  it('makes project discussion the primary action and keeps copy conditional', () => {
    renderWithProviders(<CCCs />, { route: '/products/cccs' });

    expect(
      screen.getByRole('heading', { level: 1, name: 'Accessible curriculum and content' })
    ).toBeVisible();
    expect(screen.getByText(/I can discuss curriculum and content projects/i)).toBeVisible();
    expect(screen.getByRole('link', { name: 'Discuss a content project' })).toHaveAttribute(
      'href',
      '/contact'
    );
    expect(screen.getByTestId('metadata')).toHaveAttribute('data-title', cccsMetadata.title);
    expect(screen.getByTestId('metadata')).toHaveAttribute(
      'data-description',
      cccsMetadata.description
    );
  });
});
