import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import Seo from '../components/Seo.jsx';
import { PHOTOS } from '../photos.js';

const PRODUCTS = ['Cottage cheese', 'Fermented milk', 'Halloumi', 'Sweetened condensed camel milk', 'Condensed whey', 'Soap', 'Lotion'];

function Area({ title, children }) {
  return (
    <div className="area">
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  );
}

export default function IndigenousConnection() {
  return (
    <>
      <Seo title="Indigenous Connection" description="Indigenous Connection, the flagship programme of Adaeze Africa Group, pairs indigenous knowledge with camel milk and livestock meats value chains in Northern Kenya." />

      <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,520px),1fr))', minHeight: 560 }}>
        <div className="ic-hero-panel" style={{ background: 'var(--ink)', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', gap: 22 }}>
          <div className="eyebrow" style={{ color: 'var(--sage)' }}>Adaeze Africa Group · Flagship programme</div>
          <h1 style={{ color: '#fff', fontSize: 'clamp(42px,5vw,68px)', lineHeight: 1.04 }}>Indigenous Connection</h1>
          <p style={{ fontSize: 19, lineHeight: 1.6, color: '#e6d9d4', maxWidth: 520 }}>The flagship programme of Adaeze Africa Group, anchored in indigenous knowledge and practice and building value chains with the indigenous peoples of Northern Kenya.</p>
        </div>
        <Photo src={PHOTOS.icHero.src} alt={PHOTOS.icHero.alt} label={PHOTOS.icHero.label} position={PHOTOS.icHero.position} style={{ borderRadius: 0, minHeight: 360 }} />
      </section>

      <section className="wrap" style={{ paddingTop: 104, paddingBottom: 104, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,300px),1fr))', gap: '24px 64px' }}>
        <div className="eyebrow" style={{ paddingTop: 10 }}>The context</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <p style={{ fontFamily: 'Alegreya,serif', fontSize: 'clamp(24px,2.6vw,32px)', lineHeight: 1.35, color: 'var(--ink)' }}>The semi-nomadic indigenous peoples of Northern Kenya have long relied on the camel and their livestock for food and income. Recurring drought is making that harder.</p>
          <p className="body" style={{ fontSize: 17 }}>The United Nations declared 2024 the International Year of Camelids, recognising the role these animals play in arid-land communities. Indigenous Connection responds by pairing indigenous knowledge with commercial value chains for camel milk and livestock meats.</p>
        </div>
      </section>

      <section style={{ background: '#fff', borderTop: '1px solid var(--line)', borderBottom: '1px solid var(--line)' }}>
        <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingBottom: 40 }}>
            <div className="eyebrow">What we do</div>
            <h2 style={{ fontSize: 'clamp(30px,3.2vw,44px)', lineHeight: 1.12 }}>Three areas of work</h2>
          </div>
          <div>
            <Area title="Indigenous knowledge">
              <p className="body" style={{ fontSize: 17 }}>Building on the husbandry and herd-health practice of pastoral communities, including traditional methods of preparing and preserving milk products.</p>
            </Area>
            <Area title="Camel milk value chain">
              <p className="body" style={{ fontSize: 17 }}>Camels give consistent milk yields through drought. We connect camel owners to buyers and add value to the milk through processing.</p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="eyebrow" style={{ color: 'var(--crimson)' }}>Successful product trials</div>
                <ul className="chips" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
                  {PRODUCTS.map((p) => <li key={p} className="chip">{p}</li>)}
                </ul>
              </div>
            </Area>
            <Area title="Livestock meats value chain">
              <p className="body" style={{ fontSize: 17 }}>Linking herders to feedlots and off-takers for beef, goat and sheep.</p>
            </Area>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 96, paddingBottom: 96, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,280px),1fr))', gap: 16 }}>
        {[PHOTOS.icRow1, PHOTOS.icRow2, PHOTOS.icRow3].map((p) => (
          <Photo key={p.label} src={p.src} alt={p.alt} label={p.label} position={p.position} ratio="4/5" />
        ))}
      </section>

      <section style={{ background: 'var(--sage-l)' }}>
        <div className="wrap" style={{ paddingTop: 80, paddingBottom: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
          <h2 style={{ fontSize: 'clamp(26px,2.8vw,38px)' }}>Partner with Indigenous Connection.</h2>
          <Link className="btn btn-p" to="/contact">Talk to our team</Link>
        </div>
      </section>
    </>
  );
}
