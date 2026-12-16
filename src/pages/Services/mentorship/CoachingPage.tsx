import ProductPage from '../../../components/ProductPage/ProductPage';
import { COACHING_HEADER, COACHING_DESC } from '../../../components/Services/Services';

export const COACHING_WHY =
  'Whether you are developing your own skills or supporting a team, I can help connect accessibility concepts to the work in front of you.';
export const COACHING_INCLUDED = [
  'Understanding accessibility requirements and how they relate to a project.',
  'Building confidence with keyboard and assistive-technology testing.',
  'Bringing accessibility into design, development, and quality-assurance workflows.',
  'Reviewing a project or discussing a career in accessible technology.',
];
export const COACHING_HOW =
  'We can talk about the audience, learning goals, format, accessibility needs, and materials before agreeing on an engagement. Specific topics, scheduling, and deliverables depend on the scope.';
export const COACHING_RELATED =
  'For learning material to explore now, browse WCAG resources. For project-based curriculum and content work, see accessible learning content.';
export const COACHING_CTA_LABEL = 'Discuss coaching or a workshop';
export const COACHING_META_TITLE = 'Accessibility Coaching & Workshops | AccessiTech';
export const COACHING_META_DESC =
  "Discuss individual accessibility coaching, project feedback, and workshops shaped around your team's learning goals.";

const CoachingPage = () => (
  <ProductPage
    title={COACHING_HEADER}
    overview={COACHING_DESC}
    whyItExists={COACHING_WHY}
    included={COACHING_INCLUDED}
    howToUse={COACHING_HOW}
    relatedServices={COACHING_RELATED}
    ctaLabel={COACHING_CTA_LABEL}
    ctaHref="/contact"
    pathname="services/mentorship/coaching"
    metaTitle={COACHING_META_TITLE}
    metaDescription={COACHING_META_DESC}
    parentCrumb={{ label: 'Mentorship and training', href: '/services/mentorship' }}
    getStartedInquiryParam="mentorship"
    getStartedLeftParagraph="A call is optional if you would like to discuss a learning goal, project, or team challenge."
    getStartedRightParagraph="Prefer to start in writing? Tell me about your learning goals and the support you have in mind."
    getStartedLeftButtonLabel="Schedule a call (optional)"
    getStartedRightButtonLabel="Discuss coaching or a workshop"
  />
);

export default CoachingPage;
