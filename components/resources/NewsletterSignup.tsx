'use client';

import { useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ClosingPanel } from '@/components/shared/ClosingPanel';
import { styleHubspotForm } from '@/components/shared/hubspot-form-theme';
import { trackLead } from '@/components/shared/track-lead';
import { SKILLS_SIGNAL_FORM } from '@/data/newsletter';

const TARGET = 'skills-signal-form';

/**
 * The insights listing's closing: a signup for The Skills Signal in place of
 * the demo button. The shared light closing panel, with the HubSpot form as
 * its action. Only the heading and the sentence are the site's copy; the
 * field, the consent text, the button and the error and thank-you messages
 * are the form's own, edited in HubSpot, in the visitor's language.
 */
export function NewsletterSignup() {
  const t = useTranslations('resources.insights.newsletter');
  const locale = useLocale();
  const formId = SKILLS_SIGNAL_FORM[locale === 'it' ? 'it' : 'en'];
  const ref = useRef<HTMLDivElement>(null);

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
          // HubSpot's iframe is titled after its own form id; name it for a screen reader.
          ref.current?.querySelector('iframe')?.setAttribute('title', t('formLabel'));
        },
        onFormSubmitted: () => trackLead('resources/insights/newsletter'),
      });
    };
    document.body.appendChild(script);
    return () => {
      script.remove();
      if (ref.current) ref.current.innerHTML = '';
    };
  }, [formId, t]);

  return (
    <ClosingPanel
      id="newsletter"
      testId="insights-newsletter"
      heading={t('heading')}
      body={t('body')}
      action={formId ? <div id={TARGET} ref={ref} className="w-full max-w-[480px] text-left" style={{ minHeight: '160px' }} /> : <></>}
    />
  );
}
