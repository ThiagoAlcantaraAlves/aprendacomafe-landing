import Nav from '../components/Nav'
import Footer from '../components/Footer'
import WaitlistForm from '../components/WaitlistForm'
import logo from '/Logo Transparente.png'
import { APP_STORE_URL, PLAY_STORE_URL } from '../lib/env'
import { trackCtaClick } from '../lib/analytics'

const s = {
  hero: {
    minHeight: '100vh',
    display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
    textAlign: 'center', padding: '96px 24px 64px',
  },
  heroLogo: { height: 160, width: 160, objectFit: 'contain', marginBottom: 32 },
  label: {
    fontFamily: 'Lora, serif', fontSize: 11, fontWeight: 500,
    letterSpacing: '0.22em', textTransform: 'uppercase',
    color: 'var(--crown)', marginBottom: 24,
  },
  h1: {
    fontFamily: '"Cormorant Garamond", serif',
    fontSize: 'clamp(2.6rem, 6vw, 5rem)',
    fontWeight: 700, lineHeight: 1.08,
    color: 'var(--ink)', maxWidth: 700, marginBottom: 24,
  },
  em: { fontStyle: 'italic', color: 'var(--crown)' },
  sub: {
    fontFamily: 'Lora, serif', fontSize: '1.05rem', lineHeight: 1.75,
    color: 'var(--muted)', maxWidth: 480, marginBottom: 48,
  },
  cta: {
    display: 'inline-block',
    background: 'var(--ink)', color: 'var(--bg)',
    fontFamily: '"Cormorant Garamond", serif',
    fontSize: '1.1rem', fontWeight: 600,
    padding: '16px 40px', borderRadius: 6,
    textDecoration: 'none',
  },
  note: { fontFamily: 'Lora, serif', fontSize: 12, color: 'var(--muted)', marginTop: 14 },
  sep: { width: '100%', height: 1, background: 'rgba(92,58,30,0.18)' },
  features: { padding: '96px 24px', maxWidth: 1000, margin: '0 auto' },
  sectionLabel: {
    fontFamily: 'Lora, serif', fontSize: 11, letterSpacing: '0.22em',
    textTransform: 'uppercase', color: 'var(--crown)',
    textAlign: 'center', marginBottom: 14,
  },
  h2: {
    fontFamily: '"Cormorant Garamond", serif',
    fontSize: 'clamp(1.8rem, 3vw, 2.5rem)', fontWeight: 700,
    color: 'var(--ink)', textAlign: 'center', marginBottom: 64,
  },
  grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 40 },
  feature: { display: 'flex', flexDirection: 'column', gap: 14 },
  num: {
    width: 40, height: 40, borderRadius: '50%',
    border: '1.5px solid rgba(92,58,30,0.18)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: '"Cormorant Garamond", serif', fontSize: '1rem',
    fontWeight: 700, color: 'var(--crown)',
  },
  featureH3: { fontFamily: '"Cormorant Garamond", serif', fontSize: '1.2rem', fontWeight: 600, color: 'var(--ink)' },
  featureP: { fontFamily: 'Lora, serif', fontSize: '0.9rem', lineHeight: 1.8, color: 'var(--muted)' },
  download: { padding: '96px 24px', maxWidth: 600, margin: '0 auto', textAlign: 'center' },
  storeRow: { display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' },
  storeBtn: {
    display: 'flex', alignItems: 'center', gap: 12,
    padding: '14px 24px', borderRadius: 8,
    border: '1.5px solid rgba(92,58,30,0.18)',
    textDecoration: 'none',
    background: 'transparent',
    cursor: 'pointer',
  },
  storeBtnLabel: { textAlign: 'left' },
  storeBtnSmall: { display: 'block', fontSize: 10, color: 'var(--muted)', fontFamily: 'Lora, serif' },
  storeBtnStrong: { fontFamily: '"Cormorant Garamond", serif', fontSize: 15, fontWeight: 600, color: 'var(--ink)' },
}

const AppleIcon = () => (
  <svg width="28" height="28" fill="var(--ink)" viewBox="0 0 24 24">
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
  </svg>
)

const PlayIcon = () => (
  <svg width="28" height="28" fill="var(--ink)" viewBox="0 0 24 24">
    <path d="M3.18 23.76c.3.17.64.24.99.2l12.6-7.27-2.79-2.79-10.8 9.86zM.54 1.9C.2 2.26 0 2.8 0 3.49v17.02c0 .69.2 1.23.54 1.59l.08.08 9.54-9.54v-.22L.62 1.82l-.08.08zM20.56 10.04L17.5 8.27l-3.07 3.08 3.07 3.07 3.09-1.78c.88-.51.88-1.33-.03-1.6zM4.17.24L16.79 7.5l-2.79 2.79L3.18.43c.3-.17.65-.24.99-.19z" />
  </svg>
)

function StoreButton({ href, icon, availableLabel, storeName }) {
  if (href) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" style={s.storeBtn}>
        {icon}
        <div style={s.storeBtnLabel}>
          <small style={s.storeBtnSmall}>{availableLabel}</small>
          <strong style={s.storeBtnStrong}>{storeName}</strong>
        </div>
      </a>
    )
  }

  return (
    <a href="#lista-espera" style={s.storeBtn}>
      {icon}
      <div style={s.storeBtnLabel}>
        <small style={s.storeBtnSmall}>Em breve</small>
        <strong style={s.storeBtnStrong}>{storeName}</strong>
      </div>
    </a>
  )
}

export default function Home() {
  const hasAnyStore = Boolean(APP_STORE_URL || PLAY_STORE_URL)
  const showWaitlist = !APP_STORE_URL || !PLAY_STORE_URL

  return (
    <>
      <Nav />
      <section style={s.hero}>
        <img src={logo} alt="Aprenda com a Fé" style={s.heroLogo} />
        <p style={s.label}>Leitura bíblica com profundidade</p>
        <h1 style={s.h1}>
          A Bíblia do começo<br />
          ao fim —&nbsp;<em style={s.em}>sem desistir</em><br />
          no Levítico
        </h1>
        <p style={s.sub}>
          Hebraico, grego e aramaico explicados em linguagem simples.<br />
          Sem precisar virar teólogo.
        </p>
        <a href="#download" style={s.cta} onClick={trackCtaClick}>Começar pelo Gênesis</a>
        <p style={s.note}>Grátis · iOS e Android</p>
      </section>

      <div style={s.sep} />

      <section style={s.features}>
        <p style={s.sectionLabel}>Por que funciona</p>
        <h2 style={s.h2}>Leitura com sentido, não só com dever</h2>
        <div style={s.grid}>
          {[
            { num: 'I', title: 'Plano personalizado', text: 'Começa pelo Gênesis ou onde a Bíblia te chama. O app acompanha teu ritmo — um capítulo por dia já basta.' },
            { num: 'II', title: 'Significado original', text: 'Palavras em hebraico, grego e aramaico explicadas em português simples. Você entende o que o autor quis dizer.' },
            { num: 'III', title: 'Constância sem culpa', text: 'Lembretes gentis, não cobrança. Cada sessão é curta o suficiente para caber na sua rotina real.' },
          ].map(f => (
            <div key={f.num} style={s.feature}>
              <div style={s.num}>{f.num}</div>
              <h3 style={s.featureH3}>{f.title}</h3>
              <p style={s.featureP}>{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      <div style={s.sep} />

      <section id="download" style={s.download}>
        <p style={s.sectionLabel}>{hasAnyStore ? 'Disponível agora' : 'Em breve nas lojas'}</p>
        <h2 style={{ ...s.h2, marginBottom: 24 }}>
          {hasAnyStore ? 'Baixe gratuitamente' : 'Entre na lista de espera'}
        </h2>
        <p style={{ ...s.featureP, textAlign: 'center', marginBottom: 48 }}>
          {hasAnyStore
            ? 'iOS e Android. Sem assinatura para começar.'
            : 'O app ainda não está na App Store nem no Google Play. Deixe seu e-mail e te avisamos quando estiver disponível.'}
        </p>
        <div style={s.storeRow}>
          <StoreButton
            href={APP_STORE_URL}
            icon={<AppleIcon />}
            availableLabel="Baixar na"
            storeName="App Store"
          />
          <StoreButton
            href={PLAY_STORE_URL}
            icon={<PlayIcon />}
            availableLabel="Disponível no"
            storeName="Google Play"
          />
        </div>
        {showWaitlist ? <WaitlistForm /> : null}
      </section>

      <Footer />
    </>
  )
}
