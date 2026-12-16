import { screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { renderWithProviders } from '../../../utils/__tests__/renderWithProviders';
import EndogenAI from '../EndogenAI';
import metadata from '../endogenai-meta';

vi.mock('../../../components/Metadata/Metadata', () => ({
  __esModule: true,
  default: ({ title, description }: { title: string; description: string }) => (
    <div data-testid="metadata" data-title={title} data-description={description} />
  ),
}));

describe('EndogenAI page', () => {
  it('renders measured project information and an exploratory link', () => {
    renderWithProviders(<EndogenAI />, { route: '/products/endogenai' });

    expect(screen.getByRole('heading', { level: 1, name: 'EndogenAI' })).toBeVisible();
    expect(
      screen.getByText(/open-source project exploring how teams can express working principles/i)
    ).toBeVisible();
    expect(screen.getByRole('heading', { level: 2, name: 'Why it matters' })).toBeVisible();
    expect(screen.getByRole('heading', { level: 2, name: 'Explore the project' })).toBeVisible();
    expect(screen.getByRole('link', { name: 'EndogenAI GitHub organization' })).toHaveAttribute(
      'href',
      'https://github.com/EndogenAI'
    );
    expect(screen.getByRole('link', { name: 'get in touch' })).toHaveAttribute('href', '/contact');
    expect(screen.getByTestId('metadata')).toHaveAttribute('data-title', metadata.title);
    expect(screen.getByTestId('metadata')).toHaveAttribute(
      'data-description',
      metadata.description
    );
  });

  it('does not render unverified legacy research claims', () => {
    renderWithProviders(<EndogenAI />, { route: '/products/endogenai' });

    expect(screen.queryByText(/CMA|Moltbook|13 runtime governance tools/i)).not.toBeInTheDocument();
    expect(screen.getByTestId('metadata')).toBeInTheDocument();
  });
});
