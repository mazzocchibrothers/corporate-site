import { getLocale, getTranslations } from 'next-intl/server';
import {
  ArrowDown,
  ArrowUpRight,
  Calendar,
  MapPin,
  Play,
} from 'lucide-react';
import Navbar from '@/components/landing/Navbar';
import Footer from '@/components/Footer';
import { Reveal } from '@/components/ui/reveal';
import { href } from '@/i18n/routes';
import TalentPioneersCarousel from '@/components/customers/TalentPioneersCarousel';
import TalentPioneersContactForm from '@/components/customers/TalentPioneersContactForm';
import { HeroCopy } from '@/components/ui/hero-copy';
import { Button, SECONDARY_ON_LIGHT } from '@/components/ui/button';
import { PioneersCollage } from '@/components/customers/PioneersCollage';

const EYEBROW = 'type-eyebrow';

type DayToDayItem =
  | { id: string; kind: 'story'; storyRoute: string; bgImage: string }
  | { id: string; kind: 'quote'; storyRoute: string };

type Translate = ((key: string) => string) & {
  has: (key: string) => boolean;
  raw: (key: string) => unknown;
};

// The design alternates real customer stories with quotes from Talent
// Pioneers members who are themselves customers — both link to that
// customer's full case study. Order, kind and routing are layout, not copy,
// so they live in code and only the strings come from the catalogue.
const DAY_TO_DAY_ITEMS: DayToDayItem[] = [
  { id: 'credem', kind: 'story', storyRoute: 'customers/credem', bgImage: '/logos/customer-story-cover-credem.avif' },
  { id: 'carrefour', kind: 'quote', storyRoute: 'customers/carrefour' },
  { id: 'europAssistance', kind: 'story', storyRoute: 'customers/europ-assistance', bgImage: '/logos/customer-story-cover-europ-assistance.avif' },
  { id: 'subdued', kind: 'quote', storyRoute: 'customers/subdued' },
  { id: 'fidiaFarmaceutici', kind: 'story', storyRoute: 'customers/fidia-farmaceutici', bgImage: '/logos/customer-story-cover-fidia-farmaceutici.avif' },
  { id: 'luca', kind: 'quote', storyRoute: 'customers/mediaset' },
  { id: 'unicomm', kind: 'story', storyRoute: 'customers/unicomm', bgImage: '/logos/customer-story-cover-unicomm.avif' },
  { id: 'alberto', kind: 'quote', storyRoute: 'customers/adr' },
];

const CHAPTERS = [
  { id: 'chapter01', bgImage: '/logos/talent-pioneers-chapter-01.avif' },
  { id: 'chapter02', bgImage: '/logos/talent-pioneers-chapter-02.avif' },
];

const PAST_STAGES = [
  { id: 'retailExecutiveSummit', bgImage: '/logos/talent-pioneers-stage-retail-executive-summit.avif' },
  { id: 'hrTechEurope', bgImage: '/logos/talent-pioneers-stage-hrtech-europe.avif' },
  { id: 'hrTechnologiesUk', bgImage: '/logos/talent-pioneers-stage-hrtech-uk.avif' },
  { id: 'retailSummit', bgImage: '/logos/talent-pioneers-stage-retail-summit.avif' },
  { id: 'hrCoreBarcelona', bgImage: '/logos/talent-pioneers-stage-hrcore-barcelona.avif' },
  { id: 'hrCoreNordics', bgImage: '/logos/talent-pioneers-stage-hrcore-nordics.avif' },
];

const UPCOMING_EVENTS = [
  { id: 'forumHr', url: 'https://comunicazioneitaliana.it/eventi/forum-hr-26' },
  { id: 'hrCoreLab', url: 'https://www.hrcorelab.com/' },
  { id: 'hrTechEurope', url: 'https://www.hrtecheurope.com/' },
];

// `light`: the quote card sits on a white section and takes the tag pill; the
// video cards keep the dark pill, which sits on a photo.
function Badge({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return light ? (
    <div className="flex items-center rounded-full border border-[#e5e7eb] bg-[#f1f5f9] px-3 py-1.5">
      <span className="type-caption text-[#4B4B4B]">{children}</span>
    </div>
  ) : (
    <div className="flex items-center rounded-full border border-white/15 bg-black/40 px-3 py-1.5 backdrop-blur-sm">
      <span className="type-caption text-white">{children}</span>
    </div>
  );
}

function CardFooter({
  name,
  company,
  linkLabel,
  light = false,
}: {
  name?: string;
  company: string;
  linkLabel: string;
  light?: boolean;
}) {
  return (
    <div className="flex w-full flex-col gap-4">
      <div className="flex flex-col">
        {name && <p className={`type-body-sm ${light ? 'text-[#4B4B4B]' : 'text-white/80'}`}>{name}</p>}
        <p className={`font-display text-[24px] font-semibold leading-[1.25] tracking-[-0.48px] ${light ? 'text-[#121212]' : 'text-white/90'}`}>{company}</p>
      </div>
      <div className="flex items-center gap-1.5">
        <span className={`type-body font-medium ${light ? 'text-[#4B4DF7]' : 'text-[#6b7dff]'}`}>{linkLabel}</span>
        <ArrowUpRight className={`h-4 w-4 ${light ? 'text-[#4B4DF7]' : 'text-[#6b7dff]'}`} aria-hidden="true" />
      </div>
    </div>
  );
}

function DayToDayCard({
  item,
  t,
  lang,
}: {
  item: DayToDayItem;
  t: Translate;
  lang: string;
}) {
  const badgesKey = `dayToDay.items.${item.id}.titleBadges`;
  const badges = t.has(badgesKey) ? (t.raw(badgesKey) as string[]) : [t(`dayToDay.items.${item.id}.title`)];
  const nameKey = `dayToDay.items.${item.id}.name`;
  const name = t.has(nameKey) ? t(nameKey) : undefined;
  const company = t(`dayToDay.items.${item.id}.company`);

  if (item.kind === 'quote') {
    return (
      <a
        href={href(item.storyRoute, lang)}
        className="group flex h-[420px] w-[300px] shrink-0 flex-col gap-6 rounded-2xl border border-[#e5e7eb] bg-[#f7f7f7] p-6 transition-shadow duration-300 hover:shadow-[0_24px_48px_-24px_rgba(18,18,18,0.18)] focus-visible:shadow-[0_24px_48px_-24px_rgba(18,18,18,0.18)] md:h-[453px] md:w-[340px]"
      >
        <div className="flex w-full items-start gap-2">
          {badges.map((badge) => (
            <Badge key={badge} light>{badge}</Badge>
          ))}
        </div>
        <div className="flex w-full flex-1 flex-col gap-2">
          <img src="/logos/talent-pioneers-quote-icon.svg" alt="" loading="lazy" decoding="async" className="h-6 w-6" />
          <p className="type-body font-medium italic text-[#121212]">
            &ldquo;{t(`dayToDay.items.${item.id}.quote`)}&rdquo;
          </p>
        </div>
        <CardFooter name={name} company={company} linkLabel={t('dayToDay.readStory')} light />
      </a>
    );
  }

  return (
    <a
      href={href(item.storyRoute, lang)}
      className="group relative flex h-[420px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-white/[0.08] md:h-[453px] md:w-[340px]"
    >
      <img
        src={item.bgImage}
        alt=""
        draggable={false}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 size-full object-cover opacity-80 transition-transform duration-500 group-hover:scale-105 group-focus-visible:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/20" />
      <div className="absolute left-6 top-6 flex items-start gap-2">
        {badges.map((badge) => (
          <Badge key={badge}>{badge}</Badge>
        ))}
      </div>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex size-14 items-center justify-center rounded-full bg-white/90 shadow-lg transition-transform duration-300 group-hover:scale-110 group-focus-visible:scale-110">
          <Play className="h-5 w-5 pl-0.5 text-[#121212]" fill="currentColor" aria-hidden="true" />
        </div>
      </div>
      <div className="absolute inset-x-6 bottom-6">
        <CardFooter name={name} company={company} linkLabel={t('dayToDay.watchClip')} />
      </div>
    </a>
  );
}

function DayToDayCarousel({
  items,
  t,
  lang,
}: {
  items: DayToDayItem[];
  t: Translate;
  lang: string;
}) {
  const cards = () => items.map((item) => <DayToDayCard key={item.id} item={item} t={t} lang={lang} />);

  return (
    <TalentPioneersCarousel className="px-5 md:px-8 lg:px-12 tablet:px-8">
      <div className="flex items-stretch gap-5 shrink-0 pr-5">{cards()}</div>
      <div className="flex items-stretch gap-5 shrink-0 pr-5" aria-hidden inert>{cards()}</div>
    </TalentPioneersCarousel>
  );
}

export default async function TalentPioneersPage() {
  const [t, lang] = await Promise.all([
    getTranslations('customers.talent-pioneers'),
    getLocale(),
  ]);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="section-light min-h-screen flex flex-col justify-center px-5 md:px-8 lg:px-12 tablet:px-8 pt-24 pb-16 tablet:min-h-0 tablet:pt-[168px] tablet:pb-[88px]">
          <div className="max-w-[1400px] mx-auto w-full grid md:grid-cols-2 tablet:grid-cols-1 gap-10 md:gap-16 items-center">
            <Reveal hero y={24}>
              <p className={`${EYEBROW} text-[#4B4DF7]`}>{t('hero.eyebrow')}</p>
              <HeroCopy stackOnTablet>
                <h1 className="pt-6 text-[48px] md:text-[58px] font-semibold leading-[1.1] tracking-[-1.6px] text-[#121212]">
                  {t.rich('hero.headline', {
                    hl: (chunks) => (
                      <span className="whitespace-nowrap">{chunks}</span>
                    ),
                  })}
                </h1>
                <p className="type-body-lg hero-subtitle pt-6 text-[#4B4B4B]">{t('hero.subtitle')}</p>
              </HeroCopy>
              <Button asChild variant="secondary" mode="light" className={`group mt-8 ${SECONDARY_ON_LIGHT}`}>
                <a
                  href="#meet-the-pioneers"
                >
                  <span>{t('hero.cta')}</span>
                  <ArrowDown aria-hidden="true" className="transition-transform duration-500 group-hover:translate-y-0.5 group-focus-visible:translate-y-0.5" />
                </a>
              </Button>
            </Reveal>
            {/* Drawn in code on a transparent background: the video it replaces
                (/logos/talent-pioneers-hero.*) has a black backdrop baked in. */}
            <Reveal hero y={24} delay={0.1}>
              {/* Square: stacked on tablet it would be as tall as the content is
                  wide (968px at 1032, 1302px on a landscape iPad Pro). It has no
                  landscape arrangement, so it is capped at 60% of the screen
                  height and centred. */}
              <PioneersCollage className="tablet:mx-auto tablet:max-w-[60vh]" />
            </Reveal>
          </div>
        </section>

        {/* Why Talent Pioneers */}
        <section className="section-breathe min-h-screen tablet:min-h-0 flex flex-col justify-center bg-[#F7F7F7] px-5 md:px-8 lg:px-12 tablet:px-8 py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto w-full grid md:grid-cols-2 gap-10 md:gap-16 items-center">
            <Reveal y={24}>
              <p className={`${EYEBROW} text-[#4b4df7]`}>{t('why.eyebrow')}</p>
              <div className="font-display pt-8 flex flex-col gap-6 text-[22px] md:text-[24px] font-semibold leading-[1.25] tracking-[-0.48px]">
                <p className="text-[#1e1e1e]">
                  {t.rich('why.paragraph1', {
                    dim: (chunks) => <span className="font-medium text-[#4b4b4b]">{chunks}</span>,
                  })}
                </p>
                <p className="text-[#1e1e1e]">
                  {t.rich('why.paragraph2', {
                    dim: (chunks) => <span className="font-medium text-[#4b4b4b]">{chunks}</span>,
                  })}
                </p>
              </div>
            </Reveal>
            <Reveal y={24} delay={0.1}>
              <img
                src="/logos/talent-pioneers-why.avif"
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[1304/870] w-full rounded-3xl object-cover"
              />
            </Reveal>
          </div>
        </section>

        {/* The day-to-day */}
        <section id="meet-the-pioneers" className="section-light min-h-screen tablet:min-h-0 flex flex-col justify-center px-5 md:px-8 lg:px-12 tablet:px-8 py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto w-full">
            <Reveal y={24} className="w-full">
              <p className={`${EYEBROW} text-[#4B4DF7]`}>{t('dayToDay.eyebrow')}</p>
              <h2 className="max-w-[880px] pt-6 text-balance text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.02em] text-[#121212]">
                {t.rich('dayToDay.heading', {
                  accent: (chunks) => <span>{chunks}</span>,
                })}
              </h2>
            </Reveal>
            {/* The strip runs out to the section's edge, into the gutter, and
                its padding puts the first card back on the content edge. */}
            {/* Not in a <Reveal>: the strip is masked and animated, and mobile
                Safari stops repainting it when an ancestor's transform toggles
                (CLAUDE.md, Conventions). */}
            <div className="pt-12 -mx-5 md:-mx-8 lg:-mx-12 tablet:-mx-8">
              <DayToDayCarousel items={DAY_TO_DAY_ITEMS} t={t} lang={lang} />
            </div>
          </div>
        </section>

        {/* The Chapters */}
        <section className="section-breathe bg-[#F7F7F7] px-5 md:px-8 lg:px-12 tablet:px-8 py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto w-full">
            <Reveal y={24} className="w-full">
              <p className={`${EYEBROW} text-[#4b4df7]`}>{t('chapters.eyebrow')}</p>
              <h2 className="max-w-[880px] pt-6 text-balance text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
                <span className="text-[#121212]">{t('chapters.heading')}</span>{' '}
                <span>{t('chapters.headingAccent')}</span>
              </h2>
              <p className="max-w-[880px] type-body-lg pt-5 font-medium text-[#121212]/80">{t('chapters.paragraph')}</p>
            </Reveal>
            <div className="pt-12 grid md:grid-cols-2 gap-8">
              {CHAPTERS.map((chapter, i) => (
                <Reveal key={chapter.id} y={24} delay={i * 0.1}>
                  <div
                    className="relative flex aspect-[636/397] w-full items-end justify-between overflow-hidden rounded-2xl p-8"
                    style={{ backgroundImage: 'linear-gradient(148deg, #4B4DF7 0%, #7B4DFF 52%, #FF5656 100%)' }}
                  >
                    {chapter.bgImage && (
                      <img src={chapter.bgImage} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/85" style={{ backgroundImage: 'linear-gradient(to bottom, transparent 43%, rgba(0,0,0,0.85))' }} />
                    <div className="relative flex flex-col items-start gap-2">
                      <img src="/logos/skillvue-wordmark.svg" alt="Skillvue" className="h-4 w-auto shrink-0" />
                      <p className="font-display text-[24px] md:text-[32px] font-bold uppercase text-white">{t('chapters.cardLabel')}</p>
                    </div>
                    <p className="type-body-sm relative font-semibold uppercase text-white/70">
                      {t(`chapters.items.${chapter.id}.label`)}
                    </p>
                  </div>
                  <div className="flex items-center gap-5 pt-5">
                    <span className="type-body-sm flex items-center gap-1.5 text-[#121212]/55">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {t(`chapters.items.${chapter.id}.date`)}
                    </span>
                    <span className="type-body-sm flex items-center gap-1.5 text-[#121212]/55">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                      {t(`chapters.items.${chapter.id}.location`)}
                    </span>
                  </div>
                  <p className="type-body max-w-[448px] pt-3 text-[#121212]/80">
                    {t(`chapters.items.${chapter.id}.description`)}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* On the biggest stages */}
        <section className="section-light px-5 md:px-8 lg:px-12 tablet:px-8 py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto w-full">
            <Reveal y={24} className="w-full">
              <p className={`${EYEBROW} text-[#4B4DF7]`}>{t('stages.eyebrow')}</p>
              <h2 className="max-w-[880px] pt-6 text-balance text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
                <span className="text-[#121212]">{t('stages.heading')}</span>{' '}
                <span className="text-[#121212]">{t('stages.headingAccent')}</span>
              </h2>
            </Reveal>

            <Reveal y={24} delay={0.1} className="pt-16">
              <p className="type-eyebrow text-[#4B4DF7]">{t('stages.pastLabel')}</p>
              <div className="pt-5 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                {PAST_STAGES.map((stage) => (
                  <div
                    key={stage.id}
                    className="relative flex aspect-[248/310] items-end overflow-hidden rounded-2xl border border-[#e5e7eb] p-5"
                  >
                    <img src={stage.bgImage} alt="" loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-b from-black/0 to-black/50" />
                    <p className="type-body-bold relative text-white">{t(`stages.past.${stage.id}`)}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal y={24} delay={0.15} className="pt-16">
              <p className="type-eyebrow text-[#4B4DF7]">{t('stages.upcomingLabel')}</p>
              <div className="pt-4 border-t border-[#e5e7eb]">
                {UPCOMING_EVENTS.map((event) => (
                  <a
                    key={event.id}
                    href={event.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex flex-col gap-2 border-b border-[#e5e7eb] py-5 sm:flex-row sm:items-center sm:gap-8"
                  >
                    <span className="type-code w-32 shrink-0 text-[#707070]">
                      {t(`stages.upcoming.${event.id}.date`)}
                    </span>
                    <span className="type-body-bold flex-1 text-[#121212]">
                      {t(`stages.upcoming.${event.id}.title`)}{' '}
                      <span className="font-normal text-[#707070]">— {t(`stages.upcoming.${event.id}.location`)}</span>
                    </span>
                    <span className="type-body-sm flex shrink-0 items-center gap-1.5 font-medium text-[#4B4DF7] group-hover:text-[#3133E7] group-focus-visible:text-[#3133E7]">
                      {t('stages.visitWebsite')}
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </a>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* Get in touch: grey section after the white "biggest stages", white card */}
        <section className="section-breathe px-5 md:px-8 lg:px-12 tablet:px-8 py-16 md:py-24">
          <div className="max-w-[1400px] mx-auto w-full">
            <Reveal
              y={24}
              className="rounded-3xl border border-[#e5e7eb] bg-white p-8 md:p-20"
            >
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                  <h2 className="max-w-[880px] text-balance text-[clamp(1.8rem,4vw,3rem)] font-semibold leading-[1.1] tracking-[-0.02em]">
                    <span className="text-[#121212]">{t('contact.heading')}</span>{' '}
                    <span className="text-[#121212]">{t('contact.headingAccent')}</span>
                  </h2>
                  <p className="max-w-[880px] type-body-lg pt-5 text-[#4B4B4B]">{t('contact.paragraph')}</p>
                </div>
                <TalentPioneersContactForm />
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
