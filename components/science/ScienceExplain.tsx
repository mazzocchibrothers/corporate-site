import type React from 'react';
import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { Illustration, Window } from '@/components/assess/visuals/frame';
import { EASE } from '@/components/science/reveal-ease';

// Explain: every score shows its working.
export default async function ScienceExplain() {
  const t = await getTranslations('science');

  return (
    <section id="explain" className="py-16 md:py-[88px] lg:py-[112px] section-light scroll-mt-20" style={{ background: "#ffffff", borderTop: "1px solid #e5e7eb" }}>
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8">
        <div style={{ margin: "0 auto", maxWidth: "1144px", display: "flex", flexWrap: "wrap", gap: "48px 64px", alignItems: "center" }}>
          <Reveal as="div" y={24} duration={0.8} ease={EASE} style={{ flex: "1 1 420px", minWidth: 0, maxWidth: "560px" }}>
            <p className="type-eyebrow" style={{ color: "#707070" }}>
              {t('explain.eyebrow')}
            </p>
            <h2 className="font-semibold tracking-[-0.02em] text-[clamp(1.8rem,4vw,3rem)] leading-[1.1]" style={{ marginTop: "20px", color: "#121212" }}>
              {t('explain.title')}
            </h2>
            <ul style={{ marginTop: "32px", display: "flex", flexDirection: "column", gap: "16px" }}>
              <li style={{ display: "flex", gap: "14px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "4px" }}>
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                <span className="type-body" style={{ color: "#4B4B4B" }}>
                  {t('explain.points.0')}
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "4px" }}>
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                <span className="type-body" style={{ color: "#4B4B4B" }}>
                  {t('explain.points.1')}
                </span>
              </li>
              <li style={{ display: "flex", gap: "14px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "4px" }}>
                  <path d="M20 6 9 17l-5-5"></path>
                </svg>
                <span className="type-body" style={{ color: "#4B4B4B" }}>
                  {t('explain.points.2')}
                </span>
              </li>
            </ul>
          </Reveal>
          <Reveal as="div" y={24} duration={0.8} ease={EASE} delay={0.08} className="min-w-0 flex-[1_1_420px]">
            <Illustration label={t('aria.scoreCard')}>
              <Window title={t('explain.windowTitle')} fade={90}>
              <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between", gap: "12px" }}>
                  <p className="font-display" style={{ fontSize: "24px", lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.01em", color: "#121212" }}>
                    {t('explain.skill')}
                  </p>
                  <span className="type-caption" style={{ borderRadius: "9999px", background: "#F7F7F7", padding: "2px 10px", color: "#4B4B4B", fontWeight: 500 }}>
                    {t('explain.badge')}
                  </span>
                </div>
                <div>
                  <span style={{ display: "flex", gap: "2px", minWidth: 0, flex: 1 }}>
                    <i style={{ flex: 1, height: "10px", borderRadius: "2px", background: "#D9DAFF" }}></i>
                    <i style={{ flex: 1, height: "10px", borderRadius: "2px", background: "#A9AAFF" }}></i>
                    <i style={{ flex: 1, height: "10px", borderRadius: "2px", background: "#8385FF" }}></i>
                    <i style={{ flex: 1, height: "10px", borderRadius: "2px", background: "#6366F8" }}></i>
                    <i style={{ flex: 1, height: "10px", borderRadius: "2px", background: "#ebebeb" }}></i>
                  </span>
                  <div className="type-caption" style={{ marginTop: "8px", display: "flex", justifyContent: "space-between", color: "#707070" }}>
                    <span>
                      {t('explain.low')}
                    </span>
                    <span>
                      {t('explain.high')}
                    </span>
                  </div>
                </div>
                <div>
                  <span className="type-caption" style={{ display: "block", color: "#121212", fontWeight: 500 }}>
                    {t('explain.rationale')}
                  </span>
                  <div className="type-body-sm" style={{ marginTop: "10px", display: "flex", flexDirection: "column", gap: "8px", color: "#4B4B4B" }}>
                    {[0, 1].map((i) => (
                      <p key={i} style={{ display: "flex", alignItems: "flex-start" }}>
                        <Marker n={i + 1} />
                        <span>
                          {t.rich(`explain.reasons.${i}`, { b: (chunks) => <b style={{ fontWeight: 500, color: "#121212" }}>{chunks}</b> })}
                        </span>
                      </p>
                    ))}
                    <p style={{ color: "#707070" }}>
                      {t('explain.verdict')}
                    </p>
                  </div>
                </div>
                <div style={{ padding: "16px", borderRadius: "8px", border: "1px solid rgba(0,0,0,0.08)", background: "#fafafa" }}>
                  <span className="type-caption" style={{ display: "block", color: "#121212", fontWeight: 500 }}>
                    {t('explain.evidenceLabel')}
                  </span>
                  <p className="type-body-sm" style={{ marginTop: "10px", color: "#4B4B4B", lineHeight: 1.7 }}>
                    {t('explain.evidence.0')}{' '}
                    <Marker n={1} />
                    <Highlight>{t('explain.evidence.1')}</Highlight>{' '}
                    {t('explain.evidence.2')}{' '}
                    <Marker n={2} />
                    <Highlight>{t('explain.evidence.3')}</Highlight>{' '}
                    {t('explain.evidence.4')}
                  </p>
                </div>
              </div>
            </Window>
              </Illustration>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

// The numbered dot that ties a reason to the part of the answer it rests on.
function Marker({ n }: { n: number }) {
  return (
    <span className="type-caption" style={{ flexShrink: 0, display: "inline-flex", width: "18px", height: "18px", borderRadius: "9999px", background: "#4B4DF7", color: "#ffffff", fontWeight: 500, alignItems: "center", justifyContent: "center", verticalAlign: "1px", marginRight: "6px" }}>
      {n}
    </span>
  );
}

function Highlight({ children }: { children: React.ReactNode }) {
  return (
    <span style={{ background: "rgba(75,77,247,0.12)", borderRadius: "4px", padding: "1px 2px", color: "#121212", boxDecorationBreak: "clone", WebkitBoxDecorationBreak: "clone" }}>
      {children}
    </span>
  );
}
