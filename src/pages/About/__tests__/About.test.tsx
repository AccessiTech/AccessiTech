import { screen } from '@testing-library/react';
import { axe, toHaveNoViolations } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import { renderWithProviders } from '../../../utils/__tests__/renderWithProviders';
import About from '../About';

expect.extend(toHaveNoViolations);

describe('About', () => {
  it('presents the approved practitioner-first story and availability', () => {
    renderWithProviders(<About />, { route: '/about' });
    expect(screen.getByRole('main', { name: 'About conor' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'About conor' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Why accessibility matters to me' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'AccessiTech and the work ahead' })
    ).toBeInTheDocument();
    expect(
      screen.getByText(/diagnosed with Psoriatic Arthritis in my early 20s/)
    ).toHaveTextContent('A flare in 2020');
    expect(
      screen.getByText(/open to full-time opportunities and contract work/)
    ).toBeInTheDocument();
    expect(screen.queryByText(/24-hour response/i)).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Explore my work' })).toHaveAttribute(
      'href',
      '/portfolio'
    );
    expect(screen.getByRole('link', { name: 'Get in touch' })).toHaveAttribute('href', '/contact');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  });

  it('has no automated accessibility violations', async () => {
    const { container } = renderWithProviders(<About />, { route: '/about' });
    expect(await axe(container)).toHaveNoViolations();
  });
});
