import { Link } from 'react-router-dom'
import logo from '/Logo Transparente.png'

const s = {
  nav: {
    position: 'fixed', top: 0, left: 0, right: 0, zIndex: 50,
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '16px 32px',
    background: 'rgba(235,224,208,0.92)',
    backdropFilter: 'blur(8px)',
    borderBottom: '1px solid rgba(92,58,30,0.18)',
  },
  brand: { display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' },
  logo: { height: 44, width: 44, objectFit: 'contain' },
  name: { fontFamily: '"Cormorant Garamond", serif', fontSize: 17, fontWeight: 600, color: 'var(--ink)' },
  ig: { fontFamily: 'Lora, serif', fontSize: 13, color: 'var(--muted)', textDecoration: 'none' },
}

export default function Nav() {
  return (
    <nav style={s.nav}>
      <Link to="/" style={s.brand}>
        <img src={logo} alt="Aprenda com a Fé" style={s.logo} />
        <span style={s.name}>Aprenda com a Fé</span>
      </Link>
      <a href="https://www.instagram.com/aprendacomafe" target="_blank" rel="noopener noreferrer" style={s.ig}>
        @aprendacomafe
      </a>
    </nav>
  )
}
