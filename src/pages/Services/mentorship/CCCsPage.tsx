import ProductPage from '../../../components/ProductPage/ProductPage';
import { CCCS_HEADER, CCCS_DESC } from '../../../components/Services/Services';

export const CCCS_MENTORSHIP_WHY =
  'Good learning material gives people more ways to understand and participate. I can discuss curriculum and content projects for organizations, educators, and teams that want to consider accessibility in their learning materials.';
export const CCCS_MENTORSHIP_INCLUDED = [
  'Discussing learning goals, the audience, and existing materials.',
  'Considering content formats and accessibility needs.',
  'Scoping curriculum and learning-content work around the project.',
];
export const CCCS_MENTORSHIP_HOW =
  'Bring a learning goal, an audience, or existing material you want to improve. Together we can discuss the content, formats, accessibility considerations, and scope of the work.';
export const CCCS_MENTORSHIP_RELATED =
  'Looking for material to explore now? Visit WCAG learning resources. For a project-based content engagement, see accessible curriculum and content.';
export const CCCS_MENTORSHIP_CTA_LABEL = 'Discuss learning content';
export const CCCS_MENTORSHIP_META_TITLE = 'Accessible Learning Content | AccessiTech';
export const CCCS_MENTORSHIP_META_DESC =
  "Discuss accessible curriculum and learning materials, or explore AccessiTech's WCAG learning resources.";

const CCCsPage = () => (
  <ProductPage
    title={CCCS_HEADER}
    overview={CCCS_DESC}
    whyItExists={CCCS_MENTORSHIP_WHY}
    included={CCCS_MENTORSHIP_INCLUDED}
    howToUse={CCCS_MENTORSHIP_HOW}
    relatedServices={CCCS_MENTORSHIP_RELATED}
    ctaLabel={CCCS_MENTORSHIP_CTA_LABEL}
    ctaHref="/contact"
    pathname="services/mentorship/cccs"
    metaTitle={CCCS_MENTORSHIP_META_TITLE}
    metaDescription={CCCS_MENTORSHIP_META_DESC}
    parentCrumb={{ label: 'Mentorship and training', href: '/services/mentorship' }}
    getStartedInquiryParam="mentorship"
    getStartedLeftParagraph="A call is optional if you would like to discuss a learning goal, audience, or existing material."
    getStartedRightParagraph="Prefer to start in writing? Tell me about the people who will use the learning content and what you have in mind."
    getStartedLeftButtonLabel="Schedule a call (optional)"
    getStartedRightButtonLabel="Discuss learning content"
  />
);

export default CCCsPage;
