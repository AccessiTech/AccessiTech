import Metadata from '../../components/Metadata/Metadata';
import Services from '../../components/Services/Services';
import { HOME_URL } from '../../settings/strings';

export const SERVICES_META_TITLE = 'Digital Accessibility Services | AccessiTech';
export const SERVICES_META_DESC =
  'Work with conor kelly on accessibility testing, inclusive design and development, mentoring, and related AI governance.';

const ServicesPage = () => (
  <>
    <Metadata
      title={SERVICES_META_TITLE}
      description={SERVICES_META_DESC}
      canonical={`${HOME_URL}/services`}
    />
    <main id="main" aria-label="Services">
      <Services hub />
    </main>
  </>
);

export default ServicesPage;
