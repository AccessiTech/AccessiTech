import { screen, within } from '@testing-library/react';
import { axe } from 'jest-axe';
import { describe, expect, it } from 'vitest';
import paths from 'virtual:site-sitemap';
import { renderWithProviders } from '../../utils/__tests__/renderWithProviders';
import Sitemap from './Sitemap';

describe('Sitemap', () => {
  it('renders every XML page as a grouped, descriptive link', () => {
    renderWithProviders(<Sitemap />, { route: '/sitemap' });
    const main = screen.getByRole('main', { name: 'Sitemap' });
    expect(within(main).getByRole('heading', { level: 1, name: 'Sitemap' })).toBeInTheDocument();
    expect(within(main).getByRole('heading', { level: 2, name: 'Portfolio' })).toBeInTheDocument();
    const links = within(main).getAllByRole('link');
    expect(links).toHaveLength(paths.length);
    expect(links.map(link => link.getAttribute('href')).sort()).toEqual([...paths].sort());
    expect(within(main).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
  });

  it('has no detectable accessibility violations', async () => {
    const { container } = renderWithProviders(<Sitemap />, { route: '/sitemap' });
    expect((await axe(container)).violations).toEqual([]);
  });
});
