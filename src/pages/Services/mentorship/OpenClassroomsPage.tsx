import ProductPage from '../../../components/ProductPage/ProductPage';
import { OPENCLASSROOMS_HEADER, OPENCLASSROOMS_DESC } from '../../../components/Services/Services';

export const OPENCLASSROOMS_WHY =
  'Through mid-2025, I mentored OpenClassrooms students studying web development. The work involved supporting learners as they developed skills through projects and feedback.';
export const OPENCLASSROOMS_INCLUDED = [
  'Past mentorship supporting learners studying web development.',
  'Project-based learning and feedback.',
  'An experience that informs how I approach mentoring today.',
];
export const OPENCLASSROOMS_HOW =
  'This is past experience, not a current OpenClassrooms offering or a way to enroll. It informs how I approach mentoring: connect learning to real work, listen to the learner, and make room for questions.';
export const OPENCLASSROOMS_RELATED =
  'For current learning support, explore coaching and workshops or accessible learning content.';
export const OPENCLASSROOMS_CTA_LABEL = 'Explore current mentorship';
export const OPENCLASSROOMS_META_TITLE = 'OpenClassrooms Mentorship Experience | conor kelly';
export const OPENCLASSROOMS_META_DESC =
  "Learn about conor kelly's past OpenClassrooms mentorship supporting learners in web development.";

const OpenClassroomsPage = () => (
  <ProductPage
    title={OPENCLASSROOMS_HEADER}
    overview={OPENCLASSROOMS_DESC}
    whyItExists={OPENCLASSROOMS_WHY}
    included={OPENCLASSROOMS_INCLUDED}
    howToUse={OPENCLASSROOMS_HOW}
    relatedServices={OPENCLASSROOMS_RELATED}
    ctaLabel={OPENCLASSROOMS_CTA_LABEL}
    ctaHref="/services/mentorship"
    pathname="services/mentorship/openclassrooms"
    metaTitle={OPENCLASSROOMS_META_TITLE}
    metaDescription={OPENCLASSROOMS_META_DESC}
    parentCrumb={{ label: 'Mentorship and training', href: '/services/mentorship' }}
    getStartedInquiryParam="mentorship"
    getStartedLeftParagraph="Interested in current coaching or workshops? A call is optional; we can discuss your goals and whether the support fits."
    getStartedRightParagraph="Prefer to start in writing? Send a message about your learning goals."
    getStartedLeftButtonLabel="Schedule a call (optional)"
    getStartedRightButtonLabel="Send a message"
  />
);

export default OpenClassroomsPage;
