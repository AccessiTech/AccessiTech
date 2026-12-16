import { screen } from '@testing-library/react';
import { renderWithProviders } from '../../../utils/__tests__/renderWithProviders';
import { axe, toHaveNoViolations } from 'jest-axe';
import Services from '../Services';
import {
  CONSULTING_HEADER,
  QA_HEADER,
  ASAAPS_HEADER,
  AI_INTEGRATION_HEADER,
  MENTORSHIP_HEADER,
  OPENCLASSROOMS_HEADER,
  COACHING_HEADER,
  CCCS_HEADER,
} from '../Services';

expect.extend(toHaveNoViolations);

describe('Services', () => {
  it('renders the service hub heading and consulting overview', () => {
    renderWithProviders(<Services hub />);
    expect(document.getElementById('services-row')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: CONSULTING_HEADER, level: 2 })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Digital accessibility services', level: 1 })
    ).toBeInTheDocument();
  });

  it('renders consulting offers in the proposed priority order', () => {
    renderWithProviders(<Services hub />);
    expect(screen.getByRole('heading', { name: CONSULTING_HEADER, level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: QA_HEADER, level: 3 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: ASAAPS_HEADER, level: 3 })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: AI_INTEGRATION_HEADER, level: 3 })
    ).toBeInTheDocument();
  });

  it('renders mentoring, learning content, and historical experience without promoting SOTC', () => {
    renderWithProviders(<Services hub />);
    expect(screen.getByRole('heading', { name: MENTORSHIP_HEADER, level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: COACHING_HEADER, level: 3 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: CCCS_HEADER, level: 3 })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: OPENCLASSROOMS_HEADER, level: 3 })
    ).toBeInTheDocument();
    expect(screen.queryByText(/State of the Code/i)).not.toBeInTheDocument();
  });

  it('puts hiring and project contact first, with descriptive links', () => {
    renderWithProviders(<Services hub />);
    expect(
      screen.getByText(/open to full-time opportunities and contract work/i)
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: /get in touch about a role or project/i })
    ).toHaveAttribute('href', '/contact');
    expect(screen.getByRole('link', { name: 'Explore my work' })).toHaveAttribute(
      'href',
      '/portfolio'
    );
  });

  it('has no basic accessibility violations', async () => {
    const { container } = renderWithProviders(<Services hub />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
