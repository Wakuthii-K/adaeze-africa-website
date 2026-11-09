import { useEffect } from 'react';

const BASE = 'Adaeze Africa Group Ltd';

function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', content);
}

export default function Seo({ title, description }) {
  useEffect(() => {
    const full = title ? `${title} | ${BASE}` : BASE;
    document.title = full;
    setMeta('name', 'description', description);
    setMeta('property', 'og:title', full);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', BASE);
  }, [title, description]);
  return null;
}
