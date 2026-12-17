import { Link, useLocation } from 'react-router-dom';
import { SKIP_TO_MAIN_CONTENT } from '../../pages/Home/Home';
import { IMAGES_URL } from '../../settings/env';
import { COMPANY_TITLE, ROOT } from '../../settings/strings';
import A11Y from '../A11Y/A11Y';
import './Header.scss';
import { useEffect, useRef, useState } from 'react';
import { getPageFromPath } from '../../settings/utils';
import { Row, Col } from 'react-bootstrap';

export const HEADER = 'Header';

type ActiveMatch = 'exact' | 'prefix' | 'section';

interface NavigationItem {
  label: string;
  to: string;
  activeMatch?: ActiveMatch;
  className?: string;
}

interface NavigationGroup extends NavigationItem {
  submenuLabel: string;
  children: NavigationItem[];
}

type TopLevelNavigationItem = NavigationItem | NavigationGroup;

const NAVIGATION_ITEMS: TopLevelNavigationItem[] = [
  { label: 'About', to: '/about' },
  { label: 'Portfolio', to: '/portfolio', activeMatch: 'prefix' },
  {
    label: 'Services',
    to: '/services',
    submenuLabel: 'Services menu',
    children: [
      { label: 'Consulting', to: '/services/consulting', activeMatch: 'prefix' },
      { label: 'ASaaPs', to: '/services/consulting/asaaps', className: 'dropdown-sub-item' },
      {
        label: 'AI Integration',
        to: '/services/consulting/ai-integration',
        className: 'dropdown-sub-item',
      },
      { label: 'QA', to: '/services/consulting/qa', className: 'dropdown-sub-item' },
      { label: 'Mentorship', to: '/services/mentorship', activeMatch: 'prefix' },
      {
        label: 'Courses & Content',
        to: '/services/mentorship/cccs',
        className: 'dropdown-sub-item',
      },
      {
        label: 'Coaching',
        to: '/services/mentorship/coaching',
        className: 'dropdown-sub-item',
      },
      {
        label: 'OpenClassrooms',
        to: '/services/mentorship/openclassrooms',
        className: 'dropdown-sub-item',
      },
    ],
  },
  {
    label: 'Products & Resources',
    to: '/products',
    activeMatch: 'prefix',
    submenuLabel: 'Products menu',
    children: [
      { label: 'WCAG Series', to: '/products/wcag-series', className: 'dropdown-sub-item' },
      { label: 'EndogenAI', to: '/products/endogenai', className: 'dropdown-sub-item' },
      {
        label: 'Open-source projects',
        to: '/products/oss-asaaps',
        className: 'dropdown-sub-item',
      },
      {
        label: 'Curriculum & Content',
        to: '/products/cccs',
        className: 'dropdown-sub-item',
      },
    ],
  },
  { label: 'Learn', to: '/wcag', activeMatch: 'section' },
  { label: 'Blog', to: '/blog', activeMatch: 'section' },
  { label: 'Contact', to: '/contact' },
];

const hasChildren = (item: TopLevelNavigationItem): item is NavigationGroup => 'children' in item;

const isNavigationItemActive = (item: NavigationItem, pathname: string): boolean => {
  switch (item.activeMatch) {
    case 'prefix':
      return pathname.startsWith(item.to);
    case 'section':
      return pathname === item.to || pathname.startsWith(`${item.to}/`);
    default:
      return pathname === item.to;
  }
};

function Header() {
  const location = useLocation();
  const { pathname } = location;
  const page = getPageFromPath(pathname);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
    };
    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !menuRef.current?.contains(event.target)) {
        setMenuOpen(false);
      }
    };
    const handleClick = (event: MouseEvent) => {
      if (
        event.target instanceof Element &&
        event.target.closest('#main-navigation a') &&
        menuRef.current?.contains(event.target)
      ) {
        if (menuRef.current?.contains(document.activeElement)) {
          toggleRef.current?.focus();
        }
        setMenuOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('click', handleClick);
    };
  }, [menuOpen]);

  const headerStyle = {
    backgroundImage: `url('${IMAGES_URL}/TypeLogo_White_HC.svg')`,
  };
  return (
    <header className={`main-header ${page}`} aria-label={HEADER}>
      <a className="skip-link" href="#main">
        {SKIP_TO_MAIN_CONTENT}
      </a>
      <Link to={ROOT} title={COMPANY_TITLE} className="logo-link">
        <h1 className="logo-container" style={headerStyle}>
          {COMPANY_TITLE}
        </h1>
      </Link>
      <A11Y />
      <div className="navigation-menu" ref={menuRef}>
        <button
          ref={toggleRef}
          type="button"
          className="navigation-toggle"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen(open => !open)}
        >
          <span className="navigation-icon" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          Menu
        </button>
        <nav
          id="main-navigation"
          className="header-nav"
          aria-label="Main navigation"
          hidden={!menuOpen}
        >
          <ul>
            {NAVIGATION_ITEMS.map(item => (
              <li key={item.to} className={hasChildren(item) ? 'nav-dropdown' : undefined}>
                <Link
                  to={item.to}
                  className={isNavigationItemActive(item, pathname) ? 'active' : ''}
                >
                  {item.label}
                </Link>
                {hasChildren(item) && (
                  <ul className="dropdown-menu" aria-label={item.submenuLabel}>
                    {item.children.map(child => (
                      <li key={child.to} className={child.className}>
                        <Link
                          to={child.to}
                          className={isNavigationItemActive(child, pathname) ? 'active' : ''}
                        >
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export const GenericHeaderRow = ({ colProps }: { colProps: object }) => (
  <Row className="header-row" data-testid="header-row">
    <Col {...colProps}>
      <Header />
    </Col>
  </Row>
);

export const HeaderRow = () => (
  <GenericHeaderRow
    colProps={{
      xs: 11,
      sm: { span: 10, offset: 1 },
      lg: { span: 8, offset: 2 },
    }}
  />
);

export const HomeHeaderRow = () => <GenericHeaderRow colProps={{}} />;

export default Header;
