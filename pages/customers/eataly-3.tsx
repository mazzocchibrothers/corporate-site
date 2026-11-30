// @ts-nocheck
import React, { useRef } from 'react';
import Footer from '@/components/Footer';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Users, Languages, Scale, TrendingUp, Target, Layers, Zap, Eye, Heart, CheckCircle, UserSearch, Store, Timer, ChartNoAxesCombined } from 'lucide-react';
import { useRouter } from 'next/router';
import Navbar from '@/components/landing/Navbar';
import SolutionFinalCTA from '@/components/shared/SolutionFinalCTA';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/i18n/LanguageContext';
import Head from 'next/head';

function Section({ children, className = '' }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div ref={ref} className={className} initial={{ opacity: 0, y: 25 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
      {children}
    </motion.div>
  );
}

// ─── BILINGUAL CONTENT ────────────────────────────────────────────────────────

const content = {
  it: {
    breadcrumb: 'Clienti',
    badge: 'CUSTOMER STORY',
    headline: {
      before: 'Eataly: come Integrare ',
      highlight1: 'Intelligenza Artificiale e tocco umano',
      middle: ' per costruire processi di selezione più efficaci, inclusivi e consapevoli',
      highlight2: '',
      after: '',
    },
    subtitle: "Con il supporto di Skillvue, Eataly ha selezionato in maniera rapida ed efficace i giovani talenti del programma Eataly NextGen, valutando oltre 300 candidati in meno di 2 settimane.",
    heroMetrics: [
      { value: '300+', label: 'candidati valutati' },
      { value: '2', label: 'settimane di assessment' },
      { value: '3', label: 'posizioni coperte' },
    ],
    ctaPrimary: 'Contattaci',
    ctaSecondary: 'Scopri di più',
    clientCard: {
      label: 'SCHEDA CLIENTE',
      facts: [
        { label: 'Settore', value: 'Food Retail' },
        { label: 'Dipendenti', value: 'Oltre 5.300' },
        { label: 'Paesi', value: '15' },
        { label: 'Use Case', value: 'Hiring' },
      ],
    },
    context: {
      badge: 'CONTESTO',
      title: "Un brand di respiro globale che non rinuncia alla sua identità",
      paragraph: <>
        Eataly non è un operatore qualsiasi del food italiano. Con una <strong className="text-[#121212]/80 font-semibold">crescita del 47% in tre anni</strong> e una presenza internazionale reale in <strong className="text-[#121212]/80 font-semibold">15 Paesi</strong>, è l'unico brand del food Made in Italy a operare su scala globale. Dal 2022 sta accelerando su tutti i fronti: <strong className="text-[#121212]/80 font-semibold">nuovi flagship in Nord America</strong>, nuovi format compatti in hub urbani e aeroporti e un piano di espansione in <strong className="text-[#121212]/80 font-semibold">Medio Oriente</strong>.<br /><br />
        Questa crescita richiede figure professionali capaci di rappresentare i valori del brand in contesti multiculturali: dai profili manageriali come <strong className="text-[#121212]/80 font-semibold">Head Chef, Director of Store Operations e General Manager</strong>, fino ai profili più junior che rappresentano la <strong className="text-[#121212]/80 font-semibold">prossima generazione di talento Eataly</strong>. In questo scenario, l'obiettivo di HR è chiaro: semplificare e rendere più efficienti i processi di recruiting, senza perdere la <strong className="text-[#121212]/80 font-semibold">qualità, l'autenticità e l'attenzione alla persona</strong> che da sempre contraddistinguono il brand.<br /><br />
        Nascono così i primi progetti innovativi sui quali entra in supporto Skillvue: inizia tutto con <strong className="text-[#121212]/80 font-semibold">Career Passport</strong>, un programma orientato a selezionare i migliori <strong className="text-[#121212]/80 font-semibold">profili manageriali per la mobilità internazionale</strong> verso i nuovi store del Nord America. Dopodiché la collaborazione prosegue con il programma <strong className="text-[#121212]/80 font-semibold">NextGen</strong>, focalizzato sull'individuare i giovani talenti pronti a lavorare negli store Eataly di New York per rafforzare l'italianità dell'esperienza in negozio.
      </>,
      summary: '',
    },
    challenge: {
      badge: 'LA SFIDA',
      title: 'Crescere a questa velocità significa ripensare il modo di fare selezione',
      intro: "Il programma Career Passport aveva già preparato il team HR di Eataly a elaborare centinaia di candidature con il supporto di Skillvue nel giro di poche settimane. Anche il programma NextGen, lanciato all'inizio del 2026, ha confermato la necessità di questo nuovo approccio, raccogliendo oltre 300 candidature per pochi posti disponibili.",
      businessLabel: 'BUSINESS CHALLENGES',
      hrLabel: 'HR & PEOPLE CHALLENGES',
      businessChallenges: [
        {
          icon: Heart,
          title: 'Portare più italianità negli store del Nord America',
          text: 'Eataly è un "Gate to Italy": chi accoglie i clienti in negozio non è solo personale di vendita, ma parte integrante dell\'esperienza.',
        },
        {
          icon: Layers,
          title: 'Trovare un profilo fuori dagli standard',
          text: "Giovani spesso alla prima esperienza di lavoro, pronti a trasferirsi negli USA e ad adattarsi a un contesto dinamico e internazionale.",
        },
        {
          icon: TrendingUp,
          title: 'Elaborare centinaia di CV per soli 3 posti',
          text: "Le candidature, raccolte tramite università e social, superavano di gran lunga le posizioni aperte: serviva un modo per valutarle tutte con lo stesso rigore.",
        },
      ],
      hrChallenges: [
        {
          icon: Eye,
          title: 'Serviva un nuovo approccio, più data-driven',
          text: "Per selezionare profili spesso senza esperienze lavorative alle spalle servivano dati oggettivi e comparabili su tutti i candidati.",
        },
        {
          icon: CheckCircle,
          title: 'Andavano fatte emergere le soft skill',
          text: "Problem solving, teamworking e learning agility non si leggono in un CV: andavano osservati prima di arrivare al colloquio.",
        },
        {
          icon: Heart,
          title: 'Il feedback rimaneva centrale',
          text: "Era fondamentale poter restituire a ciascun candidato un'analisi dettagliata rispetto al possesso di competenze chiave per il ruolo dopo il primo screening.",
        },
      ],
    },
    objectives: {
      badge: 'OBIETTIVI DI COLLABORAZIONE',
      title: 'Obiettivi di collaborazione',
      items: [
        { icon: Eye, text: "Mappare fin dal pre-screening tutti i fattori chiave: problem solving, teamworking, learning agility e conoscenza dell'inglese (livello B2), per arrivare al colloquio con informazioni già strutturate e concentrare il tempo su una conversazione più mirata, personalizzata e di valore." },
        { icon: Scale, text: "Mantenere alto lo standard di equità: l'equità per Eataly non è un obiettivo, è una garanzia. Ogni candidato doveva essere valutato attraverso strumenti psicometricamente validati, così da rendere il processo di selezione trasparente e libero da bias strutturali." },
        { icon: Heart, text: "Integrare AI e human touch senza mai perdere l'autenticità del brand: usare la tecnologia come abilitatore, non come sostituzione del valore umano che da sempre contraddistingue Eataly, per processi più efficaci, inclusivi e consapevoli." },
        { icon: Zap, text: "Processare le candidature in minor tempo senza comprimere la qualità: la velocità non deve essere il risultato di una semplificazione, ma di un'architettura progettata per scalare e mantenere al contempo profondità e qualità di analisi." },
      ],
    },
    solution: {
      badge: 'LA SOLUZIONE',
      title: 'Assessment AI con Skillvue per il progetto Eataly NextGen',
      intro: <>Skillvue è stato subito integrato nel processo di selezione di <strong className="text-[#121212]/80 font-semibold">Eataly NextGen</strong> dopo la ricezione delle candidature. Tutti i candidati hanno svolto un <strong className="text-[#121212]/80 font-semibold">assessment su soft skill e conoscenza della lingua inglese</strong>. I risultati hanno costituito la base per <strong className="text-[#121212]/80 font-semibold">colloqui mirati</strong>, condotti dal team HR in Italia e poi dai colleghi negli USA, fino all'arrivo alla <strong className="text-[#121212]/80 font-semibold">shortlist finale</strong>.</>,
      skillsLabel: 'COMPETENZE VALUTATE',
      skills: [
        { icon: Target, label: 'Problem solving' },
        { icon: Users, label: 'Teamworking' },
        { icon: TrendingUp, label: 'Learning agility' },
        { icon: Languages, label: 'Inglese (B2)' },
      ],
    },
    results: {
      badge: 'RISULTATI',
      title: 'Cosa è cambiato e perché conta.',
      subtitle: 'I risultati del progetto Skillvue × Eataly NextGen.',
      metrics: [
        { value: <>300+<br />candidati</>, label: <>valutati in meno<br />di 2 settimane</> },
        { value: <>3<br />talenti</>, label: <>inseriti a New York,<br />Flatiron e Downtown</> },
        { value: <>Time‑to‑hire<br />ridotto</>, label: <>con colloqui mirati<br />invece che generici</> },
        { value: <>Più dati a<br />disposizione</>, label: <>per le decisioni che<br />contano davvero</> },
      ],
      qualitative: [
        { icon: TrendingUp, title: 'Produttività del team HR aumentata', text: "Grazie al framework di competenze, i colloqui sono diventati più mirati: il team HR ha dedicato il proprio tempo ad approfondire ciò che l'assessment aveva già fatto emergere." },
        { icon: Scale, title: 'Riduzione significativa dei bias nella selezione', text: "Gli strumenti psicometricamente validati hanno ridotto il peso dei bias cognitivi, garantendo standard di valutazione coerenti su tutti i candidati: un processo chiaro, semplice e meritocratico." },
        { icon: Heart, title: "L'autenticità del tocco umano è rimasta intatta", text: "L'AI ha gestito standardizzazione e scala, le persone relazione, contesto e potenziale. E quanto emerso nell'assessment ha trovato riscontro nei colloqui e negli store di New York." },
        { icon: CheckCircle, title: 'Un feedback concreto per ogni candidato', text: "Tutti i partecipanti hanno ricevuto un'analisi delle proprie competenze: per giovani spesso alla prima esperienza di lavoro, un riscontro concreto su cui costruire il proprio percorso." },
      ],
    },
    related: {
      title: 'Storie correlate',
      stories: [
        { id: 'adr', company: 'Aeroporti di Roma', tag: 'Aviation · Mobilità Interna', headline: "Aeroporti di Roma: come sviluppare un'organizzazione da quasi 5.000 persone per eseguire un piano da 9 miliardi" },
        { id: 'ins-mercato', company: "In's Mercato", tag: 'Retail GDO · Mobilità Interna', headline: "In's Mercato: come ha costruito una pipeline interna di Store Manager" },
      ],
      cta: 'Leggi la storia',
    },
    finalCta: { headline: 'Pronto a trasformare la tua', accent: 'People Strategy?' },
  },

  en: {
    breadcrumb: 'Customers',
    badge: 'CUSTOMER STORY',
    headline: {
      before: 'Eataly: how to integrate ',
      highlight1: 'Artificial Intelligence and Human Touch',
      middle: ' to build more effective, inclusive and conscious hiring processes',
      highlight2: '',
      after: '',
    },
    subtitle: "With Skillvue's support, Eataly quickly and effectively selected young candidates for the Eataly NextGen programme, assessing over 300 candidates in under 2 weeks.",
    heroMetrics: [
      { value: '300+', label: 'candidates assessed' },
      { value: '2', label: 'weeks of assessment' },
      { value: '3', label: 'positions filled' },
    ],
    ctaPrimary: 'Contact Us',
    ctaSecondary: 'Learn More',
    clientCard: {
      label: 'CLIENT PROFILE',
      facts: [
        { label: 'Industry', value: 'Food Retail' },
        { label: 'Employees', value: '5,300+' },
        { label: 'Countries', value: '15' },
        { label: 'Use Case', value: 'Hiring' },
      ],
    },
    context: {
      badge: 'CONTEXT',
      title: "A truly global brand that never compromises on its identity",
      paragraph: <>
        Eataly is no ordinary player in Italian food. With <strong className="text-[#121212]/80 font-semibold">47% growth over three years</strong> and a truly international presence across <strong className="text-[#121212]/80 font-semibold">15 countries</strong>, it is the only Italian food brand operating at global scale. Since 2022 it has been accelerating on all fronts: <strong className="text-[#121212]/80 font-semibold">new flagships in North America</strong>, new compact formats in urban hubs and airports, and an expansion plan in the <strong className="text-[#121212]/80 font-semibold">Middle East</strong>.<br /><br />
        This growth requires talent capable of representing the brand's values in multicultural contexts: from managerial profiles like <strong className="text-[#121212]/80 font-semibold">Head Chef, Director of Store Operations and General Manager</strong>, to more junior profiles representing the <strong className="text-[#121212]/80 font-semibold">next generation of Eataly talent</strong>. In this scenario, HR's goal is clear: simplify and make recruiting processes more efficient, without losing the <strong className="text-[#121212]/80 font-semibold">quality, authenticity and care for people</strong> that have always defined the brand.<br /><br />
        This led to the first innovative projects Skillvue came on board to support. It all began with <strong className="text-[#121212]/80 font-semibold">Career Passport</strong>, a programme aimed at hiring the best <strong className="text-[#121212]/80 font-semibold">managerial profiles for international mobility</strong> to the new North American stores. The collaboration then continued with the <strong className="text-[#121212]/80 font-semibold">NextGen</strong> programme, focused on identifying young talent ready to work in Eataly's New York stores and strengthen the Italian character of the in-store experience.
      </>,
      summary: '',
    },
    challenge: {
      badge: 'THE CHALLENGE',
      title: 'Growing at this pace means rethinking the way we hire',
      intro: "The Career Passport programme had already prepared Eataly's HR team to process hundreds of applications with Skillvue's support within just a few weeks. The NextGen programme, launched in early 2026, confirmed the need for this new approach, attracting over 300 applications for a handful of open positions.",
      businessLabel: 'BUSINESS CHALLENGES',
      hrLabel: 'HR & PEOPLE CHALLENGES',
      businessChallenges: [
        {
          icon: Heart,
          title: 'Bringing more Italian character to North American stores',
          text: 'Eataly is a "Gate to Italy": the people who welcome customers in store are not just sales staff, but an integral part of the experience.',
        },
        {
          icon: Layers,
          title: 'Finding an out-of-the-ordinary profile',
          text: "Young people often in their first job, ready to relocate to the US and adapt to a dynamic, international environment.",
        },
        {
          icon: TrendingUp,
          title: 'Processing hundreds of CVs for just 3 positions',
          text: "Applications, collected through universities and social media, far outnumbered the open roles: every candidate needed to be assessed with the same rigour.",
        },
      ],
      hrChallenges: [
        {
          icon: Eye,
          title: 'A new, more data-driven approach was needed',
          text: "Hiring profiles often with no work experience behind them required objective, comparable data on every candidate.",
        },
        {
          icon: CheckCircle,
          title: 'Soft skills had to be brought to light',
          text: "Problem solving, teamworking and learning agility can't be read from a CV: they had to be observed before the interview.",
        },
        {
          icon: Heart,
          title: 'Feedback remained central',
          text: "Being able to provide each candidate with detailed analysis of their possession of key role competencies after the first screening was fundamental.",
        },
      ],
    },
    objectives: {
      badge: 'COLLABORATION OBJECTIVES',
      title: 'Collaboration objectives',
      items: [
        { icon: Eye, text: "Map all key factors at the pre-screening stage: problem solving, teamworking, learning agility and English proficiency (B2 level), arriving at the interview with structured data to focus time on a more targeted, personalised and valuable conversation." },
        { icon: Scale, text: "Maintain a high standard of fairness: for Eataly, fairness is not a goal; it is a guarantee. Every candidate had to be assessed using psychometrically validated tools, making the hiring process transparent and free from structural bias." },
        { icon: Heart, text: "Integrate AI and human touch without ever losing the brand's authenticity: use technology as an enabler, not a replacement, of the human value that has always defined Eataly, for more effective, inclusive and conscious processes." },
        { icon: Zap, text: "Process applications in less time without compromising evaluation quality: speed should not be the result of simplification, but of an architecture designed to scale while maintaining depth and quality of analysis." },
      ],
    },
    solution: {
      badge: 'THE SOLUTION',
      title: 'AI-scaled Assessment with Skillvue for the Eataly NextGen project',
      intro: <>Skillvue was integrated into the <strong className="text-[#121212]/80 font-semibold">Eataly NextGen</strong> hiring process immediately after applications came in. Every candidate completed an <strong className="text-[#121212]/80 font-semibold">assessment of soft skills and English proficiency</strong>. The results formed the basis for <strong className="text-[#121212]/80 font-semibold">targeted interviews</strong>, run by the HR team in Italy and then by colleagues in the US, all the way to the <strong className="text-[#121212]/80 font-semibold">final shortlist</strong>.</>,
      skillsLabel: 'SKILLS ASSESSED',
      skills: [
        { icon: Target, label: 'Problem solving' },
        { icon: Users, label: 'Teamworking' },
        { icon: TrendingUp, label: 'Learning agility' },
        { icon: Languages, label: 'English (B2)' },
      ],
    },
    results: {
      badge: 'RESULTS',
      title: 'What changed and why it matters.',
      subtitle: 'Outcomes of the Skillvue \u00d7 Eataly NextGen project.',
      metrics: [
        { value: <>300+<br />candidates</>, label: <>assessed in under<br />2 weeks</> },
        { value: <>3<br />talents</>, label: <>placed in New York,<br />Flatiron and Downtown</> },
        { value: <>Time‑to‑hire<br />reduced</>, label: <>with targeted rather<br />than generic interviews</> },
        { value: <>More data<br />available</>, label: <>for the decisions<br />that matter most</> },
      ],
      qualitative: [
        { icon: TrendingUp, title: 'HR team productivity increased', text: "Thanks to the skills framework, interviews became more targeted: the HR team spent its time digging deeper into what the assessment had already revealed about each candidate." },
        { icon: Scale, title: 'Significant reduction in hiring bias', text: "Psychometrically validated tools reduced the weight of cognitive bias, ensuring consistent assessment standards across all candidates: a clear, simple and merit-based process." },
        { icon: Heart, title: 'The authenticity of the human touch remained intact', text: "AI handled standardisation and scale, people handled relationships, context and potential. And what emerged in the assessment was confirmed in the interviews and in the New York stores." },
        { icon: CheckCircle, title: "Concrete feedback for every candidate", text: "Every participant received an analysis of their skills: for young people often in their first job, concrete feedback to build their career on, whatever the outcome of the process." },
      ],
    },
    related: {
      title: 'Related Stories',
      stories: [
        { id: 'adr', company: 'Aeroporti di Roma', tag: 'Aviation \u00b7 Internal Mobility', headline: 'Aeroporti di Roma: how to develop an organisation of nearly 5,000 people to execute a \u20ac9 billion plan' },
        { id: 'ins-mercato', company: "In's Mercato", tag: 'Large-scale distribution \u00b7 Internal Mobility', headline: "In's Mercato: how it built an internal pipeline of Store Managers" },
      ],
      cta: 'Read the story',
    },
    finalCta: { headline: 'Ready to transform your', accent: 'People Strategy?' },
  },
};

// ─── PAGE COMPONENT ───────────────────────────────────────────────────────────

export default function EatalyStoryPage() {
  const router = useRouter();
  const { lang } = useLanguage();
  const c = lang === 'it' ? content.it : content.en;
  const metaTitle = `${c.headline.before}${c.headline.highlight1}${c.headline.middle || ''}${c.headline.highlight2 || ''}${c.headline.after || ''} | Skillvue`;
  const metaDesc = c.subtitle.length > 160 ? c.subtitle.substring(0, 157) + '...' : c.subtitle;

  return (
    <>
      <Head>
        <title>{metaTitle}</title>
        <meta name="description" content={metaDesc} />
        <meta property="og:title" content={metaTitle} />
        <meta property="og:description" content={metaDesc} />
        <meta property="og:type" content="article" />
      </Head>
      <Navbar />
      <main>

        {/* ===== HERO ===== */}
        <section className="relative pt-[80px] min-h-screen flex items-center">
          <div className="absolute inset-0 overflow-hidden">
            <img src="/logos/eataly-explore-stories.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" style={{ filter: 'blur(8px) brightness(0.25)', transform: 'scale(1.1)' }} />
            <div className="absolute inset-0 bg-black/40" />
          </div>

          <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12 py-8 lg:py-10">
            {/* Breadcrumb */}
            <motion.div className="mb-5 flex items-center gap-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5, delay: 0.2 }}>
              <Button variant="tertiary" mode="dark" icon={null} onClick={() => { router.push(lang === 'it' ? '/clienti' : '/customers'); window.scrollTo(0, 0); }}>{c.breadcrumb}</Button>
              <span className="text-white/20">/</span>
              <span className="text-[13px] text-white/[0.65]">Eataly</span>
            </motion.div>

            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
              {/* Main content */}
              <div className="lg:col-span-7 flex flex-col">
                <motion.div className="flex flex-col flex-1" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.3 }}>
                  <span className="inline-flex items-center px-3.5 py-1.5 rounded-full text-[12px] md:text-[13px] font-medium tracking-[0.08em] uppercase mb-4 block w-fit text-white/85 border border-white/15" style={{ background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(10px)', WebkitBackdropFilter: 'blur(10px)' }}>
                    {c.badge}
                  </span>
                  <h1 className="text-[48px] md:text-[44px] font-semibold tracking-[-0.02em] text-white/95 mb-4" style={{ lineHeight: 1.2 }}>
                    {c.headline.before}<span style={{ color: '#7b7df9' }}>{c.headline.highlight1}</span>{c.headline.middle}{c.headline.highlight2 && <span style={{ color: '#7b7df9' }}>{c.headline.highlight2}</span>}{c.headline.after}
                  </h1>
                  <p className="text-[15px] text-white/[0.60] leading-[1.65] mb-6 max-w-2xl">{c.subtitle}</p>
                  <div className="flex flex-wrap gap-4">
                    <Button variant="primary" mode="dark" onClick={() => { router.push(lang === 'it' ? '/prenota-incontro' : '/book-meeting'); window.scrollTo(0, 0); }}>
                      {c.ctaPrimary}
                    </Button>
                    <Button variant="secondary" mode="dark" onClick={() => document.getElementById('context-section')?.scrollIntoView({ behavior: 'smooth' })}>
                      {c.ctaSecondary}
                    </Button>
                  </div>
                  {/* Metrics — pinned to bottom, aligned with client card */}
                  <div className="mt-auto pt-6 grid grid-cols-1 gap-2 md:grid-cols-3 md:gap-4">
                    {c.heroMetrics.map(m => (
                      <div key={m.label} className="rounded-2xl border border-white/[0.08] bg-white/[0.04] px-3 py-3 md:px-6 md:py-4">
                        <span className="block text-white text-[19px] break-words stat-value md:text-[clamp(1.4rem,2.4vw,1.9rem)]" style={{ lineHeight: 1, letterSpacing: '-0.03em' }}>{m.value}</span>
                        <span className="text-[13px] text-white/[0.55] mt-1.5 block leading-[1.4]">{m.label}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Client card + video */}
              <motion.div className="lg:col-span-5 flex flex-col gap-4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.6, delay: 0.5 }}>
                <div className="rounded-2xl border border-white/[0.08] bg-white/[0.04] backdrop-blur-sm p-5">
                  <div className="flex items-center gap-3 mb-3 pb-3 border-b border-white/[0.08]">
                    <div className="w-10 h-10 rounded-lg overflow-hidden shrink-0 bg-white flex items-center justify-center">
                      <img src="/logos/Eataly-logo.png" alt="Eataly logo" className="w-full h-full object-contain" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold text-white/30 tracking-[0.1em] uppercase block mb-0.5">{c.clientCard.label}</span>
                      <p className="text-[16px] font-bold text-white/90">Eataly</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-2.5">
                    {c.clientCard.facts.map(s => (
                      <div key={s.label}>
                        <span className="text-[10px] font-bold text-white/30 tracking-[0.1em] uppercase block mb-0.5">{s.label}</span>
                        <p className="text-[13px] text-white/[0.65] leading-[1.4]">{s.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Video — placeholder, YouTube embed to be added */}
                <div className="rounded-2xl border border-white/[0.08] overflow-hidden bg-black" style={{ aspectRatio: '16/9' }} />
              </motion.div>
            </div>
          </div>
        </section>

        {/* ===== CONTENT SECTIONS ===== */}
        <section id="context-section" className="section-breathe relative py-16 lg:py-20" style={{ background: '#F7F7F7' }}>
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12">

            {/* CONTEXT */}
            <Section className="mb-24">
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase block mb-4" style={{ color: '#4b4df7' }}>{c.context.badge}</span>
              <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold text-[#121212] leading-[1.4] mb-6">{c.context.title}</h2>
              <p className="text-[16px] text-[#121212]/[0.65] leading-[1.85] mb-8">{c.context.paragraph}</p>
              {c.context.summary && <p className="text-[16px] text-[#121212]/[0.65] leading-[1.85]">{c.context.summary}</p>}
            </Section>

            {/* CHALLENGE */}
            <Section className="mb-24">
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase block mb-4" style={{ color: '#ea580c' }}>{c.challenge.badge}</span>
              <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold text-[#121212] leading-[1.4] mb-4">{c.challenge.title}</h2>
              <p className="text-[16px] text-[#121212]/[0.65] leading-[1.8] mb-14">{c.challenge.intro}</p>

              <div className="mb-10">
                <span className="text-[12px] font-bold text-[#121212]/30 tracking-[0.1em] uppercase mb-5 block">{c.challenge.businessLabel}</span>
                <div className="grid md:grid-cols-3 gap-5">
                  {c.challenge.businessChallenges.map((ch) => (
                    <div key={ch.title} className="rounded-2xl border border-[#e2e8f0] bg-white p-7 shadow-sm">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(234,88,12,0.1)' }}>
                        <ch.icon className="h-5 w-5" style={{ color: '#ea580c' }} />
                      </div>
                      <h4 className="text-[15px] font-semibold text-[#121212] mb-3 leading-[1.4]">{ch.title}</h4>
                      <p className="text-[14px] text-[#121212]/55 leading-[1.65]">{ch.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[12px] font-bold text-[#121212]/30 tracking-[0.1em] uppercase mb-5 block">{c.challenge.hrLabel}</span>
                <div className="grid md:grid-cols-3 gap-5">
                  {c.challenge.hrChallenges.map((ch) => (
                    <div key={ch.title} className="rounded-2xl border border-[#e2e8f0] bg-white p-7 shadow-sm">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(234,88,12,0.1)' }}>
                        <ch.icon className="h-5 w-5" style={{ color: '#ea580c' }} />
                      </div>
                      <h4 className="text-[15px] font-semibold text-[#121212] mb-3 leading-[1.4]">{ch.title}</h4>
                      <p className="text-[14px] text-[#121212]/55 leading-[1.65]">{ch.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            {/* OBJECTIVES */}
            <Section className="mb-24">
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase block mb-4" style={{ color: '#4b4df7' }}>{c.objectives.badge}</span>
              <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold text-[#121212] leading-[1.4] mb-10">{c.objectives.title}</h2>
              <div className="grid md:grid-cols-2 gap-5">
                {c.objectives.items.map((o, i) => {
                  const [title, ...rest] = o.text.split(':');
                  const descRaw = rest.join(':').trim();
                  const desc = descRaw.charAt(0).toUpperCase() + descRaw.slice(1);
                  return (
                    <div key={i} className="rounded-2xl border border-[#e2e8f0] bg-white p-7 shadow-sm">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(75,77,247,0.08)' }}>
                        <o.icon className="h-5 w-5" style={{ color: '#4b4df7' }} />
                      </div>
                      <h4 className="text-[15px] font-semibold text-[#121212] mb-3 leading-[1.4]">{title}</h4>
                      <p className="text-[14px] text-[#121212]/55 leading-[1.65]">{desc}</p>
                    </div>
                  );
                })}
              </div>
            </Section>

            {/* SOLUTION */}
            <Section className="mb-24">
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase block mb-4" style={{ color: '#4b4df7' }}>{c.solution.badge}</span>
              <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold text-[#121212] leading-[1.4] mb-4">{c.solution.title}</h2>
              <p className="text-[16px] text-[#121212]/[0.65] leading-[1.8] mb-12">{c.solution.intro}</p>
              <div>
                <span className="text-[12px] font-bold text-[#121212]/30 tracking-[0.1em] uppercase mb-5 block">{c.solution.skillsLabel}</span>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                  {c.solution.skills.map((s) => (
                    <div key={s.label} className="rounded-2xl border border-[#e2e8f0] bg-white p-7 shadow-sm">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(75,77,247,0.08)' }}>
                        <s.icon className="h-5 w-5" style={{ color: '#4b4df7' }} />
                      </div>
                      <h4 className="text-[15px] font-semibold text-[#121212] leading-[1.4]">{s.label}</h4>
                    </div>
                  ))}
                </div>
              </div>
            </Section>

            {/* RESULTS */}
            <Section>
              <span className="text-[11px] font-bold tracking-[0.15em] uppercase block mb-4" style={{ color: '#047857' }}>{c.results.badge}</span>
              <h2 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold text-[#121212] leading-[1.4] mb-4">{c.results.title}</h2>
              {c.results.subtitle && <p className="text-[16px] text-[#121212]/[0.65] leading-[1.8] mb-12">{c.results.subtitle}</p>}

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5">
                {c.results.metrics.map((m, i) => {
                  const resultIcons = [UserSearch, Store, Timer, ChartNoAxesCombined];
                  const Icon = resultIcons[i];
                  return (
                    <div key={i} className="rounded-2xl border p-8" style={{ background: '#b7f5d8', borderColor: '#93e0bb' }}>
                      <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-6" style={{ background: 'rgba(6,78,59,0.14)' }}>
                        <Icon className="h-[22px] w-[22px]" style={{ color: '#064e3b' }} />
                      </div>
                      <h4 className="text-[32px] stat-value text-[#0b3b28] mb-3 leading-[1.3]">{m.value}</h4>
                      <p className="text-[15px] text-[#0b3b28]/60 leading-[1.55]">{m.label}</p>
                    </div>
                  );
                })}
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {c.results.qualitative.map((q) => (
                  <div key={q.title} className="rounded-2xl border border-[#e5e7eb] bg-white p-8">
                    <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-6" style={{ background: '#e3f9ec' }}>
                      <q.icon className="h-[22px] w-[22px]" style={{ color: '#10b981' }} />
                    </div>
                    <h4 className="text-[19px] font-bold text-[#121212] mb-3 leading-[1.3]">{q.title}</h4>
                    <p className="text-[15px] text-[#121212]/55 leading-[1.55]">{q.text}</p>
                  </div>
                ))}
              </div>
            </Section>

          </div>
        </section>

        <div className="fade-into-dark" />

        {/* RELATED STORIES */}
        <section className="relative pt-10 pb-20 lg:pt-14 lg:pb-24">
          <div className="max-w-[1400px] mx-auto px-5 md:px-8 lg:px-12">
            <h3 className="text-[clamp(1.8rem,3vw,2.5rem)] font-semibold text-white/90 leading-[1.4] mb-12">{c.related.title}</h3>
            <div className="grid md:grid-cols-2 gap-5">
              {c.related.stories.map(s => (
                <button key={s.id} onClick={() => { router.push(`${lang === 'it' ? '/clienti' : '/customers'}/${s.id}`); window.scrollTo(0, 0); }} className="group text-left rounded-2xl border border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.07] hover:border-white/[0.14] backdrop-blur-sm p-10 transition-all duration-500">
                  <span className="text-[14px] text-white/40 mb-4 block">{s.tag}</span>
                  <h4 className="text-[24px] font-semibold text-white/90 mb-4">{s.company}</h4>
                  <p className="text-[16px] text-white/[0.65] leading-[1.7] mb-8">{s.headline}</p>
                  <span className="inline-flex items-center gap-2 text-[15px] text-white/50 group-hover:text-white/80 font-semibold transition-colors duration-300">
                    {c.related.cta} <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>

        <SolutionFinalCTA headline={c.finalCta.headline} accentWord={c.finalCta.accent} />
        <Footer />
      </main>
    </>
  );
}
