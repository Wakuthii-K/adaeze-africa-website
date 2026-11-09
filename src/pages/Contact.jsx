import { useState } from 'react';
import Seo from '../components/Seo.jsx';
import { SITE } from '../config.js';

const EMPTY = { name: '', organisation: '', email: '', enquiry: 'Partnership', message: '', company_website: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(v) {
  const e = {};
  if (!v.name.trim()) e.name = 'Please enter your name.';
  if (!v.email.trim()) e.email = 'Please enter your email address.';
  else if (!EMAIL_RE.test(v.email.trim())) e.email = 'Please enter a valid email address.';
  if (!v.message.trim()) e.message = 'Please enter a message.';
  else if (v.message.trim().length < 10) e.message = 'Please tell us a little more (at least 10 characters).';
  return e;
}

function mailtoHref(v) {
  const subject = `${v.enquiry} enquiry from ${v.name}${v.organisation ? ` (${v.organisation})` : ''}`;
  const body = `${v.message}\n\n${v.name}\n${v.organisation ? v.organisation + '\n' : ''}${v.email}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | sent | mailto | error

  const set = (k) => (ev) => {
    setValues((v) => ({ ...v, [k]: ev.target.value }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };

  const onSubmit = async (ev) => {
    ev.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    // Honeypot: bots fill the hidden field; pretend success.
    if (values.company_website) { setStatus('sent'); return; }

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
        body: JSON.stringify({ ...payload, _subject: `${values.enquiry} enquiry: ${values.name}` }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setStatus('sent');
      setValues(EMPTY);
    } catch {
      setStatus('error');
    }
  };

  const fieldProps = (k) => ({
    id: `f-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    'aria-invalid': errors[k] ? 'true' : undefined,
    'aria-describedby': errors[k] ? `e-${k}` : undefined,
  });
  const err = (k) => errors[k] && <span className="field-error" id={`e-${k}`}>{errors[k]}</span>;

  return (
    <>
      <Seo title="Contact" description="Partnership, investment and media enquiries for Adaeze Africa Group, working in Marsabit, Samburu and Isiolo, Northern Kenya." />
      <section className="wrap" style={{ paddingTop: 80, paddingBottom: 104, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 72 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
          <div className="eyebrow">Contact</div>
          <h1 style={{ fontSize: 'clamp(40px,4.8vw,58px)', lineHeight: 1.06 }}>Get in touch.</h1>
          <p className="lead">For partnership, investment or media enquiries, email us or use the form.</p>
          <div style={{ borderTop: '1px solid var(--line)', paddingTop: 24, marginTop: 8, display: 'grid', gap: 22 }}>
            <div><div className="label-sm">Email</div><a href={`mailto:${SITE.email}`} style={{ fontSize: 20, fontWeight: 600 }}>{SITE.email}</a></div>
            <div><div className="label-sm">Where we work</div><div style={{ fontSize: 17 }}>{SITE.region}</div></div>
          </div>
        </div>

        {status === 'sent' || status === 'mailto' ? (
          <div className="form card" role="status">
            <h3 style={{ fontSize: 28 }}>Thank you.</h3>
            {status === 'sent' ? (
              <p className="body">We have received your message and will reply shortly.</p>
            ) : (
              <p className="body">Your email app should have opened with your message ready to send. If it did not, email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
            )}
          </div>
        ) : (
          <form className="form card" onSubmit={onSubmit} noValidate aria-busy={status === 'loading'}>
            {status === 'error' && (
              <div className="form-error" role="alert">
                Sorry, your message could not be sent. Please try again, or email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
              </div>
            )}
            <div className="two">
              <label htmlFor="f-name">Name *<input {...fieldProps('name')} autoComplete="name" required />{err('name')}</label>
              <label htmlFor="f-organisation">Organisation<input {...fieldProps('organisation')} autoComplete="organization" /></label>
            </div>
            <label htmlFor="f-email">Email *<input {...fieldProps('email')} type="email" autoComplete="email" required />{err('email')}</label>
            <label htmlFor="f-enquiry">Enquiry type
              <select {...fieldProps('enquiry')}>
                <option>Partnership</option><option>Investment</option><option>Media</option><option>Other</option>
              </select>
            </label>
            <label htmlFor="f-message">Message *<textarea {...fieldProps('message')} rows={6} required />{err('message')}</label>
            <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" name="company_website" value={values.company_website} onChange={set('company_website')} />
            <div>
              <button className="btn btn-p" type="submit" disabled={status === 'loading'}>
                {status === 'loading' ? 'Sending…' : 'Send message'}
              </button>
            </div>
          </form>
        )}
      </section>
    </>
  );
}
