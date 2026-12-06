import { useState } from 'react'
import { WAITLIST_ENDPOINT } from '../lib/env'
import { getUtms } from '../lib/utm'
import { trackLead } from '../lib/analytics'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const s = {
  wrap: { width: '100%', maxWidth: 440, margin: '48px auto 0', textAlign: 'left' },
  title: {
    fontFamily: '"Cormorant Garamond", serif',
    fontSize: '1.35rem', fontWeight: 600, color: 'var(--ink)',
    textAlign: 'center', marginBottom: 8,
  },
  text: {
    fontFamily: 'Lora, serif', fontSize: '0.9rem', lineHeight: 1.7,
    color: 'var(--muted)', textAlign: 'center', marginBottom: 20,
  },
  form: { display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
  input: {
    flex: '1 1 220px',
    fontFamily: 'Lora, serif', fontSize: '1rem',
    padding: '14px 16px', borderRadius: 8,
    border: '1.5px solid rgba(92,58,30,0.18)',
    background: 'transparent', color: 'var(--ink)', outline: 'none',
  },
  button: {
    fontFamily: '"Cormorant Garamond", serif',
    fontSize: '1.05rem', fontWeight: 600,
    padding: '14px 24px', borderRadius: 8,
    border: 0, background: 'var(--ink)', color: 'var(--bg)',
    cursor: 'pointer',
  },
  buttonDisabled: { opacity: 0.6, cursor: 'not-allowed' },
  status: {
    fontFamily: 'Lora, serif', fontSize: '0.88rem', lineHeight: 1.6,
    textAlign: 'center', marginTop: 14, minHeight: '1.4em',
  },
  error: { color: '#8B2E1F' },
  success: { color: 'var(--crown)' },
  hint: { color: 'var(--muted)' },
}

export default function WaitlistForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  async function onSubmit(event) {
    event.preventDefault()
    const trimmed = email.trim()

    if (!EMAIL_RE.test(trimmed)) {
      setStatus('error')
      setMessage('Informe um e-mail válido.')
      return
    }

    if (!WAITLIST_ENDPOINT) {
      setStatus('error')
      setMessage('A lista de espera ainda não está recebendo cadastros. Volte em breve.')
      return
    }

    setStatus('submitting')
    setMessage('')

    try {
      const response = await fetch(WAITLIST_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          email: trimmed,
          origem: 'landing-aprendacomafe',
          ...getUtms(),
        }),
      })

      if (!response.ok) {
        throw new Error('request_failed')
      }

      setStatus('success')
      setMessage('Pronto. Te avisamos neste e-mail quando o app estiver nas lojas.')
      setEmail('')
      trackLead()
    } catch {
      setStatus('error')
      setMessage('Não foi possível guardar seu e-mail. Tente de novo em instantes.')
    }
  }

  const busy = status === 'submitting'
  const statusStyle = {
    ...s.status,
    ...(status === 'success' ? s.success : status === 'error' ? s.error : s.hint),
  }

  return (
    <div id="lista-espera" style={s.wrap}>
      <h3 style={s.title}>Lista de espera</h3>
      <p style={s.text}>
        Deixe seu e-mail e te avisamos quando o app estiver na App Store e no Google Play.
      </p>
      <form onSubmit={onSubmit} style={s.form} noValidate>
        <label htmlFor="waitlist-email" className="sr-only" style={{ position: 'absolute', left: -9999 }}>
          E-mail
        </label>
        <input
          id="waitlist-email"
          type="email"
          name="email"
          autoComplete="email"
          inputMode="email"
          placeholder="Seu e-mail"
          value={email}
          onChange={(event) => {
            setEmail(event.target.value)
            if (status !== 'idle' && status !== 'submitting') {
              setStatus('idle')
              setMessage('')
            }
          }}
          disabled={busy}
          required
          style={s.input}
        />
        <button
          type="submit"
          disabled={busy}
          style={{ ...s.button, ...(busy ? s.buttonDisabled : {}) }}
        >
          {busy ? 'Enviando...' : 'Quero ser avisado'}
        </button>
      </form>
      <p role="status" aria-live="polite" style={statusStyle}>
        {message}
      </p>
    </div>
  )
}
