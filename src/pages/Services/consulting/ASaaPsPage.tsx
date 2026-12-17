import ProductPage from '../../../components/ProductPage/ProductPage';
import { ASAAPS_HEADER, ASAAPS_DESC } from '../../../components/Services/Services';

export const ASAAPS_WHY =
  'I help teams consider accessibility while designing, building, and improving digital products. With experience in software engineering and human-centered design, I can work with an existing team or on a defined piece of a project.';
export const ASAAPS_INCLUDED = [
  'Reviewing an interface or design for accessibility considerations and implementation needs.',
  'Developing or improving web interfaces and reusable components.',
  'Addressing identified keyboard, screen reader, semantic markup, or other accessibility barriers.',
  'Collaborating with designers, developers, and stakeholders on decisions and handoff.',
  'Documenting relevant implementation decisions so the team can continue the work.',
];
export const ASAAPS_HOW =
  'The specific technology, standard, testing approach, and deliverables depend on the project. Accessibility is an ongoing practice, not a one-time guarantee.';
export const ASAAPS_RELATED =
  'If you already have evaluation findings, we can discuss implementation; if you need to understand barriers first, accessibility testing is a useful starting point. For team learning, explore coaching and workshops.';
export const ASAAPS_CTA_LABEL = 'Discuss a project';
export const ASAAPS_META_TITLE = 'Accessible Design & Software Development | AccessiTech';
export const ASAAPS_META_DESC =
  'Bring accessibility into digital product design, React and web development, and improvements to existing interfaces.';
export const ASAAPS_GS_LEFT =
  'A call is optional if you would like to discuss a new feature, an existing interface, or a defined piece of implementation work.';
export const ASAAPS_GS_RIGHT =
  'Prefer to start in writing? Tell me about the product, your team, and the accessibility work you have in mind.';
export const ASAAPS_GS_LEFT_BTN = 'Schedule a call (optional)';
export const ASAAPS_GS_RIGHT_BTN = 'Discuss a project';

const ASaaPsPage = () => (
  <ProductPage
    title={ASAAPS_HEADER}
    overview={ASAAPS_DESC}
    whyItExists={ASAAPS_WHY}
    included={ASAAPS_INCLUDED}
    howToUse={ASAAPS_HOW}
    relatedServices={ASAAPS_RELATED}
    ctaLabel={ASAAPS_CTA_LABEL}
    ctaHref="/contact"
    pathname="services/consulting/asaaps"
    metaTitle={ASAAPS_META_TITLE}
    metaDescription={ASAAPS_META_DESC}
    parentCrumb={{
      label: 'Accessibility consulting and development',
      href: '/services/consulting',
    }}
    getStartedLeftParagraph={ASAAPS_GS_LEFT}
    getStartedRightParagraph={ASAAPS_GS_RIGHT}
    getStartedLeftButtonLabel={ASAAPS_GS_LEFT_BTN}
    getStartedRightButtonLabel={ASAAPS_GS_RIGHT_BTN}
    getStartedInquiryParam="consulting"
  />
);

export default ASaaPsPage;
