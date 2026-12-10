import { getTranslations } from 'next-intl/server';
import { Reveal } from '@/components/ui/reveal';
import { Illustration, Window } from '@/components/assess/visuals/frame';
import { EASE } from '@/components/science/reveal-ease';
import { GAP } from '@/components/science/parts';

/** The pass bars: one cell per skill, all passing. */
const CELLS_24 = Array.from({ length: 24 }, (_, i) => i);

// The three proofs: research, the benchmark, the clients’ scores.
export default async function ScienceProofs() {
  const t = await getTranslations('science');

  return (
    <section id="proofs" className="py-16 md:py-[88px] lg:py-[112px] section-light scroll-mt-20" style={{ background: "#ffffff", borderTop: "1px solid #e5e7eb" }}>
      <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 tablet:px-8">
        <Reveal as="div" y={24} duration={0.8} ease={EASE} style={{ margin: "0 auto", maxWidth: "880px", display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", textAlign: "center" }}>
          <p className="type-eyebrow" style={{ color: "#707070" }}>
            {t('proofs.eyebrow')}
          </p>
          <h2 className="font-semibold tracking-[-0.02em] text-[clamp(1.8rem,4vw,3rem)] leading-[1.1]" style={{ color: "#121212" }}>
            {t('proofs.title')}
          </h2>
        </Reveal>
        <div style={{ margin: "64px auto 0", maxWidth: "1144px", display: "flex", flexDirection: "column", gap: 0 }}>
          {/* Proof 1 */}
          <article style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "40px" }}>
            <Reveal as="div" y={24} duration={0.8} ease={EASE} delay={0.00} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="type-eyebrow" style={{ color: "#707070" }}>
                {t('proofs.p1.label')}
              </p>
              <h3 className="font-semibold text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em]" style={{ color: "#121212" }}>
                {t('proofs.p1.title')}
              </h3>
              <p className="type-body-lg" style={{ color: "#4B4B4B" }}>
                {t('proofs.p1.lead')}
              </p>
            </Reveal>
            <Reveal as="div" y={24} duration={0.8} ease={EASE} delay={0.08} className="self-start">
              <Illustration label={t('aria.foundations')}>
              <Window title={t('proofs.p1.windowTitle')} fade={90}>
                <div className="p-4 sm:p-6">
                  {/* Below sm the pills wrap and the card keeps a minimum width, so the framework name is never clipped. */}
                  <div className="grid grid-cols-[minmax(0,auto)_24px_minmax(120px,1fr)] items-center sm:grid-cols-[auto_48px_minmax(0,1fr)]">
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "24px" }}>
                      <span className="type-caption whitespace-normal rounded-[14px] text-right sm:whitespace-nowrap sm:rounded-full" style={{ display: "block", width: "fit-content", border: "1px solid rgba(0,0,0,0.1)", background: "#ffffff", padding: "6px 12px", color: "#121212", fontWeight: 500 }}>
                        {t('proofs.p1.refs.0')}
                      </span>
                      <span className="type-caption whitespace-normal rounded-[14px] text-right sm:whitespace-nowrap sm:rounded-full" style={{ display: "block", width: "fit-content", border: "1px solid rgba(0,0,0,0.1)", background: "#ffffff", padding: "6px 12px", color: "#121212", fontWeight: 500 }}>
                        {t('proofs.p1.refs.1')}
                      </span>
                    </div>
                    <svg style={{ width: "100%", height: "100%", minHeight: "132px" }} viewBox="0 0 48 132" preserveAspectRatio="none" fill="none" aria-hidden="true">
                      <path d="M0 39 C 24 39, 24 66, 48 66" stroke="#D9DAFF" strokeWidth="1.5" vectorEffect="non-scaling-stroke"></path>
                      <path d="M0 93 C 24 93, 24 66, 48 66" stroke="#D9DAFF" strokeWidth="1.5" vectorEffect="non-scaling-stroke"></path>
                    </svg>
                    <div style={{ padding: "12px", borderRadius: "8px", background: "#ffffff", boxShadow: "0 0 0 1px rgba(30,30,80,0.06)", display: "flex", flexDirection: "column", gap: "8px" }}>
                      <span className="type-body-sm" style={{ display: "flex", alignItems: "center", gap: "8px", color: "#121212", fontWeight: 500 }}>
                        <i style={{ width: "8px", height: "8px", borderRadius: "9999px", background: "#4B4DF7" }}></i>
                        {t('proofs.p1.framework')}
                      </span>
                      <span className="type-caption" style={{ color: "#707070" }}>
                        {t('proofs.p1.skills')}
                      </span>
                      <span style={{ position: "relative", display: "flex", gap: "2px", minWidth: 0, flex: 1 }}>
                        <i style={{ flex: 1, height: "6px", borderRadius: "2px", background: "#D9DAFF" }}></i>
                        <i style={{ flex: 1, height: "6px", borderRadius: "2px", background: "#A9AAFF" }}></i>
                        <i style={{ flex: 1, height: "6px", borderRadius: "2px", background: "#8385FF" }}></i>
                        <i style={{ flex: 1, height: "6px", borderRadius: "2px", background: "#6366F8" }}></i>
                        <i style={{ flex: 1, height: "6px", borderRadius: "2px", background: "#4B4DF7" }}></i>
                      </span>
                    </div>
                  </div>
                </div>
              </Window>
              </Illustration>
            </Reveal>
          </article>
          {/* Proof 2 */}
          <article style={{ marginTop: "64px", paddingTop: "64px", borderTop: "1px solid #e5e7eb", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "40px" }}>
            <Reveal as="div" y={24} duration={0.8} ease={EASE} delay={0.00} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="type-eyebrow" style={{ color: "#707070" }}>
                {t('proofs.p2.label')}
              </p>
              <h3 className="font-semibold text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em]" style={{ color: "#121212" }}>
                {t('proofs.p2.title')}
              </h3>
              <p className="type-body-lg" style={{ color: "#4B4B4B" }}>
                {t('proofs.p2.lead')}
              </p>
              <ul style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <li style={{ display: "flex", gap: "12px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }}>
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                  <span className="type-body-sm" style={{ color: "#4B4B4B" }}>
                    {t('proofs.p2.points.0')}
                  </span>
                </li>
                <li style={{ display: "flex", gap: "12px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }}>
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                  <span className="type-body-sm" style={{ color: "#4B4B4B" }}>
                    {t('proofs.p2.points.1')}
                  </span>
                </li>
                <li style={{ display: "flex", gap: "12px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }}>
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                  <span className="type-body-sm" style={{ color: "#4B4B4B" }}>
                    {t('proofs.p2.points.2')}
                  </span>
                </li>
                <li style={{ display: "flex", gap: "12px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }}>
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                  <span className="type-body-sm" style={{ color: "#4B4B4B" }}>
                    {t('proofs.p2.points.3')}
                  </span>
                </li>
                <li style={{ display: "flex", gap: "12px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }}>
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                  <span className="type-body-sm" style={{ color: "#4B4B4B" }}>
                    {t('proofs.p2.points.4')}
                  </span>
                </li>
                <li style={{ display: "flex", gap: "12px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4B4DF7" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: "2px" }}>
                    <path d="M20 6 9 17l-5-5"></path>
                  </svg>
                  <span className="type-body-sm" style={{ color: "#4B4B4B" }}>
                    {t('proofs.p2.points.5')}
                  </span>
                </li>
              </ul>
              <div style={{ marginTop: "auto", paddingTop: "16px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <span className="type-body-sm" style={{ color: "#707070" }}>
                  {t('proofs.p2.meta')}
                </span>
              </div>
            </Reveal>
            <Reveal as="div" y={24} duration={0.8} ease={EASE} delay={0.08} className="self-start">
              <Window title={t('proofs.p2.windowTitle')} fade={90}>
                <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="type-caption" style={{ display: "block", color: "#121212", fontWeight: 500 }}>
                    {t('proofs.p2.resultsLabel')}
                  </span>
                  <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
                    <span className="font-display" style={{ fontSize: "24px", lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.01em", color: "#121212" }}>
                      {t('proofs.p2.results')}
                    </span>
                    <span className="type-body-sm" style={{ color: "#4B4B4B" }}>
                      {t('proofs.p2.resultsNote')}
                    </span>
                  </div>
                  <div role="img" aria-label={t('aria.confirmed')} style={{ display: "flex", gap: "2px" }}>
                    {CELLS_24.map((i) => (
                      <i key={i} style={{ flex: 1, height: "6px", borderRadius: "2px", background: "#4B4DF7" }}></i>
                    ))}
                  </div>
                </div>
                <div style={{ padding: "20px 24px", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="type-caption" style={{ display: "block", color: "#121212", fontWeight: 500 }}>
                    {t('proofs.p2.aiLabel')}
                  </span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "12px 40px" }}>
                    <div>
                      <span className="font-display" style={{ fontSize: "24px", lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.01em", color: "#121212" }}>
                        {t('proofs.p2.correlation')}
                      </span>
                      <span className="type-caption" style={{ display: "block", color: "#4B4B4B", fontWeight: 400 }}>
                        {t('proofs.p2.correlationLabel')}
                      </span>
                    </div>
                    <div>
                      <span className="font-display" style={{ fontSize: "24px", lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.01em", color: "#121212" }}>
                        {t('proofs.p2.agreement')}
                      </span>
                      <span className="type-caption" style={{ display: "block", color: "#4B4B4B", fontWeight: 400 }}>
                        {t('proofs.p2.agreementLabel')}
                      </span>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "20px 24px", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="type-caption" style={{ display: "block", color: "#121212", fontWeight: 500 }}>
                    {t('proofs.p2.fairness')}
                  </span>
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    <span className="type-body-sm" style={{ display: "flex", minHeight: "44px", boxSizing: "border-box", alignItems: "center", justifyContent: "space-between", gap: "10px", borderRadius: "8px", padding: "8px 12px", background: "#F7F7F7", color: "#121212" }}>
                      <span>
                        {t('proofs.p2.rows.0')}
                      </span>
                      <span style={{ color: "#4B4B4B" }}>
                        {t('proofs.p2.passed')}
                      </span>
                    </span>
                    <span className="type-body-sm" style={{ display: "flex", minHeight: "44px", boxSizing: "border-box", alignItems: "center", justifyContent: "space-between", gap: "10px", borderRadius: "8px", padding: "8px 12px", background: "#F7F7F7", color: "#121212" }}>
                      <span>
                        {t('proofs.p2.rows.1')}
                      </span>
                      <span style={{ color: "#4B4B4B" }}>
                        {t('proofs.p2.passed')}
                      </span>
                    </span>
                    <span className="type-body-sm" style={{ display: "flex", minHeight: "44px", boxSizing: "border-box", alignItems: "center", justifyContent: "space-between", gap: "10px", borderRadius: "8px", padding: "8px 12px", background: "#F7F7F7", color: "#121212" }}>
                      <span>
                        {t('proofs.p2.rows.2')}
                      </span>
                      <span style={{ color: "#4B4B4B" }}>
                        {t('proofs.p2.passed')}
                      </span>
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "14px 24px", background: "#fafafa", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                  <span className="type-caption" style={{ color: "#121212", fontWeight: 500 }}>
                    {t('proofs.p2.footPeople')}
                  </span>
                  <span className="type-caption" style={{ color: "#707070" }}>
                    {t('proofs.p2.footAssessors')}
                  </span>
                </div>
              </Window>
            </Reveal>
          </article>
          {/* Proof 3 */}
          <article style={{ marginTop: "64px", paddingTop: "64px", borderTop: "1px solid #e5e7eb", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "40px" }}>
            <Reveal as="div" y={24} duration={0.8} ease={EASE} delay={0.00} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <p className="type-eyebrow" style={{ color: "#707070" }}>
                {t('proofs.p3.label')}
              </p>
              <h3 className="font-semibold text-[28px] md:text-[34px] leading-[1.15] tracking-[-0.02em]" style={{ color: "#121212" }}>
                {t('proofs.p3.title')}
              </h3>
              {/* The design sets most of this line at 16px inside an 18px paragraph
                  (a pasted span); it is drawn at 16px throughout, like the two below. */}
              <p className="type-body" style={{ color: "#4B4B4B" }}>
                {t('proofs.p3.lead')}
              </p>
              <p className="type-body" style={{ color: "#4B4B4B" }}>
                {t('proofs.p3.body')}
              </p>
              <p className="type-body" style={{ color: "#4B4B4B" }}>
                {t('proofs.p3.scale')}
              </p>
              <div style={{ marginTop: "auto", paddingTop: "16px", display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                <span className="type-body-sm" style={{ color: "#707070" }}>
                  {t('proofs.p3.meta')}
                </span>
              </div>
            </Reveal>
            <Reveal as="div" y={24} duration={0.8} ease={EASE} delay={0.08} className="self-start">
              <Window title={t('proofs.p3.windowTitle')} fade={90}>
                <div role="img" aria-label={t('aria.passing')} style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <span aria-hidden="true" className="type-caption" style={{ display: "block", color: "#121212", fontWeight: 500 }}>
                    {t('proofs.p3.checks')}
                  </span>
                  <div aria-hidden="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "baseline", gap: "4px 8px" }}>
                    <span className="font-display" style={{ fontSize: "24px", lineHeight: 1.2, fontWeight: 600, letterSpacing: "-0.01em", color: "#121212" }}>
                      {t('proofs.p3.checksValue')}
                    </span>
                    <span className="type-body-sm" style={{ color: "#4B4B4B" }}>
                      {t('proofs.p3.checksNote')}
                    </span>
                  </div>
                </div>
                <div role="img" aria-label={t('aria.scale')} style={{ padding: "20px 24px", borderTop: "1px solid rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <div aria-hidden="true" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
                    <span className="type-caption" style={{ color: "#121212", fontWeight: 500 }}>
                      {t('proofs.p3.example')}
                    </span>
                    <span className="type-caption" style={{ color: "#707070" }}>
                      {t('proofs.p3.range')}
                    </span>
                  </div>
                  <span aria-hidden="true" className="type-caption" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "4px 16px", color: "#4B4B4B" }}>
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <i style={{ width: "16px", height: "8px", borderRadius: "2px", background: "#4B4DF7" }}></i>
                      {t('proofs.p3.legend.score')}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <i style={{ width: "2px", height: "12px", borderRadius: "9999px", background: "#121212" }}></i>
                      {t('proofs.p3.legend.required')}
                    </span>
                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                      <i style={{ width: "16px", height: "8px", borderRadius: "2px", background: GAP }}></i>
                      {t('proofs.p3.legend.gap')}
                    </span>
                  </span>
                  <div aria-hidden="true" style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) minmax(96px, 1.4fr) 40px", alignItems: "end", gap: "12px", padding: "12px", borderRadius: "8px", background: "#F7F7F7" }}>
                    <span style={{ minWidth: 0 }}>
                      <span className="type-body-sm" style={{ display: "block", color: "#121212", fontWeight: 500 }}>
                        {t('proofs.p3.skill')}
                      </span>
                      <span className="type-caption" style={{ display: "block", color: "#707070" }}>
                        {t('proofs.p3.skillType')}
                      </span>
                    </span>
                    <span style={{ position: "relative", display: "flex", gap: "2px", minWidth: 0, paddingTop: "20px", marginBottom: "6px" }}>
                      <i style={{ flex: 1, height: "8px", borderRadius: "2px", background: "#4B4DF7" }}></i>
                      <i style={{ flex: 1, height: "8px", borderRadius: "2px", background: "#4B4DF7" }}></i>
                      <i style={{ flex: 1, height: "8px", borderRadius: "2px", background: "#4B4DF7" }}></i>
                      <i style={{ flex: 1, height: "8px", borderRadius: "2px", background: GAP }}></i>
                      <i style={{ flex: 1, height: "8px", borderRadius: "2px", background: "#ebebeb" }}></i>
                      <i style={{ position: "absolute", top: "16px", bottom: "-4px", left: "80%", width: "2px", transform: "translateX(-50%)", borderRadius: "9999px", background: "#121212" }}></i>
                      <span className="type-caption" style={{ position: "absolute", top: 0, left: "80%", transform: "translateX(-50%)", whiteSpace: "nowrap", color: "#121212", fontWeight: 500 }}>
                        {t('proofs.p3.required')}
                      </span>
                    </span>
                    <span className="type-body-sm" style={{ textAlign: "right", color: "#121212", fontWeight: 500, marginBottom: "2px" }}>
                      {t('proofs.p3.value')}
                    </span>
                  </div>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px", padding: "14px 24px", background: "#fafafa", borderTop: "1px solid rgba(0,0,0,0.06)" }}>
                  <span className="type-caption" style={{ color: "#121212", fontWeight: 500 }}>
                    {t('proofs.p3.footMeta')}
                  </span>
                </div>
              </Window>
            </Reveal>
          </article>
        </div>
      </div>
    </section>
  );
}
