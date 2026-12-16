import { screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { renderWithProviders } from '../../../../utils/__tests__/renderWithProviders';
import SOTCPage from '../SOTCPage';

describe('SOTCPage legacy route', () => {
  it('retains the route as a neutral legacy page', () => {
    renderWithProviders(<SOTCPage />, { route: '/services/mentorship/sotc' });

    expect(screen.getByTestId('sotc-legacy-page')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'State of the Code: legacy page', level: 1 })
    ).toBeInTheDocument();
    expect(screen.getByText(/not currently being promoted/i)).toBeInTheDocument();
    expect(
      screen.queryByRole('link', { name: /join|sign up|interest list/i })
    ).not.toBeInTheDocument();
  });

  it('links only to current learning resources', () => {
    renderWithProviders(<SOTCPage />, { route: '/services/mentorship/sotc' });
    expect(screen.getByRole('link', { name: 'the WCAG learning resources' })).toHaveAttribute(
      'href',
      '/wcag'
    );
  });
});
