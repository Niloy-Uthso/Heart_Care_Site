import React, { useEffect, useRef, useState } from 'react';

/* ─── Data ─────────────────────────────────────────────── */
const DISEASES = [
  {
    id: 1,
    name: 'Coronary Artery Disease',
    abbr: 'CAD',
    deaths: '7.4M',
    label: 'deaths per year',
    pct: 41,
    desc: 'Fatty deposits narrow the coronary arteries, starving the heart muscle of oxygen. The leading trigger of heart attacks worldwide.',
    color: '#e11d48',
    icon: (
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <circle cx="36" cy="36" r="34" fill="#fff0f3" />
        <path d="M12 36 Q22 20 36 36 Q50 52 60 36" stroke="#e11d48" strokeWidth="5" strokeLinecap="round" fill="none" />
        <ellipse cx="36" cy="36" rx="8" ry="4.5" fill="#fbbf24" />
        <ellipse cx="36" cy="36" rx="4.5" ry="3" fill="#f59e0b" />
        <circle cx="55" cy="18" r="9" fill="#e11d48" />
        <rect x="53.5" y="13" width="3" height="7" rx="1.5" fill="white" />
        <circle cx="55" cy="23" r="1.5" fill="white" />
      </svg>
    ),
  },
  {
    id: 2,
    name: 'Heart Failure',
    abbr: 'HF',
    deaths: '64M',
    label: 'people living with HF',
    pct: 35,
    desc: 'A weakened heart can no longer pump blood efficiently, causing breathlessness, fluid buildup, and severe fatigue.',
    color: '#0891b2',
    icon: (
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <circle cx="36" cy="36" r="34" fill="#f0f9ff" />
        <path d="M36 55C36 55 14 41 14 26c0-7 6-12 12-12 3.8 0 7.4 2 10 5.5C38.6 16 42.2 14 46 14c6 0 12 5 12 12C58 41 36 55 36 55Z"
          fill="#bae6fd" stroke="#0891b2" strokeWidth="2.5" />
        <path d="M29 34 L25 38 L29 42" stroke="#0891b2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M43 34 L47 38 L43 42" stroke="#0891b2" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M36 30 L36 44" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M32 41 L36 45 L40 41" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
  {
    id: 3,
    name: 'Arrhythmia',
    abbr: 'ARR',
    deaths: '5M',
    label: 'sudden cardiac deaths/yr',
    pct: 28,
    desc: 'An irregular heartbeat — too fast, too slow, or chaotic — can deprive organs of blood and cause sudden cardiac arrest.',
    color: '#f97316',
    icon: (
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <circle cx="36" cy="36" r="34" fill="#fff7ed" />
        <polyline points="8,36 17,36 21,24 25,48 29,32 33,41 39,16 43,56 47,36 56,36 64,36"
          stroke="#e11d48" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <circle cx="39" cy="16" r="4" fill="#fbbf24" opacity="0.9" />
      </svg>
    ),
  },
  {
    id: 4,
    name: 'Stroke',
    abbr: 'STR',
    deaths: '12.2M',
    label: 'new cases each year',
    pct: 55,
    desc: 'Blood clots or ruptured vessels block oxygen to the brain. Up to 87% of strokes are directly linked to cardiovascular conditions.',
    color: '#a855f7',
    icon: (
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <circle cx="36" cy="36" r="34" fill="#faf5ff" />
        <path d="M25 48C17 48 13 42 15 34C17 25 23 21 31 23C33 19 41 19 43 23C51 21 57 25 59 34C61 42 57 48 49 48Z"
          fill="#e9d5ff" stroke="#a855f7" strokeWidth="2.2" />
        <circle cx="41" cy="33" r="7" fill="#e11d48" opacity="0.88" />
        <line x1="41" y1="27" x2="41" y2="39" stroke="white" strokeWidth="2" strokeLinecap="round" />
        <line x1="35" y1="33" x2="47" y2="33" stroke="white" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 5,
    name: 'Hypertensive Heart Disease',
    abbr: 'HHD',
    deaths: '10.4M',
    label: 'deaths annually',
    pct: 48,
    desc: 'Chronic high blood pressure forces the heart to overwork, thickening its walls until the muscle eventually fails.',
    color: '#16a34a',
    icon: (
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <circle cx="36" cy="36" r="34" fill="#f0fdf4" />
        <circle cx="36" cy="36" r="18" stroke="#16a34a" strokeWidth="3" fill="none" />
        <circle cx="36" cy="36" r="18" stroke="#e11d48" strokeWidth="3" fill="none"
          strokeDasharray="56 57" strokeDashoffset="-14" strokeLinecap="round" />
        <line x1="36" y1="36" x2="49" y2="24" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="36" cy="36" r="3" fill="#e11d48" />
        <text x="50" y="23" fill="#e11d48" fontSize="8" fontWeight="700">HI</text>
      </svg>
    ),
  },
  {
    id: 6,
    name: 'Rheumatic Heart Disease',
    abbr: 'RHD',
    deaths: '319K',
    label: 'deaths each year',
    pct: 18,
    desc: 'Repeated strep throat infections scar the heart valves. Disproportionately affects children and young adults in lower-income nations.',
    color: '#d97706',
    icon: (
      <svg viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%' }}>
        <circle cx="36" cy="36" r="34" fill="#fffbeb" />
        <path d="M36 18C36 18 22 27 22 40C22 49 28 54 36 54C44 54 50 49 50 40C50 27 36 18 36 18Z"
          fill="#fde68a" stroke="#d97706" strokeWidth="2.5" opacity="0.7" />
        <path d="M28 38 L36 32 L44 38" stroke="#d97706" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M33 36 L36 42 L39 36" stroke="#e11d48" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
  },
];

const GLOBAL_STATS = [
  { value: '17.9M', label: 'Deaths per year', sub: '~31% of all global deaths' },
  { value: '523M', label: 'People affected', sub: 'Living with cardiovascular disease' },
  { value: '#1', label: 'Leading cause of death', sub: 'Globally for over two decades' },
  { value: '85%', label: 'Burden in low-income nations', sub: 'Per WHO global estimates' },
];

/* ─── Hook ──────────────────────────────────────────────── */
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

/* ─── Progress Bar ──────────────────────────────────────── */
function Bar({ pct, color, go }) {
  return (
    <div style={{ background: '#f1f5f9', borderRadius: 99, height: 5, overflow: 'hidden', marginTop: 12 }}>
      <div style={{
        height: '100%', borderRadius: 99,
        background: `linear-gradient(90deg, ${color}, #e11d48)`,
        width: go ? `${pct}%` : '0%',
        transition: 'width 1.3s cubic-bezier(.4,0,.2,1)',
      }} />
    </div>
  );
}

/* ─── Disease Card ──────────────────────────────────────── */
function DiseaseCard({ d, index, go }) {
  const [hov, setHov] = useState(false);
  return (
    <div
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      style={{
        background: '#fff',
        border: `1.5px solid ${hov ? d.color + '44' : '#f1f5f9'}`,
        borderRadius: 20,
        padding: '26px 22px 22px',
        boxShadow: hov
          ? `0 16px 48px 0 ${d.color}16, 0 2px 8px #00000008`
          : '0 2px 14px #00000008',
        transition: 'all 0.35s cubic-bezier(.4,0,.2,1)',
        transform: go ? (hov ? 'translateY(-5px)' : 'translateY(0px)') : 'translateY(28px)',
        opacity: go ? 1 : 0,
        transitionDelay: go ? `${index * 90}ms` : '0ms',
        display: 'flex', flexDirection: 'column',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
        <div style={{ width: 62, height: 62, flexShrink: 0 }}>{d.icon}</div>
        <span style={{
          fontSize: 10, fontWeight: 700, letterSpacing: '0.1em',
          background: 'linear-gradient(90deg,#0891b2,#e11d48)',
          color: '#fff', padding: '4px 10px', borderRadius: 99,
          fontFamily: "'Georgia', serif", marginTop: 6,
        }}>{d.abbr}</span>
      </div>

      <div style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 16, color: '#0f172a', marginBottom: 8, lineHeight: 1.3 }}>
        {d.name}
      </div>

      <div style={{ fontFamily: "'Georgia', serif", fontSize: 13.5, color: '#64748b', lineHeight: 1.7, flexGrow: 1, marginBottom: 16 }}>
        {d.desc}
      </div>

      <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
        <span style={{
          fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 28, lineHeight: 1,
          background: 'linear-gradient(90deg,#0891b2,#e11d48)',
          WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
        }}>{d.deaths}</span>
        <span style={{ fontFamily: "'Georgia', serif", fontSize: 12, color: '#94a3b8', fontStyle: 'italic' }}>
          {d.label}
        </span>
      </div>

      <Bar pct={d.pct} color={d.color} go={go} />

      <div style={{ fontFamily: "'Georgia', serif", fontSize: 11, color: '#cbd5e1', marginTop: 4, textAlign: 'right', fontStyle: 'italic' }}>
        share of cardiovascular mortality
      </div>
    </div>
  );
}

/* ─── Main ──────────────────────────────────────────────── */
const Description = () => {
  const [headRef, headVis] = useInView(0.1);
  const [statsRef, statsVis] = useInView(0.1);
  const [cardsRef, cardsVis] = useInView(0.05);

  const anim = (vis, delay = 0) => ({
    opacity: vis ? 1 : 0,
    transform: vis ? 'translateY(0)' : 'translateY(22px)',
    transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
  });

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: '#fff', color: '#0f172a' }}>

      {/* ── Header ─── */}
      <div ref={headRef} style={{ maxWidth: 760, margin: '0 auto', padding: '88px 24px 44px', textAlign: 'center' }}>

        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 8,
          border: '1.5px solid #e2e8f0', borderRadius: 99,
          padding: '6px 18px', marginBottom: 30,
          ...anim(headVis, 0),
        }}>
          <svg width="13" height="13" viewBox="0 0 20 20" fill="none">
            <path d="M10 17C10 17 3 12 3 7C3 4.8 4.8 3 7 3C8.4 3 9.6 3.8 10 5C10.4 3.8 11.6 3 13 3C15.2 3 17 4.8 17 7C17 12 10 17 10 17Z"
              fill="url(#hlg)" />
            <defs>
              <linearGradient id="hlg" x1="3" y1="3" x2="17" y2="17">
                <stop stopColor="#0891b2" />
                <stop offset="1" stopColor="#e11d48" />
              </linearGradient>
            </defs>
          </svg>
          <span style={{ fontFamily: "'Georgia', serif", fontSize: 11, fontWeight: 700, letterSpacing: '0.1em', color: '#94a3b8' }}>
            CARDIOVASCULAR AWARENESS
          </span>
        </div>

        <h2 style={{
          fontFamily: "'Georgia', serif",
          fontSize: 'clamp(30px, 5.5vw, 52px)',
          fontWeight: 700, lineHeight: 1.1,
          margin: '0 0 22px', color: '#0f172a',
          ...anim(headVis, 100),
        }}>
          The Silent Crisis{' '}
          <span style={{
            background: 'linear-gradient(90deg, #0891b2, #e11d48)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            Beating&nbsp;Against&nbsp;Us
          </span>
        </h2>

        <p style={{
          fontFamily: "'Georgia', serif",
          fontSize: 17, lineHeight: 1.78, color: '#64748b',
          maxWidth: 600, margin: '0 auto',
          ...anim(headVis, 200),
        }}>
          Cardiovascular diseases claim more lives than any other cause on Earth — yet up to 80% are preventable.
          Understanding these silent threats is the first, most powerful step toward protecting your heart.
        </p>

        <div style={{
          margin: '38px auto 0', width: 56, height: 3, borderRadius: 99,
          background: 'linear-gradient(90deg,#0891b2,#e11d48)',
          ...anim(headVis, 300),
        }} />
      </div>

      {/* ── Global Stats Band ─── */}
      <div ref={statsRef} style={{ background: '#0f172a', margin: '0 0 80px' }}>
        <div style={{
          maxWidth: 1120, margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        }}>
          {GLOBAL_STATS.map((s, i) => (
            <div key={i} style={{
              padding: '38px 28px',
              borderRight: i < GLOBAL_STATS.length - 1 ? '1px solid #1e293b' : 'none',
              textAlign: 'center',
              ...anim(statsVis, i * 90),
            }}>
              <div style={{
                fontFamily: "'Georgia', serif", fontSize: 40, fontWeight: 700, lineHeight: 1,
                background: 'linear-gradient(90deg,#0891b2,#e11d48)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
                marginBottom: 8,
              }}>{s.value}</div>
              <div style={{ fontFamily: "'Georgia', serif", fontSize: 14, color: '#e2e8f0', fontWeight: 600, marginBottom: 4 }}>
                {s.label}
              </div>
              <div style={{ fontFamily: "'Georgia', serif", fontSize: 12, color: '#475569', fontStyle: 'italic' }}>
                {s.sub}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Disease Cards ─── */}
      <div ref={cardsRef} style={{ maxWidth: 1120, margin: '0 auto', padding: '0 24px 100px' }}>

        <div style={{ textAlign: 'center', marginBottom: 48, ...anim(cardsVis, 0) }}>
          <p style={{
            fontFamily: "'Georgia', serif", fontSize: 13, letterSpacing: '0.1em',
            fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', margin: 0,
          }}>Six Fatal Diseases — Global Data</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: 24,
        }}>
          {DISEASES.map((d, i) => (
            <DiseaseCard key={d.id} d={d} index={i} go={cardsVis} />
          ))}
        </div>

        {/* Source note */}
        <div style={{
          marginTop: 54,
          padding: '22px 26px',
          background: '#f8fafc',
          borderRadius: 14,
          borderLeft: '4px solid #0891b2',
          display: 'flex', alignItems: 'flex-start', gap: 14,
          ...anim(cardsVis, 600),
        }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" style={{ flexShrink: 0, marginTop: 2 }}>
            <circle cx="12" cy="12" r="10" stroke="#0891b2" strokeWidth="1.8" />
            <line x1="12" y1="8" x2="12" y2="12" stroke="#0891b2" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="16" r="1" fill="#0891b2" />
          </svg>
          <p style={{ fontFamily: "'Georgia', serif", fontSize: 13, color: '#64748b', lineHeight: 1.75, margin: 0 }}>
            <strong style={{ color: '#334155' }}>Data sources:</strong>{' '}
            World Health Organization (WHO) Global Health Estimates, the Global Burden of Disease Study (IHME),
            and the American Heart Association. Figures reflect the most recent worldwide estimates. Country-level data may differ.
          </p>
        </div>
      </div>

    </div>
  );
};

export default Description;