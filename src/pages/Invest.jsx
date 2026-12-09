import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import Seo from '../components/Seo.jsx';
import { SITE } from '../config.js';
import { PHOTOS } from '../photos.js';
import { FAQ, INVESTOR_BRIEF, METRICS, MILESTONES, TIERS, USE_OF_FUNDS } from '../invest.js';

const TICKETS = ['Not sure yet', 'Under USD 10,000', 'USD 10,000 – 50,000', 'USD 50,000 – 250,000', 'Over USD 250,000'];
const EMPTY = { name: '', organisation: '', email: '', type: TIERS[0].type, ticket: TICKETS[0], message: '', company_website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  return e;
}

function mailtoHref(v) {
  const subject = `Investment enquiry (${v.type}) from ${v.name}${v.organisation ? ` (${v.organisation})` : ''}`;
  const body = `Investor type: ${v.type}\nIndicative ticket: ${v.ticket}\n\n${v.message}\n\n${v.name}\n${v.organisation ? v.organisation + '\n' : ''}${v.email}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function scrollToForm(type) {
  return (ev) => {
    ev.preventDefault();
    if (type) window.dispatchEvent(new CustomEvent('invest:type', { detail: type }));
    document.getElementById('register')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(() => document.getElementById('i-name')?.focus({ preventScroll: true }), 450);
  };
}

function InvestForm() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | sent | mailto | error

  // Tier buttons preselect the investor type.
  useEffect(() => {
    const onType = (e) => setValues((v) => ({ ...v, type: e.detail }));
    window.addEventListener('invest:type', onType);
    return () => window.removeEventListener('invest:type', onType);
  }, []);

  const set = (k) => (ev) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`i-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    if (values.company_website) { setStatus('sent'); return; } // honeypot

    if (!SITE.formEndpoint) {
      window.location.href = mailtoHref(values);
      setStatus('mailto');
      return;
    }

    setStatus('loading');
    try {
      const { company_website, ...payload } = values;
      const res = await fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ ...payload, enquiry: 'Investment', _subject: `Investment enquiry (${values.type}): ${values.name}` }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  const fieldProps = (k) => ({
    id: `i-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `ie-${k}` : undefined,
  });
  const err = (k) => errors[k] && <span className="field-error" id={`ie-${k}`}>{errors[k]}</span>;

  if (status === 'sent' || status === 'mailto') {
    return (
      <div className="form card" role="status">
        <h3 style={{ fontSize: 28 }}>Thank you.</h3>
        {status === 'sent' ? (
          <p className="body">We have your details and will be in touch with our investor information.</p>
        ) : (
          <p className="body">Your email app should have opened with your enquiry ready to send. If it did not, email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
        )}
      </div>
    );
  }

  return (
    <form className="form card" onSubmit={onSubmit} noValidate aria-busy={status === 'loading'}>
      {status === 'error' && (
        <div className="form-error" role="alert">
          Sorry, your enquiry could not be sent. Please try again, or email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
        </div>
      )}
      <div className="two">
        <label htmlFor="i-name">Name *<input {...fieldProps('name')} autoComplete="name" required />{err('name')}</label>
        <label htmlFor="i-organisation">Organisation / fund<input {...fieldProps('organisation')} autoComplete="organization" /></label>
      </div>
      <label htmlFor="i-email">Email *<input {...fieldProps('email')} type="email" autoComplete="email" required />{err('email')}</label>
      <div className="two">
        <label htmlFor="i-type">I am interested as
          <select {...fieldProps('type')}>{TIERS.map((t) => <option key={t.type}>{t.type}</option>)}</select>
        </label>
        <label htmlFor="i-ticket">Indicative amount
          <select {...fieldProps('ticket')}>{TICKETS.map((t) => <option key={t}>{t}</option>)}</select>
        </label>
      </div>
      <label htmlFor="i-message">Anything you would like us to know<textarea {...fieldProps('message')} rows={4} /></label>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="company_website" value={values.company_website} onChange={set('company_website')} />
      <div>
        <button className="btn btn-p" type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Sending…' : 'Register interest'}
        </button>
      </div>
    </form>
  );
}

export default function Invest() {
  const [openFaq, setOpenFaq] = useState(-1);

  return (
    <>
      <Seo title="Invest in us" description="Invest in enterprise-led climate resilience in Northern Kenya: camel milk, livestock meats, and mobile veterinary services, with Adaeze Africa Group." />

      {/* Hero */}
      <section className="wrap" style={{ paddingTop: 80, paddingBottom: 96, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,460px),1fr))', gap: 64, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div className="eyebrow">Invest in us</div>
          <h1 style={{ fontSize: 'clamp(40px,4.8vw,62px)', lineHeight: 1.06 }}>Invest in climate resilience that pays for itself.</h1>
          <p className="lead" style={{ maxWidth: 540 }}>Adaeze Africa Group builds profitable value chains around the camel and livestock in Northern Kenya. Your capital helps pastoralist communities earn reliable income as droughts grow more frequent.</p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', paddingTop: 6 }}>
            <a className="btn btn-p" href="#register" onClick={scrollToForm()}>Register your interest</a>
            {INVESTOR_BRIEF
              ? <a className="btn btn-o" href={INVESTOR_BRIEF} target="_blank" rel="noreferrer">Download investor brief</a>
              : <a className="btn btn-o" href="#ways" onClick={(e) => { e.preventDefault(); document.getElementById('ways')?.scrollIntoView({ behavior: 'smooth' }); }}>Ways to invest</a>}
          </div>
        </div>
        <Photo src={PHOTOS.investHero.src} alt={PHOTOS.investHero.alt} label={PHOTOS.investHero.label} ratio="4/5" />
      </section>

      {/* Thesis */}
      <section style={{ background: 'var(--ink)', color: '#f3ebe6' }}>
        <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: '24px 64px' }}>
          <div className="eyebrow" style={{ color: 'var(--sage)', paddingTop: 10 }}>The opportunity</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <p style={{ fontFamily: 'Alegreya,serif', fontSize: 'clamp(26px,2.8vw,36px)', lineHeight: 1.3, color: '#fff' }}>Not just resilient, but profitable.</p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: '#dccfc9' }}>Camels keep producing milk through dry seasons, when cattle and goats struggle. We treat the dromedary as climate infrastructure and build commercial markets around it. The United Nations named 2024 the International Year of Camelids, and demand for camel milk and arid-land livestock is growing.</p>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: '#dccfc9' }}>Adaeze Africa is a for-profit organisation by design. Each value chain is run as a business with local partners, so the income it creates lasts beyond any single grant cycle.</p>
          </div>
        </div>
      </section>

      {/* Metrics */}
      <section className="wrap" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 48 }}>
          <div className="eyebrow">Impact and traction</div>
          <h2 style={{ fontSize: 'clamp(32px,3.4vw,44px)', lineHeight: 1.12 }}>Where we are today.</h2>
        </div>
        <div className="metrics">
          {METRICS.map((m) => (
            <div key={m.label} className="metric">
              {m.value
                ? <div className="metric-v">{m.value}</div>
                : <div className="metric-v ph-v" aria-label="Figure to be confirmed">TBC</div>}
              <div className="metric-l">{m.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Use of funds */}
      <section style={{ background: '#fff', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 48, alignItems: 'end', paddingBottom: 40 }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <div className="eyebrow">Where your capital goes</div>
              <h2 style={{ fontSize: 'clamp(30px,3.2vw,44px)', lineHeight: 1.12 }}>Three value chains, one region.</h2>
            </div>
            <p className="body">We invest in Marsabit, Samburu and Isiolo, where pastoralist communities are most exposed to drought. Camel milk and livestock meats are delivered through <Link to="/indigenous-connection">Indigenous Connection</Link>, our flagship programme.</p>
          </div>
          <div>
            {USE_OF_FUNDS.map((u, i) => (
              <div key={u.title} className="area">
                <h3><span className="num">{String(i + 1).padStart(2, '0')}</span>{u.title}</h3>
                <div><p className="body" style={{ fontSize: 17 }}>{u.body}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Milestones */}
      <section className="wrap" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 48 }}>
          <div className="eyebrow">Milestones</div>
          <h2 style={{ fontSize: 'clamp(32px,3.4vw,44px)', lineHeight: 1.12 }}>What we have built so far.</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap: 24 }}>
          {MILESTONES.map((m) => (
            <article key={m.title} className="card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {m.date && <div className="label-sm" style={{ color: 'var(--crimson)' }}>{m.date}</div>}
              <h3 style={{ fontSize: 24, lineHeight: 1.2 }}>{m.title}</h3>
              <p className="body" style={{ fontSize: 15 }}>{m.body}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Ways to invest */}
      <section id="ways" style={{ background: 'var(--sage-l)', scrollMarginTop: 24 }}>
        <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 48, maxWidth: 680 }}>
            <div className="eyebrow">Ways to invest</div>
            <h2 style={{ fontSize: 'clamp(32px,3.4vw,44px)', lineHeight: 1.12 }}>A route for every kind of investor.</h2>
            <p className="body" style={{ fontSize: 17 }}>We work with individual investors, funds and development partners. Register your interest and we will share the current terms.</p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: 24 }}>
            {TIERS.map((t, i) => (
              <article key={t.name} className={i === 1 ? 'tier tier-feature' : 'tier'}>
                <div className="label-sm" style={{ color: i === 1 ? 'var(--sage)' : 'var(--green)' }}>{t.tagline}</div>
                <h3>{t.name}</h3>
                <p>{t.body}</p>
                {t.minimum && <div className="tier-min"><span className="label-sm">Minimum</span>{t.minimum}</div>}
                <a className={i === 1 ? 'btn btn-w' : 'btn btn-p'} href="#register" onClick={scrollToForm(t.type)} style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>{t.cta}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ (hidden until the client supplies answers) */}
      {FAQ.length > 0 && (
        <section className="wrap" style={{ paddingTop: 104, paddingBottom: 40, maxWidth: 900 }}>
          <div className="eyebrow" style={{ paddingBottom: 14 }}>Questions</div>
          <h2 style={{ fontSize: 'clamp(30px,3.2vw,40px)', lineHeight: 1.12, paddingBottom: 32 }}>Investor FAQ</h2>
          {FAQ.map((f, i) => (
            <div key={f.q} className="faq">
              <button type="button" aria-expanded={openFaq === i} aria-controls={`faq-${i}`} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}>
                {f.q}<span aria-hidden="true">{openFaq === i ? '–' : '+'}</span>
              </button>
              <div id={`faq-${i}`} hidden={openFaq !== i}><p className="body">{f.a}</p></div>
            </div>
          ))}
        </section>
      )}

      {/* Register interest */}
      <section id="register" className="wrap" style={{ paddingTop: 104, paddingBottom: 104, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 72, scrollMarginTop: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="eyebrow">Register your interest</div>
          <h2 style={{ fontSize: 'clamp(34px,4vw,50px)', lineHeight: 1.08 }}>Grow with us in Northern Kenya.</h2>
          <p className="lead">Tell us a little about yourself and we will send our investor information and arrange a call with the team.</p>
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 24, marginTop: 8, display: 'grid', gap: 22 }}>
            <div><div className="label-sm">Email</div><a href={`mailto:${SITE.email}`} style={{ fontSize: 20, fontWeight: 600 }}>{SITE.email}</a></div>
            <div><div className="label-sm">Where we work</div><div style={{ fontSize: 17 }}>{SITE.region}</div></div>
          </div>
        </div>
        <InvestForm />
      </section>

      <section className="wrap" style={{ paddingBottom: 72 }}>
        <p className="disclaimer">This page is for information only. It is not an offer to sell, or a solicitation of an offer to buy, any shares or other securities. Any investment will be made only on the basis of formal documents and is subject to applicable law. Investing in early-stage businesses carries risk, including the loss of capital.</p>
      </section>
    </>
  );
}
