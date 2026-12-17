'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ChevronDown, Menu, X, ArrowRight,
  AppWindow, Atom, ShieldCheck, UserSearch, UserCog, BookOpenCheck, Move, FolderKanban,
  SquarePlay, UserGroup, Lightbulb, Rows3, Newspaper, Building2, Briefcase, Handshake, Calculator,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useRouter } from '@/i18n/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { navbarBookDemoClickEvent } from '@/components/landing/navbar-book-demo';
import { useSwitchLocale } from '@/i18n/switch-locale';
import { href } from '@/i18n/routes';
import { Button } from '@/components/ui/button';


// Nav structure: route ids, not paths. Each URL comes from i18n/routes.json
// through href(), which is what retired the hrefIt flags — an Italian slug is
// declared in the registry once and every link in the site follows it.
// `columns: 2` lays a dropdown out as a grid filled column by column, so the
// first half of `items` is the left column and the rest the right.
// `groups` lays it out as titled columns instead, each item with a description;
// the mobile menu still lists `items`. An item may end in a section's anchor
// ('product#decide'): Decide has no page of its own yet.
type NavGroup = { id: string; items: string[] };
const PLATFORM_GROUPS: NavGroup[] = [
  { id: 'products', items: ['product', 'product/skillvue-map', 'product/skillvue-assess', 'product#decide'] },
  { id: 'foundations', items: ['science', 'trust'] },
];

const navLinks: { id: string; route?: string; items: string[] | null; columns?: 2; groups?: NavGroup[] }[] = [
  { id: 'platform', items: PLATFORM_GROUPS.flatMap((g) => g.items), groups: PLATFORM_GROUPS },
  {
    id: 'solutions',
    items: [
      'solutions/talent-acquisition',
      'solutions/performance-management',
      'solutions/learning-development',
      'solutions/internal-mobility',
      'solutions/project-resourcing',
    ],
  },
  { id: 'customers', items: ['customers', 'customers/talent-pioneers', 'customers/partners'] },
  {
    id: 'resources',
    items: ['resources/insights', 'roi-calculator', 'blog', 'resources/press', 'about', 'careers'],
    columns: 2,
  },
];

// One icon per dropdown item, keyed the same way as its label (see labelKey).
const ICONS: Record<string, React.ComponentType<{ className?: string; style?: React.CSSProperties }>> = {
  product: AppWindow,
  science: Atom,
  trust: ShieldCheck,
  talentAcquisition: UserSearch,
  performanceManagement: UserCog,
  learningDevelopment: BookOpenCheck,
  internalMobility: Move,
  projectResourcing: FolderKanban,
  customers: SquarePlay,
  talentPioneers: UserGroup,
  partners: Handshake,
  insights: Lightbulb,
  roiCalculator: Calculator,
  blog: Rows3,
  press: Newspaper,
  about: Building2,
  careers: Briefcase,
};

// The three products carry their own symbol, in colour, instead of a line icon.
const PRODUCT_ICONS: Record<string, string> = {
  skillvueMap: '/logos/skillvue-map-icon.svg',
  skillvueAssess: '/logos/skillvue-assess-icon.svg',
  decide: '/logos/skillvue-decide-icon.svg',
};

/** 'solutions/talent-acquisition' -> 'talentAcquisition', the label's key. */
const labelKey = (id: string) =>
  id.split(/[/#]/).pop()!.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

/** An item's URL: its route's, plus the section anchor when it has one. */
const itemHref = (id: string, locale: string) => {
  const [route, anchor] = id.split('#');
  return href(route, locale) + (anchor ? `#${anchor}` : '');
};

/** Drops a trailing slash so '/customers/adr' and '/customers/adr/' compare equal. */
const withoutTrailingSlash = (path: string) => path.length > 1 ? path.replace(/\/$/, '') : path;

export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openedMenus, setOpenedMenus] = useState<Set<string>>(new Set());
  const [onLightSection, setOnLightSection] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const ticking = useRef(false);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // Whether a trigger's menu was already open when the press on it began.
  const openAtPress = useRef(false);
  const desktopTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  const menuActive = !!openMenu;

  useEffect(() => {
    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          setScrolled(currentY > 50);
          setHidden(false);

          // Just below the header.
          const probeY = (headerRef.current?.offsetHeight ?? 80) + 2;
          const el = document.elementFromPoint(window.innerWidth / 2, probeY);
          if (el) {
            const isLight = el.closest('.section-breathe, .section-light') !== null;
            setOnLightSection(isLight);
          }

          ticking.current = false;
        });
        ticking.current = true;
      }
    };
    // A page can open on a light section (/product, /product/skillvue-map), so
    // the bar has to know what it sits on before the first scroll, not only after it.
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  useEffect(() => {
    if (!mobileOpen) return;

    const menu = mobileMenuRef.current;
    const previousFocus = document.activeElement as HTMLElement | null;
    const focusable = () => Array.from(menu?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []);
    const focusFirst = () => focusable()[0]?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setMobileOpen(false);
        setMobileExpanded(null);
        return;
      }

      if (event.key !== 'Tab') return;
      const elements = focusable();
      if (!elements.length) return;
      const first = elements[0];
      const last = elements[elements.length - 1];

      if (!menu?.contains(document.activeElement) || (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        first.focus();
      } else if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    };

    focusFirst();
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      previousFocus?.focus();
    };
  }, [mobileOpen]);

  useEffect(() => () => clearTimeout(closeTimeout.current), []);

  const handleEnter = useCallback((label: string) => {
    clearTimeout(closeTimeout.current);
    setOpenMenu(label);
    // Mount a dropdown's panel the first time it opens, not on first paint —
    // so a visitor who never touches "Solutions" never pays for its markup.
    // Once mounted it stays mounted, so the close fade below has something to
    // animate on every subsequent close.
    setOpenedMenus((prev) => (prev.has(label) ? prev : new Set(prev).add(label)));
  }, []);

  const handleLeave = useCallback(() => {
    closeTimeout.current = setTimeout(() => setOpenMenu(null), 250);
  }, []);

  const lang = useLocale();
  const pathname = usePathname();
  const switchLang = useSwitchLocale();
  const t = useTranslations('common');

  // Whether the open menu should read light-on-white or light-on-black is the
  // same question the bar itself already answers — is it over a light section
  // — so the dropdown follows it too instead of forcing black while open.
  const isLight = onLightSection;

  const textColor = isLight ? '#121212' : '#ffffff';
  const textMuted = isLight ? 'rgba(26,26,46,0.7)' : 'rgba(255,255,255,0.7)';
  const navCtaMode = isLight ? 'light' : 'dark';
  // A white ring vanishes on the white bar and the white mobile menu, so on a
  // light surface the ring is brand blue (5.7:1 on white).
  const ring = isLight ? 'focus-visible:ring-[#4B4DF7]' : 'focus-visible:ring-white/50';

  const trackBookDemo = () => { (window.dataLayer ??= []).push(navbarBookDemoClickEvent(lang, pathname)); };

  const navigateTo = (path: string) => {
    setMobileOpen(false);
    setMobileExpanded(null);
    setOpenMenu(null);
    router.push(path);
    // The router scrolls to a section's anchor itself, except when the URL
    // already ends in it: choosing Decide again after scrolling away.
    const [, anchor] = path.split('#');
    if (!anchor) window.scrollTo(0, 0);
    else if (window.location.pathname + window.location.hash === path) document.getElementById(anchor)?.scrollIntoView();
  };

  return (
    <>
    <div
      ref={headerRef}
      className={`fixed top-0 left-0 right-0 z-40 ${hidden && !mobileOpen ? '-translate-y-full' : 'translate-y-0'}`}
      style={{ transition: 'transform 0.5s cubic-bezier(0.25,0.1,0.25,1)' }}
      onMouseLeave={handleLeave}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && openMenu) {
          event.preventDefault();
          setOpenMenu(null);
          desktopTriggerRef.current?.focus();
        }
      }}
    >
      {/* Navbar bar */}
      <nav
        data-testid="navbar"
        style={{
          transition: 'background-color 0.3s ease',
          backgroundColor: mobileOpen
            ? (isLight ? '#ffffff' : '#000000')
            : isLight
              ? '#ffffff'
              : menuActive || scrolled
                ? '#000000'
                : 'transparent',
          backdropFilter: (menuActive || isLight || mobileOpen || scrolled) ? 'blur(40px) saturate(1.2)' : 'none',
          WebkitBackdropFilter: (menuActive || isLight || mobileOpen || scrolled) ? 'blur(40px) saturate(1.2)' : 'none',
          borderBottom: scrolled && !menuActive && !mobileOpen ? `1px solid ${isLight ? 'rgba(26,26,46,0.06)' : 'rgba(255,255,255,0.06)'}` : '1px solid transparent',
        }}
      >
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 tablet:px-8 flex items-center justify-between h-[80px] relative">
          <a href="/" onClick={(e) => { e.preventDefault(); navigateTo('/'); }} className={`flex items-center gap-2.5 shrink-0 focus-visible:outline-none focus-visible:ring-2 ${ring} rounded`} data-testid="nav-logo">
            <img
              src={isLight ? '/logos/Skillvue_logo-on_light.svg' : '/logos/Skillvue_logo-on_dark.svg'}
              alt="Skillvue"
              width={112}
              height={28}
              className="h-7 w-auto block border-0"
            />
          </a>

          {/* Desktop nav. Centred on the page from xl up. Between lg and xl it
              sits in the row instead, spaced between the logo and the
              language/CTA group: centred absolutely, it ran into the language
              switcher below ~1170px (EN) and ~1210px (IT), since an absolute
              box takes no room the row could push back against. */}
          <div className="hidden lg:flex items-center gap-8 xl:absolute xl:left-1/2 xl:-translate-x-1/2">
            {navLinks.map((link) => (
              <div
                key={link.id}
                className="relative"
                onMouseEnter={() => handleEnter(link.id)}
                onMouseLeave={handleLeave}
              >
                {link.items ? (
                  <button
                    type="button"
                    id={`desktop-trigger-${link.id}`}
                    data-testid={`nav-link-${link.id}`}
                    aria-expanded={openMenu === link.id}
                    aria-controls={`desktop-menu-${link.id}`}
                    className={`type-body flex items-center gap-1.5 py-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 ${ring} rounded`}
                    style={{ color: openMenu === link.id ? textColor : textMuted }}
                    onFocus={(event) => {
                      desktopTriggerRef.current = event.currentTarget;
                      handleEnter(link.id);
                    }}
                    onPointerDown={() => { openAtPress.current = openMenu === link.id; }}
                    onClick={(event) => {
                      desktopTriggerRef.current = event.currentTarget;
                      // A tap fires mouseenter and focus before click, and both
                      // open the menu: toggling on the current state would close
                      // it in the same tap. A keyboard click (detail 0) has no
                      // press before it, so it does toggle on the current state.
                      const wasOpen = event.detail === 0 ? openMenu === link.id : openAtPress.current;
                      if (wasOpen) setOpenMenu(null);
                      else handleEnter(link.id);
                    }}
                  >
                    {t(`nav.${link.id}`)}
                    <ChevronDown
                      className="h-3.5 w-3.5"
                      style={{
                        opacity: openMenu === link.id ? 0.8 : 0.4,
                        transform: openMenu === link.id ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.4s cubic-bezier(0.25,0.1,0.25,1), opacity 0.3s ease',
                      }}
                    />
                  </button>
                ) : (
                  <a
                    href={href(link.route!, lang)}
                    data-testid={`nav-link-${link.id}`}
                    className={`type-body flex items-center gap-1.5 py-2 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 ${ring} rounded`}
                    style={{ color: textMuted }}
                    onClick={(event) => {
                      event.preventDefault();
                      navigateTo(href(link.route!, lang));
                    }}
                  >
                    {t(`nav.${link.id}`)}
                  </a>
                )}

                {/* Per-trigger floating dropdown card. Mounted lazily (see
                    handleEnter) so it stays a no-op for the ~17 anchors across
                    all four triggers until a visitor actually opens one. */}
                {link.items && openedMenus.has(link.id) && (
                  <div
                    id={`desktop-menu-${link.id}`}
                    role="region"
                    aria-labelledby={`desktop-trigger-${link.id}`}
                    aria-hidden={openMenu !== link.id}
                    // The two-column panel is wide: centred under its trigger it
                    // would leave the screen below xl, where the nav sits by the
                    // logo, so there it opens from the trigger's left edge.
                    className={`absolute top-full pt-3 ${link.groups ? 'left-0 [--menu-x:0%] xl:left-1/2 xl:[--menu-x:-50%]' : 'left-1/2 [--menu-x:-50%]'}`}
                    style={{
                      opacity: openMenu === link.id ? 1 : 0,
                      visibility: openMenu === link.id ? 'visible' : 'hidden',
                      transform: openMenu === link.id ? 'translate(var(--menu-x), 0)' : 'translate(var(--menu-x), -6px)',
                      // visibility flips instantly when opening, but only
                      // after the fade finishes when closing — otherwise the
                      // browser stops painting the card the instant openMenu
                      // changes and the opacity/transform transition below
                      // never gets to run.
                      transition: openMenu === link.id
                        ? 'opacity 0.25s ease, transform 0.25s cubic-bezier(0.25,0.1,0.25,1), visibility 0s'
                        : 'opacity 0.25s ease, transform 0.25s cubic-bezier(0.25,0.1,0.25,1), visibility 0s 0.25s',
                      pointerEvents: openMenu === link.id ? 'auto' : 'none',
                    }}
                  >
                    <div
                      className={`rounded-2xl border ${link.groups ? 'grid w-max grid-cols-[auto_auto] px-3.5 py-5' : `p-2 min-w-[220px] ${link.columns === 2 ? 'grid grid-flow-col gap-x-4' : ''}`}`}
                      style={{
                        backgroundColor: isLight ? '#ffffff' : '#1e1e1e',
                        borderColor: isLight ? 'rgba(18,18,18,0.08)' : 'rgba(255,255,255,0.08)',
                        boxShadow: isLight ? '0 20px 40px rgba(18,18,18,0.12)' : '0 20px 40px rgba(0,0,0,0.4)',
                        ...(link.columns === 2 && { gridTemplateRows: `repeat(${Math.ceil(link.items.length / 2)}, auto)` }),
                      }}
                    >
                      {link.groups?.map((group, i) => (
                        <div
                          key={group.id}
                          role="group"
                          aria-labelledby={`desktop-group-${group.id}`}
                          className={i === 0 ? 'pr-[18px]' : `border-l pl-[18px] ${isLight ? 'border-[#e5e7eb]' : 'border-white/[0.08]'}`}
                        >
                          <div
                            id={`desktop-group-${group.id}`}
                            className={`type-caption px-3.5 pt-1 pb-2 ${isLight ? 'text-[#707070]' : 'text-[#a9a9a9]'}`}
                          >
                            {t(`nav.groups.${group.id}`)}
                          </div>
                          {group.items.map((id) => {
                            const key = labelKey(id);
                            const Icon = ICONS[key];
                            const isActive = withoutTrailingSlash(pathname) === withoutTrailingSlash(itemHref(id, lang));
                            const tone = (active: string, idle: string) => (isActive ? active : idle);
                            const titleColor = isLight
                              ? tone('text-[#121212]', 'text-[#4B4B4B] group-hover:text-[#121212] group-focus-visible:text-[#121212]')
                              : tone('text-white', 'text-[#d3d3d3] group-hover:text-white group-focus-visible:text-white');
                            const mutedColor = isLight
                              ? tone('text-[#4B4B4B]', 'text-[#707070] group-hover:text-[#4B4B4B] group-focus-visible:text-[#4B4B4B]')
                              : tone('text-[#a9a9a9]', 'text-[#888888] group-hover:text-[#a9a9a9] group-focus-visible:text-[#a9a9a9]');
                            const descriptionColor = isLight
                              ? tone('text-[#707070]', 'text-[#a3a3a3] group-hover:text-[#707070] group-focus-visible:text-[#707070]')
                              : 'text-[#a3a3a3]';
                            return (
                              <a
                                key={id}
                                href={itemHref(id, lang)}
                                data-testid={`mega-${key}`}
                                aria-current={isActive ? 'page' : undefined}
                                className={`group flex items-center gap-3 rounded-lg px-3.5 py-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${ring} ${isLight ? 'hover:bg-black/[0.04] focus-visible:bg-black/[0.04]' : 'hover:bg-white/[0.05] focus-visible:bg-white/[0.05]'}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  navigateTo(itemHref(id, lang));
                                }}
                              >
                                {PRODUCT_ICONS[key]
                                  ? <img src={PRODUCT_ICONS[key]} alt="" width={20} height={20} className="h-5 w-5 shrink-0" />
                                  : <Icon className={`h-5 w-5 shrink-0 transition-colors duration-200 ${mutedColor}`} />}
                                <span className="whitespace-nowrap">
                                  <span className={`type-body block transition-colors duration-200 ${isLight ? '' : 'font-medium'} ${titleColor}`}>{t(`nav.links.${key}`)}</span>
                                  <span className={`type-caption block transition-colors duration-200 ${descriptionColor}`}>{t(`nav.descriptions.${key}`)}</span>
                                </span>
                              </a>
                            );
                          })}
                        </div>
                      ))}
                      {!link.groups && link.items.map((id) => {
                        const key = labelKey(id);
                        const Icon = ICONS[key];
                        const isActive = withoutTrailingSlash(pathname) === withoutTrailingSlash(href(id, lang));
                        // Solid colors, not alpha overlays — default is a flat
                        // muted gray, hover/active both resolve to the same
                        // flat on/off color instead of blending with the panel.
                        const solidColor = isLight ? 'text-[#121212]' : 'text-white';
                        const mutedColor = isLight ? 'text-[#707070]' : 'text-[#888888]';
                        const hoverColor = isLight ? 'group-hover:text-[#121212] group-focus-visible:text-[#121212]' : 'group-hover:text-white group-focus-visible:text-white';
                        const itemColorClass = isActive ? solidColor : `${mutedColor} ${hoverColor}`;
                        return (
                          <a
                            key={id}
                            href={href(id, lang)}
                            data-testid={`mega-${key}`}
                            className={`group flex items-center gap-3 px-4 py-3 rounded-xl transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${ring} ${isLight ? 'hover:bg-black/[0.04] focus-visible:bg-black/[0.04]' : 'hover:bg-white/[0.05] focus-visible:bg-white/[0.05]'}`}
                            onClick={(e) => {
                              e.preventDefault();
                              setOpenMenu(null);
                              navigateTo(href(id, lang));
                            }}
                          >
                            {Icon && <Icon className={`h-[18px] w-[18px] shrink-0 transition-colors duration-200 ${itemColorClass}`} />}
                            <span className={`type-body whitespace-nowrap transition-colors duration-200 ${itemColorClass}`}>
                              {t(`nav.links.${key}`)}
                            </span>
                          </a>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Desktop CTA + Language */}
          <div className="hidden lg:flex items-center gap-5">
            {/* Language toggle */}
            {/* A segmented control: the current language sits in its own pill
                inside a faint track, with no divider between the two. */}
            <div
              className="flex items-center rounded-full p-[3px]"
              style={{
                border: `1px solid ${isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.08)'}`,
                background: isLight ? 'rgba(0,0,0,0.03)' : 'rgba(255,255,255,0.04)',
              }}
            >
              {(['en', 'it'] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => switchLang(l)}
                  className="type-body-sm rounded-full px-3 py-1 font-medium transition-all duration-200"
                  style={{ color: lang === l ? textColor : textMuted, background: lang === l ? (isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.15)') : 'transparent' }}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            <Button
              asChild
              variant="primary"
              mode={navCtaMode}
            >
              <a
                href={href('book-meeting', lang)}
                data-testid="nav-book-demo"
                onClick={(e) => { e.preventDefault(); trackBookDemo(); navigateTo(href('book-meeting', lang)); }}
              >
                {t('nav.bookDemo')}
                <ArrowRight aria-hidden="true" />
              </a>
            </Button>
          </div>

          {/* Mobile hamburger */}
          <button
            className={`lg:hidden flex items-center justify-center w-10 h-10 focus-visible:outline-none focus-visible:ring-2 ${ring} rounded-lg`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            data-testid="mobile-menu-toggle"
          >
            {mobileOpen ? (
              <X className="h-6 w-6" style={{ color: textColor }} />
            ) : (
              <Menu className="h-6 w-6" style={{ color: isLight ? '#121212' : '#ffffff' }} />
            )}
          </button>
        </div>
      </nav>


      {/* Mobile fullscreen menu */}
      {mobileOpen && (
        <div
          ref={mobileMenuRef}
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label={t('nav.menu')}
          className="lg:hidden absolute left-0 right-0"
          style={{
            top: '80px',
            height: 'calc(100vh - 80px)',
            // The menu takes the surface the bar sits on: white over a light
            // section, black over a dark one (a photo hero, the closing band).
            backgroundColor: isLight ? '#ffffff' : '#000000',
            zIndex: 9999,
          }}
        >
          <div className="flex flex-col h-full px-6 py-8 overflow-y-auto">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <div key={link.id}>
                  <button
                    type="button"
                    className={`w-full flex items-center justify-between py-4 border-b ${isLight ? 'border-[#e5e7eb]' : 'border-white/[0.06]'} focus-visible:outline-none focus-visible:ring-2 ${ring} rounded`}
                    aria-expanded={link.items ? mobileExpanded === link.id : undefined}
                    aria-controls={mobileExpanded === link.id ? `mobile-menu-${link.id}` : undefined}
                    onClick={() => {
                      if (link.items) {
                        setMobileExpanded(mobileExpanded === link.id ? null : link.id);
                      } else if (link.route) {
                        navigateTo(href(link.route, lang));
                      }
                    }}
                  >
                    <span className={`type-body-lg font-medium ${isLight ? 'text-[#121212]' : 'text-white'}`}>{t(`nav.${link.id}`)}</span>
                    {link.items && (
                      <ChevronDown
                        className={`h-4 w-4 ${isLight ? 'text-[#121212]/40' : 'text-white/40'}`}
                        style={{
                          transform: mobileExpanded === link.id ? 'rotate(180deg)' : 'rotate(0deg)',
                          transition: 'transform 0.3s ease',
                        }}
                      />
                    )}
                  </button>

                  {/* Expanded sub-items */}
                  {link.items && mobileExpanded === link.id && (
                    <div id={`mobile-menu-${link.id}`} className="pl-4 pb-2">
                      {link.items.map((id) => (
                        <button
                          key={id}
                          className={`type-body w-full text-left py-3 ${isLight ? 'text-[#4B4B4B] hover:text-[#121212]' : 'text-white/60 hover:text-white'} transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ${ring} rounded`}
                          onClick={() => navigateTo(itemHref(id, lang))}
                        >
                          {t(`nav.links.${labelKey(id)}`)}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile CTA */}
            <div className="mt-auto pt-8 pb-4 flex flex-col gap-4">
              {/* Language toggle */}
              <div className={`flex items-center rounded-full p-[3px] border self-start ${isLight ? 'border-black/[0.08] bg-black/[0.03]' : 'border-white/[0.08] bg-white/[0.04]'}`}>
                {(['en', 'it'] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => switchLang(l)}
                    className="type-body-sm rounded-full px-5 py-1.5 font-medium transition-all duration-200"
                    style={{ color: lang === l ? textColor : (isLight ? '#4B4B4B' : 'rgba(255,255,255,0.6)'), background: lang === l ? (isLight ? 'rgba(0,0,0,0.08)' : 'rgba(255,255,255,0.15)') : 'transparent' }}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>

              <Button
                variant="primary"
                mode={navCtaMode}
                onClick={() => { trackBookDemo(); navigateTo(href('book-meeting', lang)); }}
                className="w-full"
              >
                {t('nav.bookDemo')}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
}
