import { Link } from 'react-router-dom';
import Photo from '../components/Photo.jsx';
import Seo from '../components/Seo.jsx';
import { PHOTOS } from '../photos.js';

const BENEFITS = ['Low in fat and lactose', 'Supports immune health', 'Helps regulate blood sugar'];

const VALUE_CHAINS = [
  { photo: PHOTOS.workMilk, title: 'Camel milk market', body: 'Building a commercial camel milk market with camel owners across Northern Kenya, delivered through Indigenous Connection.' },
  { photo: PHOTOS.workVet, title: 'Veterinary services', body: 'Mobile veterinary clinics for pastoralists across Marsabit, Samburu and Isiolo, delivered with VetinWild.' },
  { photo: PHOTOS.workLifiCoco, title: 'Lifi Coco', body: 'Our gourmet food brand, adding value to produce from our own farms and partner farms.' },
  { photo: PHOTOS.workLivestock, title: 'Livestock meats', body: 'Linking pastoralists to feedlots and off-takers in the beef, goat and sheep value chain, delivered through Indigenous Connection.' },
];

const P = (p, props) => <Photo src={p.src} alt={p.alt} label={p.label} position={p.position} {...props} />;

export default function Home() {
  return (
    <>
      <Seo description="Adaeze Africa builds climate resilience for pastoralist communities in Northern Kenya through enterprise: camel milk, veterinary services, Lifi Coco and livestock meats." />

      <section className="wrap" style={{ paddingTop: 80, paddingBottom: 96, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,460px),1fr))', gap: 64, alignItems: 'center' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 26 }}>
          <div className="eyebrow">Climate resilience through enterprise</div>
          <h1 style={{ fontSize: 'clamp(40px,4.8vw,62px)', lineHeight: 1.06 }}>Enterprise-led climate resilience for pastoralist communities.</h1>
          <p className="lead" style={{ maxWidth: 540 }}>We build commercial value chains around the camel and livestock, so communities in Marsabit, Samburu and Isiolo earn reliable income as the climate changes.</p>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', paddingTop: 6 }}>
            <Link className="btn btn-p" to="/contact">Partner with us</Link>
            <Link className="btn btn-o" to="/indigenous-connection">Indigenous Connection</Link>
          </div>
        </div>
        {P(PHOTOS.homeHero, { ratio: '4/5' })}
      </section>

      <section style={{ background: 'var(--ink)', color: '#f3ebe6' }}>
        <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,440px),1fr))', gap: 64, alignItems: 'center' }}>
          {P(PHOTOS.homeCamel, { ratio: '3/2', dark: true })}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            <div className="eyebrow" style={{ color: 'var(--sage)' }}>Why the camel</div>
            <h2 style={{ color: '#fff', fontSize: 'clamp(32px,3.4vw,44px)', lineHeight: 1.12 }}>A productive asset built for drought.</h2>
            <p style={{ fontSize: 17, lineHeight: 1.7, color: '#dccfc9' }}>Camels keep producing milk through dry seasons, when cattle and goats struggle. We treat the dromedary as climate infrastructure and build markets around it.</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,minmax(0,1fr))', borderTop: '1px solid #6a3236', marginTop: 8 }}>
              {BENEFITS.map((b, i) => (
                <div key={b} style={{
                  padding: i === 0 ? '20px 14px 0 0' : i === BENEFITS.length - 1 ? '20px 0 0 14px' : '20px 14px 0',
                  borderLeft: i ? '1px solid #6a3236' : undefined,
                  fontWeight: 600, fontSize: 15, lineHeight: 1.4,
                }}>{b}</div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="wrap" style={{ paddingTop: 104, paddingBottom: 104 }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 48, alignItems: 'end', paddingBottom: 56, borderBottom: '1px solid var(--line)' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="eyebrow">Our work</div>
            <h2 style={{ fontSize: 'clamp(32px,3.4vw,44px)', lineHeight: 1.12 }}>Four value chains connecting pastoralists to markets.</h2>
          </div>
          <p className="body">Our camel milk and livestock meats value chains are delivered through Indigenous Connection, our flagship programme. Each is run as a business with local partners, with the aim of creating income that lasts beyond any single grant cycle.</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,250px),1fr))', gap: 40, paddingTop: 56 }}>
          {VALUE_CHAINS.map((v) => (
            <article key={v.title} className="vc">
              {P(v.photo, { ratio: '4/3' })}
              <h3>{v.title}</h3>
              <p className="body" style={{ fontSize: 15 }}>{v.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ background: 'var(--sage-l)' }}>
        <div className="wrap" style={{ paddingTop: 96, paddingBottom: 96, display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(100%,420px),1fr))', gap: 64 }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="eyebrow">Our model</div>
            <h2 style={{ fontSize: 'clamp(30px,3vw,40px)', lineHeight: 1.15 }}>For-profit by design.</h2>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <p className="body" style={{ fontSize: 17 }}>Adaeze Africa is a for-profit organisation. We believe lasting resilience comes from businesses that sustain themselves, and we work with investors, development agencies and NGOs to scale them. Our flagship programme, Indigenous Connection, draws on indigenous knowledge and practice to build value chains with the indigenous peoples of Northern Kenya.</p>
            <Link to="/indigenous-connection" style={{ fontWeight: 600 }}>About Indigenous Connection, our flagship programme →</Link>
          </div>
        </div>
      </section>

      <section style={{ background: 'var(--crimson)', color: '#fff' }}>
        <div className="wrap" style={{ paddingTop: 80, paddingBottom: 80, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 32, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 640 }}>
            <h2 style={{ color: '#fff', fontSize: 'clamp(28px,3vw,40px)', lineHeight: 1.15 }}>Partner with us in Northern Kenya.</h2>
            <p style={{ fontSize: 17, lineHeight: 1.6, color: '#f3dcdc' }}>We welcome conversations with investors and development partners.</p>
          </div>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
            <Link className="btn btn-w" to="/invest">Invest in us</Link>
            <Link className="btn btn-w" to="/contact">Get in touch</Link>
          </div>
        </div>
      </section>
    </>
  );
}
