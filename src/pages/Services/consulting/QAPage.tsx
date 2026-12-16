import ProductPage from '../../../components/ProductPage/ProductPage';
import { QA_HEADER, QA_DESC } from '../../../components/Services/Services';

export const QA_WHY =
  'Accessibility testing helps a team identify barriers in the experiences people use. I review agreed pages, features, or workflows against an agreed standard, such as the Web Content Accessibility Guidelines (WCAG), and document findings in a form your team can use.';
export const QA_INCLUDED = [
  'Review of an agreed set of pages, components, or user journeys against agreed criteria.',
  'Manual keyboard and assistive-technology checks, with devices and screen readers specified in scope.',
  'Automated checks where useful, alongside manual testing; automated tools alone cannot establish accessibility.',
  'Findings that describe barriers, affected experiences, and suggested next steps, with priorities agreed to suit the project.',
  'Follow-up testing after changes, if included in the engagement.',
];
export const QA_HOW =
  "Tell me what you are building, the people who use it, and any requirements or deadlines you are working toward. We'll agree on the scope, testing methods, deliverables, and any follow-up before work begins. An evaluation identifies issues within its scope; it is not a guarantee that every barrier has been found or that a product is legally compliant.";
export const QA_RELATED =
  'If implementation support is also needed, we can discuss accessible design and development. For team learning, see coaching and workshops.';
export const QA_CTA_LABEL = 'Discuss accessibility testing';
export const QA_META_TITLE = 'Accessibility Testing & WCAG QA | AccessiTech';
export const QA_META_DESC =
  'Accessibility testing and QA for digital products, combining WCAG-based review, manual checks, and actionable findings.';
export const QA_GS_LEFT =
  'If a conversation would help, a call is one optional way to discuss the scope and testing approach.';
export const QA_GS_RIGHT =
  'Prefer to start in writing? Tell me about the product, the people who use it, and the barriers you want to understand.';
export const QA_GS_LEFT_BTN = 'Schedule a call (optional)';
export const QA_GS_RIGHT_BTN = 'Discuss accessibility testing';

const QAPage = () => (
  <ProductPage
    title={QA_HEADER}
    overview={QA_DESC}
    whyItExists={QA_WHY}
    included={QA_INCLUDED}
    howToUse={QA_HOW}
    relatedServices={QA_RELATED}
    ctaLabel={QA_CTA_LABEL}
    ctaHref="/contact"
    pathname="services/consulting/qa"
    metaTitle={QA_META_TITLE}
    metaDescription={QA_META_DESC}
    parentCrumb={{
      label: 'Accessibility consulting and development',
      href: '/services/consulting',
    }}
    getStartedLeftParagraph={QA_GS_LEFT}
    getStartedRightParagraph={QA_GS_RIGHT}
    getStartedLeftButtonLabel={QA_GS_LEFT_BTN}
    getStartedRightButtonLabel={QA_GS_RIGHT_BTN}
    getStartedInquiryParam="qa"
  />
);

export default QAPage;
