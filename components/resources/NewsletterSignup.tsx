'use client';

import { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ClosingPanel } from '@/components/shared/ClosingPanel';
import { styleHubspotForm } from '@/components/shared/hubspot-form-theme';
import { trackLead } from '@/components/shared/track-lead';
import { SKILLS_SIGNAL_FORM } from '@/data/newsletter';

const TARGET = 'skills-signal-form';

/**
 * The signup's own layout, on top of the house form look: first name, last
 * name and email side by side, the consent and the button full width below
 * them. Inside HubSpot's iframe, so its media query reads the form's width:
 * one column below 560px.
 */
const ROW_CSS = `
@media (min-width: 560px) {
  .hs-form { display: grid !important; grid-template-columns: repeat(3, minmax(0, 1fr)) !important; column-gap: 12px !important; align-items: start !important; }
  .hs-form > :not(.hs_firstname):not(.hs_lastname):not(.hs_email) { grid-column: 1 / -1 !important; }
}
`;

/**
 * The insights listing's closing: a signup for The Skills Signal in place of
 * the demo button. The shared light closing panel, with the HubSpot form as
 * its action. The field, the consent text, the button and the error messages
 * are the form's own, edited in HubSpot; once it is sent, the form gives way
 * to the site's own one-line thank-you.
 */
export function NewsletterSignup() {
  const t = useTranslations('resources.insights.newsletter');
  const locale = useLocale();
  const formId = SKILLS_SIGNAL_FORM[locale === 'it' ? 'it' : 'en'];
  const ref = useRef<HTMLDivElement>(null);
  const [submitted, setSubmitted] = useState(false);
  // Strings, not `t`, in the effect's dependencies: the submit re-renders the
  // section, and that must not tear the form down and build it again.
  const thanks = t('thanks');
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
        region: 'na1',
        target: `#${TARGET}`,
        onFormReady: () => {
          styleHubspotForm(ref.current, 'light');
          const doc = ref.current?.querySelector('iframe')?.contentDocument;
          if (doc && !doc.getElementById('skills-signal-layout')) {
            const style = doc.createElement('style');
            style.id = 'skills-signal-layout';
            style.textContent = ROW_CSS;
            doc.head.appendChild(style);
          }
          // HubSpot's iframe is titled after its own form id; name it for a screen reader.
          ref.current?.querySelector('iframe')?.setAttribute('title', formLabel);
        },
        onFormSubmitted: () => {
          trackLead('resources/insights/newsletter');
          setSubmitted(true);
        },
        // The form is set in HubSpot to redirect to a thank-you page. Any
        // non-empty inline message stops that; the visitor sees the line
        // below, not this.
        inlineMessage: thanks,
      });
    };
    document.body.appendChild(script);
    return () => {
      script.remove();
      if (ref.current) ref.current.innerHTML = '';
    };
  }, [formId, thanks, formLabel]);

  return (
    <ClosingPanel
      id="newsletter"
      testId="insights-newsletter"
      heading={t('heading')}
      body={t('body')}
      action={
        formId ? (
          <div className="w-full max-w-[880px]">
            {/* Hidden, not unmounted: HubSpot owns the nodes inside it. */}
            <div id={TARGET} ref={ref} className={submitted ? 'hidden' : 'text-left'} style={{ minHeight: '160px' }} />
            {submitted && (
              <p role="status" data-testid="insights-newsletter-thanks" className="type-body-bold text-[#121212]">
                {thanks}
              </p>
            )}
          </div>
        ) : <></>
      }
    />
  );
}
