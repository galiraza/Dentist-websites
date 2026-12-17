import {
  ArrowRight,
  Award,
  Calendar,
  Clock,
  MapPin,
  MessageCircle,
  Phone,
  Scan,
  ShieldCheck,
  Smile,
  Sparkles,
  Star,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import { BookingModal } from './components/BookingModal';
import { TiltCard } from './components/TiltCard';
import { Tooth3DCanvas } from './components/Tooth3DCanvas';

const TREATMENTS = [
  {
    icon: Sparkles,
    title: '3D Dental Implants',
    tag: 'Guided Surgery',
    desc: 'Computer-guided titanium & zirconia implants placed with sub-millimeter 3D CBCT precision.',
  },
  {
    icon: Smile,
    title: 'Invisible Aligners',
    tag: 'Digital Orthodontic',
    desc: 'Custom 3D-printed clear aligners with a virtual preview of your final smile before day one.',
  },
  {
    icon: Award,
    title: 'Porcelain Veneers',
    tag: 'Smile Makeover',
    desc: 'Ultra-thin Hollywood-grade ceramic veneers crafted for natural translucency and symmetry.',
  },
  {
    icon: Scan,
    title: '3D CBCT & Intraoral Scan',
    tag: 'Zero Gagging',
    desc: 'High-speed optical 3D impressions replacing messy putty molds with instant diagnostics.',
  },
  {
    icon: ShieldCheck,
    title: 'Microscopic Root Canal',
    tag: 'Pain-Free',
    desc: 'Single-visit rotary endodontics under high-magnification optics with gentle anesthesia.',
  },
  {
    icon: Star,
    title: 'Laser Teeth Whitening',
    tag: '45-Min Session',
    desc: 'Enamel-safe cold-light laser whitening for up to 6 shades brighter results in one visit.',
  },
];

const DOCTORS = [
  {
    name: 'Dr. Hamza Qureshi',
    role: 'Lead Implantologist & Prosthodontist',
    exp: '14+ Years · BDS, FCPS',
    initials: 'HQ',
  },
  {
    name: 'Dr. Zara Mansoor',
    role: 'Cosmetic Dentist & Smile Designer',
    exp: '11+ Years · BDS, MSc Aesthetic Dentistry',
    initials: 'ZM',
  },
  {
    name: 'Dr. Bilal Tariq',
    role: 'Specialist Orthodontist (Aligners)',
    exp: '9+ Years · BDS, MCPS Orthodontics',
    initials: 'BT',
  },
];

const TESTIMONIALS = [
  {
    author: 'Sana & Fahad M.',
    area: 'DHA Phase 5, Lahore',
    quote:
      'Seeing the 3D scan of my aligner plan on screen before starting made all the difference. Zero pain and spotless hygiene.',
  },
  {
    author: 'Usman Raza',
    area: 'Gulberg III, Lahore',
    quote:
      'Got my implant and crown done with zero discomfort. The clinic feels like a modern tech studio rather than a scary dentist.',
  },
  {
    author: 'Hira Nawaz',
    area: 'Johar Town, Lahore',
    quote:
      'Booked via WhatsApp in 2 minutes and got my laser whitening done during lunch break. Highly recommended!',
  },
];

export function App() {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [smileSlider, setSmileSlider] = useState(55);

  const clientBranding = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      clinicName: params.get('clinic') || 'PearlCraft Dental Studio',
      area: params.get('area') || 'Gulberg III, Lahore',
      phone: params.get('phone') || '+92 300 1234567',
    };
  }, []);

  const whatsappHref = `https://wa.me/${clientBranding.phone.replace(/[^\d]/g, '')}`;

  return (
    <div className="site-root">
      <div className="ambient-orb orb-1" />
      <div className="ambient-orb orb-2" />

      <header className="glass-nav">
        <div className="nav-inner">
          <a href="#top" className="brand">
            <span className="brand-badge">3D</span>
            <span className="brand-text">
              <strong>{clientBranding.clinicName}</strong>
              <small>{clientBranding.area}</small>
            </span>
          </a>

          <nav className="nav-links">
            <a href="#treatments">Treatments</a>
            <a href="#tech">3D Tech</a>
            <a href="#doctors">Specialists</a>
            <a href="#reviews">Reviews</a>
          </nav>

          <button type="button" className="btn-glow" onClick={() => setBookingOpen(true)}>
            <Calendar size={15} />
            Book Visit
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="hero-pill">
              <Sparkles size={14} />
              Next-Gen 3D Digital Dentistry · {clientBranding.area}
            </div>
            <h1>
              Precision 3D Care for Your{' '}
              <span className="gradient-text">Most Confident Smile</span>
            </h1>
            <p className="hero-sub">
              Experience pain-free implants, invisible aligners, and same-day digital smile
              makeovers powered by 3D CBCT imaging and optical intraoral scanning.
            </p>

            <div className="hero-actions">
              <button type="button" className="btn-glow btn-lg" onClick={() => setBookingOpen(true)}>
                Book 3D Consultation <ArrowRight size={17} />
              </button>
              <a href={whatsappHref} target="_blank" rel="noreferrer" className="btn-glass btn-lg">
                <MessageCircle size={17} /> WhatsApp Clinic
              </a>
            </div>

            <div className="hero-stats">
              <div className="stat-chip">
                <strong>4.9 ★</strong>
                <span>500+ Google Reviews</span>
              </div>
              <div className="stat-chip">
                <strong>15+ Yrs</strong>
                <span>Specialist Care</span>
              </div>
              <div className="stat-chip">
                <strong>100%</strong>
                <span>Sterilized &amp; Digital</span>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <Tooth3DCanvas />
          </div>
        </section>

        <section id="treatments" className="section-wrap">
          <div className="section-head">
            <span className="eyebrow">Signature Treatments</span>
            <h2>Designed Around Comfort &amp; 3D Accuracy</h2>
            <p>Hover any card to experience interactive 3D depth.</p>
          </div>

          <div className="card-grid-3">
            {TREATMENTS.map((item) => {
              const Icon = item.icon;
              return (
                <TiltCard key={item.title} className="treatment-card">
                  <div className="card-top">
                    <span className="icon-3d">
                      <Icon size={20} />
                    </span>
                    <span className="tag-pill">{item.tag}</span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                  <button
                    type="button"
                    className="card-link"
                    onClick={() => setBookingOpen(true)}
                  >
                    Schedule Consultation <ArrowRight size={14} />
                  </button>
                </TiltCard>
              );
            })}
          </div>
        </section>

        <section id="tech" className="section-wrap tech-section">
          <div className="tech-grid">
            <div className="tech-copy">
              <span className="eyebrow">Digital Smile Preview</span>
              <h2>See Your Transformation Before Treatment Begins</h2>
              <p>
                Our 3D Smile Design workflow maps your facial proportions and tooth geometry so
                you can preview your brightened, aligned smile in real time.
              </p>
              <ul className="tech-list">
                <li>
                  <ShieldCheck size={17} /> Radiation-safe 3D CBCT diagnostics
                </li>
                <li>
                  <Scan size={17} /> Digital intraoral scan in under 90 seconds
                </li>
                <li>
                  <Clock size={17} /> Same-day crowns &amp; express whitening
                </li>
              </ul>
              <button type="button" className="btn-glow" onClick={() => setBookingOpen(true)}>
                Get Your Free 3D Scan
              </button>
            </div>

            <TiltCard className="smile-compare-card">
              <div className="compare-stage">
                <div className="compare-layer compare-before">
                  <span className="compare-badge">Before</span>
                  <div className="smile-graphic smile-before">
                    <div className="teeth-row teeth-dull">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <p>Discoloration &amp; minor crowding</p>
                  </div>
                </div>

                <div
                  className="compare-layer compare-after"
                  style={{ clipPath: `inset(0 0 0 ${smileSlider}%)` }}
                >
                  <span className="compare-badge compare-badge-after">After 3D Design</span>
                  <div className="smile-graphic smile-after">
                    <div className="teeth-row teeth-bright">
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                      <span />
                    </div>
                    <p>Aligned, B1 pearl-white finish</p>
                  </div>
                </div>

                <div className="compare-divider" style={{ left: `${smileSlider}%` }} />
              </div>

              <div className="slider-control">
                <span>Before</span>
                <input
                  type="range"
                  min={10}
                  max={90}
                  value={smileSlider}
                  onChange={(e) => setSmileSlider(Number(e.target.value))}
                  aria-label="Before and After Smile Comparison"
                />
                <span>After</span>
              </div>
            </TiltCard>
          </div>
        </section>

        <section id="doctors" className="section-wrap">
          <div className="section-head">
            <span className="eyebrow">Meet Our Specialists</span>
            <h2>Experienced Hands. Modern Mindsets.</h2>
          </div>

          <div className="card-grid-3">
            {DOCTORS.map((doc) => (
              <TiltCard key={doc.name} className="doctor-card">
                <div className="doctor-avatar">{doc.initials}</div>
                <h3>{doc.name}</h3>
                <p className="doc-role">{doc.role}</p>
                <span className="doc-exp">{doc.exp}</span>
              </TiltCard>
            ))}
          </div>
        </section>

        <section id="reviews" className="section-wrap">
          <div className="section-head">
            <span className="eyebrow">Patient Stories</span>
            <h2>Trusted Across Lahore</h2>
          </div>

          <div className="card-grid-3">
            {TESTIMONIALS.map((t) => (
              <TiltCard key={t.author} className="review-card">
                <div className="stars-row">★★★★★</div>
                <p className="review-quote">“{t.quote}”</p>
                <div className="review-author">
                  <strong>{t.author}</strong>
                  <span>{t.area}</span>
                </div>
              </TiltCard>
            ))}
          </div>
        </section>

        <section className="cta-banner">
          <div>
            <h2>Ready for a Pain-Free Dental Experience?</h2>
            <p>
              Visit {clientBranding.clinicName} in {clientBranding.area} or message us directly on
              WhatsApp.
            </p>
          </div>
          <div className="cta-actions">
            <button type="button" className="btn-glow btn-lg" onClick={() => setBookingOpen(true)}>
              Book Appointment
            </button>
            <a href={`tel:${clientBranding.phone.replace(/\s+/g, '')}`} className="btn-glass btn-lg">
              <Phone size={16} /> {clientBranding.phone}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-inner">
          <div>
            <strong>{clientBranding.clinicName}</strong>
            <p className="footer-meta">
              <MapPin size={14} /> {clientBranding.area} · <Clock size={14} /> Mon–Sat: 10 AM – 9 PM
            </p>
          </div>
          <div className="footer-note">
            Interactive 3D Dental Clinic Demo · Built for Lahore Dental Practices
          </div>
        </div>
      </footer>

      <a
        href={whatsappHref}
        target="_blank"
        rel="noreferrer"
        className="floating-wa"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={22} />
      </a>

      <BookingModal
        open={bookingOpen}
        onClose={() => setBookingOpen(false)}
        clinicName={clientBranding.clinicName}
        defaultArea={clientBranding.area}
      />
    </div>
  );
}

export default App;
