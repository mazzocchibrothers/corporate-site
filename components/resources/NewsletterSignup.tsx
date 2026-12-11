'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Check } from 'lucide-react';
import { styleHubspotForm } from '@/components/shared/hubspot-form-theme';
import { trackLead } from '@/components/shared/track-lead';
import { SKILLS_SIGNAL_FORM } from '@/data/newsletter';

const TARGET = 'skills-signal-form';

/**
 * The ROI calculator's report form, redrawn on HubSpot's markup, on top of
 * the house form look (styleHubspotForm, whose 3:1 field border it keeps):
 * 48px fields with an 8px radius, labels with no required mark and fields
 * with no placeholder, as there; the fields two to a row (name and email),
 * the consent and the button full width under them. The button carries the
 * house arrow. Inside HubSpot's iframe, so the media query reads the form's
 * width: one column below 420px. HubSpot sizes the iframe to the form's box,
 * so the form keeps no margin of its own (HubSpot's 16px left the iframe that
 * much too short, and focusing the button scrolled the labels out of view) and
 * 4px of padding below for the button's focus ring.
 */
const FORM_CSS = `
.hs-form-required { display: none !important; }
.hs-form-field { margin-bottom: 0 !important; }
.hs-form-field > label { margin-bottom: 6px !important; color: #121212 !important; }
.hs-input:not([type=checkbox]):not([type=radio]) { height: 48px !important; padding: 0 14px !important; border-radius: 8px !important; }
.hs-input:not([type=checkbox]):not([type=radio])::placeholder { color: transparent !important; }
.hs-form { display: grid !important; grid-template-columns: minmax(0, 1fr) !important; gap: 16px !important; align-items: start !important; margin: 0 !important; padding-bottom: 4px !important; }
.legal-consent-container, .legal-consent-container p { color: #4b4b4b !important; }
.legal-consent-container .hs-form-booleancheckbox-display input { flex: none !important; width: 18px !important; height: 18px !important; margin-top: 1px !important; }
.hs_submit { margin-top: 8px !important; }
.hs_submit .hs-field-desc:empty { display: none !important; }
.hs_submit .actions { margin: 0 !important; padding: 0 !important; }
.hs-form .hs-button, .hs-form .hs-button:hover { padding-right: 52px !important; background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M5 12h14'/%3E%3Cpath d='m12 5 7 7-7 7'/%3E%3C/svg%3E") !important; background-repeat: no-repeat !important; background-position: right 28px center !important; background-size: 16px !important; }
@media (min-width: 420px) {
  .hs-form { grid-template-columns: repeat(2, minmax(0, 1fr)) !important; }
  .hs-form > :not(.hs-form-field), .hs-form > .hs_recaptcha { grid-column: 1 / -1 !important; }
}
`;

/**
 * The insights listing's closing: a signup for The Skills Signal in place of
 * the demo button, laid out like the ROI calculator's report form: heading and
 * sentence on the left, the HubSpot form on the right, stacked when the two
 * do not fit side by side. The fields, the consent text, the button and the
 * error messages are the form's own, edited in HubSpot, in each language. Once
 * it is sent, the form gives way to a one-line thank-you in the ROI form's
 * style; its words are the form's own inline message, read from HubSpot's
 * iframe, so they too are edited in HubSpot. When that text cannot be read or
 * is empty, the line says the site's own `thanks` from the catalogue instead,
 * so a sent form never leaves an empty box.
 */
export function NewsletterSignup() {
  const t = useTranslations('resources.insights.newsletter');
  const locale = useLocale();
  const formId = SKILLS_SIGNAL_FORM[locale === 'it' ? 'it' : 'en'];
  const ref = useRef<HTMLDivElement>(null);
  const resize = useRef<ResizeObserver | null>(null);
  // HubSpot's thank-you text, once the form is sent; null before.
  const [thanks, setThanks] = useState<string | null>(null);
  // A string, not `t`, in the effect's dependencies: the submit re-renders the
  // section, and that must not tear the form down and build it again.
  const formLabel = t('formLabel');

  useEffect(() => {
    if (!formId) return;
    const script = document.createElement('script');
    script.src = '//js.hsforms.net/forms/embed/v2.js';
    script.charset = 'utf-8';
    script.async = true;
    script.onload = () => {
      window.hbspt?.forms.create({
        portalId: '48438018',
        formId,
        region: 'eu1',
        target: `#${TARGET}`,
        onFormReady: () => {
          styleHubspotForm(ref.current, 'light');
          const frame = ref.current?.querySelector('iframe');
          const doc = frame?.contentDocument;
          if (doc && !doc.getElementById('skills-signal-layout')) {
            const style = doc.createElement('style');
            style.id = 'skills-signal-layout';
            style.textContent = FORM_CSS;
            doc.head.appendChild(style);
          }
          // HubSpot's iframe is titled after its own form id; name it for a screen reader.
          frame?.setAttribute('title', formLabel);
          // HubSpot grows the iframe late when an error message appears, and a
          // field focused in between scrolls the form inside it, labels out of
          // view. Keep the iframe exactly as tall as the form, as it changes.
          const form = doc?.querySelector('form');
          const Observer = doc?.defaultView?.ResizeObserver;
          if (frame && form && Observer) {
            resize.current?.disconnect();
            resize.current = new Observer(() => {
              frame.style.height = `${form.offsetHeight}px`;
              doc.scrollingElement?.scrollTo(0, 0);
            });
            resize.current.observe(form);
          }
        },
        onFormSubmitted: () => {
          trackLead('resources/insights/newsletter');
          // HubSpot writes its inline thank-you into the iframe as it calls
          // this; give it a few frames, then show its words outside.
          let tries = 0;
          const read = () => {
            const text = ref.current?.querySelector('iframe')?.contentDocument
              ?.querySelector('.submitted-message')?.textContent?.trim();
            if (text || ++tries > 30) setThanks(text || '');
            else window.requestAnimationFrame(read);
          };
          read();
        },
      });
    };
    document.body.appendChild(script);
    return () => {
      resize.current?.disconnect();
      script.remove();
      if (ref.current) ref.current.innerHTML = '';
    };
  }, [formId, formLabel]);

  return (
    <section id="newsletter" data-testid="insights-newsletter" className="section-light scroll-mt-[120px] py-16 md:py-[88px] lg:py-[104px]" aria-labelledby="newsletter-title">
      <div className="mx-auto grid max-w-[1240px] grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] items-start gap-x-16 gap-y-10 px-5 md:px-8 lg:px-12 tablet:px-8">
        <div className="flex max-w-[440px] flex-col gap-4">
          <h2 id="newsletter-title" className="font-semibold tracking-[-0.02em] text-[clamp(1.8rem,4vw,3rem)] leading-[1.1] text-[#121212]">{t('heading')}</h2>
          <p className="type-body text-[#4B4B4B]">{t('body')}</p>
        </div>
        {formId && (
          <div className="min-w-0">
            {/* -4px each side: the form's iframe keeps 4px of room for its focus
                rings, and the fields then line up with the heading. Hidden, not
                unmounted, once sent: HubSpot owns the nodes inside it. */}
            <div id={TARGET} ref={ref} className={thanks !== null ? 'hidden' : '-mx-1'} style={{ minHeight: '240px' }} />
            {thanks !== null && (
              <p role="status" data-testid="insights-newsletter-thanks" className="flex items-center gap-3 border-t border-[#121212] pt-5 font-display text-[20px] font-semibold leading-[1.25] tracking-[-0.01em] text-[#121212]">
                <Check aria-hidden="true" className="h-5 w-5 text-[#16a34a]" />
                {thanks || t('thanks')}
              </p>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
