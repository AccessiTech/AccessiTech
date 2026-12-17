import { vi } from 'vitest';
const mockNavigate = vi.fn();
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom');
  return { ...actual, useNavigate: () => mockNavigate };
});
vi.mock('../../components/SplashSocials/SplashSocials', () => ({
  __esModule: true,
  default: () => {
    console.log('MOCKED SplashSocials RENDERED');
    return <div data-testid="splash-socials" />;
  },
}));
vi.mock('../../../components/Services/Services', () => ({
  __esModule: true,
  default: () => <div data-testid="services" />,
}));

import { screen, fireEvent, within } from '@testing-library/react';
import { renderWithProviders } from '../../../utils/__tests__/renderWithProviders';
import { axe, toHaveNoViolations } from 'jest-axe';
import {
  PURPOSE_PIC_SIZES,
  PURPOSE_PIC_SRCSET,
  PURPOSE_PIC_URL_1024,
} from '../../../settings/settings';
expect.extend(toHaveNoViolations);

describe('Home', () => {
  let Home: React.FC,
    TAGLINE: string,
    WHO_HEADER: string,
    WHY_HEADER: string,
    PRODUCTS_HEADER: string;

  beforeEach(async () => {
    vi.resetModules();
    const mod = await import('../Home');
    Home = mod.default;
    TAGLINE = mod.TAGLINE;
    WHO_HEADER = mod.WHO_HEADER;
    WHY_HEADER = mod.WHY_HEADER;
    PRODUCTS_HEADER = mod.PRODUCTS_HEADER;
    mockNavigate.mockClear();
  });

  it('renders the tagline', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText(TAGLINE)).toBeInTheDocument();
    expect(
      screen.getAllByText(/open to full-time opportunities and contract work/i).length
    ).toBeGreaterThan(0);
  });

  it('renders WHO and WHY sections', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText(WHO_HEADER)).toBeInTheDocument();
    expect(screen.getByText(WHY_HEADER)).toBeInTheDocument();
  });

  it('renders Services section', () => {
    renderWithProviders(<Home />);
    expect(screen.getByTestId('services')).toBeInTheDocument();
  });

  it('renders the main landmark', () => {
    renderWithProviders(<Home />);
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('uses the configured responsive portrait sources', () => {
    renderWithProviders(<Home />);
    const portrait = screen.getByRole('img', {
      name: /conor looking into the camera and smiling/i,
    });
    expect(portrait).toHaveAttribute('src', PURPOSE_PIC_URL_1024);
    expect(portrait).toHaveAttribute('srcset', PURPOSE_PIC_SRCSET);
    expect(portrait).toHaveAttribute('sizes', PURPOSE_PIC_SIZES);
  });

  it('renders Products section with two product card buttons', () => {
    renderWithProviders(<Home />);
    expect(screen.getByText(PRODUCTS_HEADER)).toBeInTheDocument();
    expect(screen.getByTestId('product-card-btn-wcag')).toBeInTheDocument();
    expect(screen.getByTestId('product-card-btn-oss')).toBeInTheDocument();
  });

  it('renders contact section with Calendly and message button', () => {
    renderWithProviders(<Home />);
    const calendlyButtons = screen.getAllByTestId('calendly-button');
    expect(calendlyButtons.length).toBeGreaterThanOrEqual(1);
    expect(screen.getByTestId('home-hub-message-btn')).toBeInTheDocument();
  });

  describe('navigation', () => {
    it.each([
      ['Get in touch', '/contact'],
      ['Explore my work', '/portfolio'],
    ])('navigates to %s from the primary CTA', (label, destination) => {
      renderWithProviders(<Home />);
      const section = document.getElementById('cta-section');
      expect(section).not.toBeNull();
      fireEvent.click(within(section!).getByRole('button', { name: label }));
      expect(mockNavigate).toHaveBeenCalledWith(destination);
    });

    it('navigates to /products/wcag-series from WCAG product button', () => {
      renderWithProviders(<Home />);
      fireEvent.click(screen.getByTestId('product-card-btn-wcag'));
      expect(mockNavigate).toHaveBeenCalledWith('/products/wcag-series');
    });
    it('navigates to /products/oss-asaaps from OSS product button', () => {
      renderWithProviders(<Home />);
      fireEvent.click(screen.getByTestId('product-card-btn-oss'));
      expect(mockNavigate).toHaveBeenCalledWith('/products/oss-asaaps');
    });
  });

  it('has no basic accessibility violations', async () => {
    const { container } = renderWithProviders(<Home />);
    const results = await axe(container);
    expect(results).toHaveNoViolations();
  });
});
