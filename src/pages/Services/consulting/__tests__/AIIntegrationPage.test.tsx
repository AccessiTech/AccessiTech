import { vi } from 'vitest';
vi.mock('../../../../components/ProductPage/ProductPage', () => ({
  __esModule: true,
  default: ({
    title,
    parentCrumb,
    getStartedLeftParagraph,
    getStartedRightParagraph,
    getStartedLeftButtonLabel,
    getStartedRightButtonLabel,
  }: {
    title: string;
    parentCrumb?: { label: string };
    getStartedLeftParagraph?: string;
    getStartedRightParagraph?: string;
    getStartedLeftButtonLabel?: string;
    getStartedRightButtonLabel?: string;
  }) => (
    <div data-testid="product-page">
      {title}
      {parentCrumb && <span data-testid="parent-crumb">{parentCrumb.label}</span>}
      {getStartedLeftParagraph && (
        <span data-testid="left-paragraph">{getStartedLeftParagraph}</span>
      )}
      {getStartedRightParagraph && (
        <span data-testid="right-paragraph">{getStartedRightParagraph}</span>
      )}
      {getStartedLeftButtonLabel && (
        <span data-testid="left-button-label">{getStartedLeftButtonLabel}</span>
      )}
      {getStartedRightButtonLabel && (
        <span data-testid="right-button-label">{getStartedRightButtonLabel}</span>
      )}
    </div>
  ),
}));

import { screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { renderWithProviders } from '../../../../utils/__tests__/renderWithProviders';
import AIIntegrationPage from '../AIIntegrationPage';

describe('AIIntegrationPage', () => {
  it('renders the ProductPage component', () => {
    renderWithProviders(<AIIntegrationPage />, { route: '/services/consulting/ai-integration' });
    expect(screen.getByTestId('product-page')).toBeInTheDocument();
  });

  it('passes the correct title', () => {
    renderWithProviders(<AIIntegrationPage />, { route: '/services/consulting/ai-integration' });
    expect(screen.getByText('AI governance and accessibility')).toBeInTheDocument();
  });

  it('passes Consulting as the parent breadcrumb', () => {
    renderWithProviders(<AIIntegrationPage />, { route: '/services/consulting/ai-integration' });
    expect(screen.getByTestId('parent-crumb')).toHaveTextContent(
      'Accessibility consulting and development'
    );
  });

  it('passes custom GetStartedSection left paragraph', () => {
    renderWithProviders(<AIIntegrationPage />, { route: '/services/consulting/ai-integration' });
    expect(screen.getByTestId('left-paragraph')).toHaveTextContent(/A call is optional/);
  });

  it('passes custom GetStartedSection right paragraph', () => {
    renderWithProviders(<AIIntegrationPage />, { route: '/services/consulting/ai-integration' });
    expect(screen.getByTestId('right-paragraph')).toHaveTextContent(/Prefer to start in writing/);
  });

  it('passes custom button labels for GetStartedSection', () => {
    renderWithProviders(<AIIntegrationPage />, { route: '/services/consulting/ai-integration' });
    expect(screen.getByTestId('left-button-label')).toHaveTextContent(
      /Schedule a call \(optional\)/
    );
    expect(screen.getByTestId('right-button-label')).toHaveTextContent(/Discuss your needs/);
  });
});
