import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import type { Locale } from '@/App';
import { DOCS, GOALS, PLACES, TEXT, type Goal, type Place } from '@/lib/routes';
import './landing.css';

interface LandingPageProps {
  locale: Locale;
  onLocaleChange: (locale: Locale) => void;
  isDark: boolean;
  onToggleDark: () => void;
  onAuthClick: () => void;
  onDashboardClick: () => void;
}

const PHONE = '+16692476782';
const fa = (n: number, l: Locale) => n.toLocaleString(l === 'fa' ? 'fa-IR' : 'en-US');

function Mark() {
  return <img src="/images/soudaye-parvaz-mark.svg" alt="" width={40} height={40} />;
}

export default function LandingPage({ locale, onLocaleChange, isDark, onToggleDark, onAuthClick, onDashboardClick }: LandingPageProps) {
  const t = TEXT[locale];
  const { isAuthenticated } = useAuth();
  const [goal, setGoal] = useState<Goal>('study');
  const [code, setCode] = useState('DE');
  const [ready, setReady] = useState<Record<string, boolean>>({});
  const [copied, setCopied] = useState(false);

  const place = PLACES.find((p) => p.code === code) as Place;
  const route = place.routes[goal];
  const docs = DOCS[goal];
  const done = docs.filter((d) => ready[`${goal}:${d.id}`]).length;
  const account = isAuthenticated ? onDashboardClick : onAuthClick;

  const summary = [
    `${t.pass.goal}: ${GOALS[goal][locale]}`,
    `${t.pass.to}: ${place[locale]}`,
    `${t.pass.route}: ${route[locale]}`,
    `${t.pass.ready}: ${docs.filter((d) => ready[`${goal}:${d.id}`]).map((d) => d[locale]).join(', ') || '-'}`,
    `${t.pass.missing}: ${docs.filter((d) => !ready[`${goal}:${d.id}`]).map((d) => d[locale]).join(', ') || '-'}`,
  ].join('\n');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="sp" id="home">
      <header className="sp-top">
        <a className="sp-logo" href="#home"><Mark /><span>{t.brand}</span></a>
        <nav aria-label={t.navLabel}>{t.nav.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</nav>
        <div className="sp-tools">
          <button type="button" onClick={() => onLocaleChange(locale === 'fa' ? 'en' : 'fa')}>{locale === 'fa' ? 'EN' : 'فا'}</button>
          <button type="button" aria-pressed={isDark} onClick={onToggleDark}>{isDark ? t.light : t.dark}</button>
          <button type="button" className="sp-solid" onClick={account}>{isAuthenticated ? t.panel : t.login}</button>
        </div>
      </header>

      <main>
        <section className="sp-hero">
          <div className="sp-say">
            <h1>{t.title}</h1>
            <p>{t.lead}</p>
          </div>

          <div className="sp-desk" id="route">
            <div className="sp-pick">
              <fieldset>
                <legend>{t.pass.goal}</legend>
                <div className="sp-goals">
                  {(Object.keys(GOALS) as Goal[]).map((g) => (
                    <button key={g} type="button" aria-pressed={g === goal} onClick={() => setGoal(g)}>{GOALS[g][locale]}</button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend>{t.pass.to}</legend>
                <div className="sp-places">
                  {PLACES.map((p) => (
                    <button key={p.code} type="button" aria-pressed={p.code === code} onClick={() => setCode(p.code)}>
                      <b dir="ltr">{p.code}</b><span>{p[locale]}</span>
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <article className="sp-pass" aria-live="polite">
              <div className="sp-main">
                <div className="sp-legs">
                  <div><small>{t.pass.from}</small><strong>{t.pass.here}</strong></div>
                  <svg viewBox="0 0 220 60" aria-hidden="true" key={code + goal}><path className="arc" d="M6 52C60 4 160 4 214 52" /><path className="bird" d="M0 0 26-13 14 6 11 1 5 5z" /></svg>
                  <div><small>{t.pass.to}</small><strong>{place[locale]}</strong></div>
                </div>
                <dl>
                  <div><dt>{t.pass.route}</dt><dd>{route[locale]}</dd></div>
                  <div><dt>{t.pass.office}</dt><dd>{place.office}</dd></div>
                </dl>
                <a href={place.url} target="_blank" rel="noopener noreferrer">{t.pass.official}</a>
              </div>
              <div className="sp-stub">
                <p><b>{fa(done, locale)}</b> {t.pass.of} {fa(docs.length, locale)}</p>
                <span>{t.pass.docsReady}</span>
                <i aria-hidden="true">{docs.map((d) => <s key={d.id} className={ready[`${goal}:${d.id}`] ? 'on' : ''} />)}</i>
              </div>
            </article>

            <div className="sp-docs">
              <h2>{t.docsTitle}</h2>
              <ul>
                {docs.map((d) => {
                  const k = `${goal}:${d.id}`;
                  return (
                    <li key={k}>
                      <label><input type="checkbox" checked={!!ready[k]} onChange={(e) => setReady((r) => ({ ...r, [k]: e.target.checked }))} /><span><b>{d[locale]}</b>{d.note[locale]}</span></label>
                    </li>
                  );
                })}
              </ul>
              <div className="sp-act">
                <button type="button" className="sp-solid" onClick={copy}>{copied ? t.copied : t.copy}</button>
                <a className="sp-line" href={`tel:${PHONE}`}>{t.call}</a>
              </div>
              <p className="sp-note">{t.docsNote}</p>
            </div>
          </div>
        </section>

        <section className="sp-work" id="services">
          <h2>{t.servicesTitle}</h2>
          <div>{t.services.map(([h, p]) => <article key={h}><h3>{h}</h3><p>{p}</p></article>)}</div>
        </section>

        <section className="sp-steps" id="process">
          <h2>{t.stepsTitle}</h2>
          <ol>{t.steps.map(([h, p]) => <li key={h}><h3>{h}</h3><p>{p}</p></li>)}</ol>
        </section>

        <section className="sp-promise">
          <h2>{t.noTitle}</h2>
          <ul>{t.no.map((x) => <li key={x}>{x}</li>)}</ul>
        </section>

        <section className="sp-faq" id="faq">
          <h2>{t.faqTitle}</h2>
          <div>{t.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>

        <section className="sp-contact" id="contact">
          <h2>{t.contactTitle}</h2>
          <p>{t.contactText}</p>
          <a className="sp-phone" dir="ltr" href={`tel:${PHONE}`}>+1 669 247 6782</a>
        </section>
      </main>

      <footer className="sp-foot"><a className="sp-logo" href="#home"><Mark /><span>{t.full}</span></a><p>{t.legal}</p></footer>
    </div>
  );
}
