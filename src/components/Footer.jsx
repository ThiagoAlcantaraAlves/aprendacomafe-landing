import { Link } from 'react-router-dom'
import logo from '/Logo Transparente.png'

const s = {
  footer: { borderTop: '1px solid rgba(92,58,30,0.18)', padding: '28px 32px' },
  inner: {
    maxWidth: 1000, margin: '0 auto',
    display: 'flex', flexWrap: 'wrap', alignItems: 'center',
    justifyContent: 'space-between', gap: 16,
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10 },
  logo: { height: 36, width: 36, objectFit: 'contain' },
  brandName: { fontFamily: '"Cormorant Garamond", serif', fontSize: 14, color: 'var(--muted)' },
  links: { display: 'flex', gap: 24 },
  link: { fontSize: 13, color: 'var(--muted)', textDecoration: 'none' },
  copy: { fontSize: 12, color: 'var(--muted)', opacity: 0.65 },
}

export default function Footer() {
  return (
    <footer style={s.footer}>
      <div style={s.inner}>
        <div style={s.brand}>
          <img src={logo} alt="Aprenda com a Fé" style={s.logo} />
          <span style={s.brandName}>Aprenda com a Fé</span>
        </div>
        <div style={s.links}>
          <a href="https://www.instagram.com/aprendacomafe" target="_blank" rel="noopener noreferrer" style={s.link}>@aprendacomafe</a>
          <Link to="/privacidade" style={s.link}>Privacidade</Link>
          <Link to="/termos" style={s.link}>Termos de uso</Link>
        </div>
        <p style={s.copy}>© 2026 Aprenda com a Fé</p>
      </div>
    </footer>
  )
}
