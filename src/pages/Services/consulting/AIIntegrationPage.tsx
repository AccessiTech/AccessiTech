import ProductPage from '../../../components/ProductPage/ProductPage';
import { AI_INTEGRATION_HEADER, AI_INTEGRATION_DESC } from '../../../components/Services/Services';

export const AI_INTEGRATION_WHY =
  'AI tools can change how people make decisions, create content, and interact with digital products. I am interested in how accessibility, human oversight, and accountability can be considered as teams introduce these tools.';
export const AI_INTEGRATION_INCLUDED = [
  'Considering how AI-enabled workflows affect the people who use them or are affected by their outputs.',
  'Identifying where a team may need clearer decisions, documentation, or opportunities for human review.',
  'Exploring accessibility in interfaces and content associated with AI tools.',
  'Discussing how open-source work such as EndogenAI may inform a team’s exploration.',
];
export const AI_INTEGRATION_HOW =
  'The scope and deliverables depend on the problem and the people involved. No framework or tool by itself guarantees fairness, accessibility, security, or compliance.';
export const AI_INTEGRATION_RELATED =
  'For accessible interface design and development, see the related service. For broader project context, explore EndogenAI.';
export const AI_INTEGRATION_CTA_LABEL = 'Discuss your needs';
export const AI_INTEGRATION_META_TITLE = 'AI Governance & Accessibility | AccessiTech';
export const AI_INTEGRATION_META_DESC =
  'Explore practical AI governance, accessibility considerations, and human oversight for AI-enabled workflows.';
export const AI_INTEGRATION_GS_LEFT =
  'A call is optional if you would like to discuss how accessibility and accountability relate to an AI-enabled workflow.';
export const AI_INTEGRATION_GS_RIGHT =
  'Prefer to start in writing? Tell me what your team is exploring and which people or decisions are involved.';
export const AI_INTEGRATION_GS_LEFT_BTN = 'Schedule a call (optional)';
export const AI_INTEGRATION_GS_RIGHT_BTN = 'Discuss your needs';

const AIIntegrationPage = () => (
  <ProductPage
    title={AI_INTEGRATION_HEADER}
    overview={AI_INTEGRATION_DESC}
    whyItExists={AI_INTEGRATION_WHY}
    included={AI_INTEGRATION_INCLUDED}
    howToUse={AI_INTEGRATION_HOW}
    relatedServices={AI_INTEGRATION_RELATED}
    ctaLabel={AI_INTEGRATION_CTA_LABEL}
    ctaHref="/contact"
    pathname="services/consulting/ai-integration"
    metaTitle={AI_INTEGRATION_META_TITLE}
    metaDescription={AI_INTEGRATION_META_DESC}
    parentCrumb={{
      label: 'Accessibility consulting and development',
      href: '/services/consulting',
    }}
    getStartedLeftParagraph={AI_INTEGRATION_GS_LEFT}
    getStartedRightParagraph={AI_INTEGRATION_GS_RIGHT}
    getStartedLeftButtonLabel={AI_INTEGRATION_GS_LEFT_BTN}
    getStartedRightButtonLabel={AI_INTEGRATION_GS_RIGHT_BTN}
    getStartedInquiryParam="consulting"
  />
);

export default AIIntegrationPage;
