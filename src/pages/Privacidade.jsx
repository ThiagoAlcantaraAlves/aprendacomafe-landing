import { Link } from 'react-router-dom'
import Nav from '../components/Nav'
import Footer from '../components/Footer'

const s = {
  main: { maxWidth: 680, margin: '0 auto', padding: '100px 24px 80px' },
  label: { fontSize: 11, letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--crown)', marginBottom: 12, display: 'block' },
  h1: { fontFamily: '"Cormorant Garamond", serif', fontSize: '2.8rem', fontWeight: 700, color: 'var(--ink)', marginBottom: 8 },
  date: { fontSize: 13, color: 'var(--muted)', marginBottom: 48, display: 'block' },
  h2: { fontFamily: '"Cormorant Garamond", serif', fontSize: '1.4rem', fontWeight: 600, color: 'var(--ink)', marginTop: 40, marginBottom: 10 },
  p: { fontSize: '0.92rem', lineHeight: 1.85, color: 'var(--muted)', marginBottom: 14 },
  ul: { paddingLeft: 20, marginBottom: 14 },
  li: { fontSize: '0.92rem', lineHeight: 1.85, color: 'var(--muted)', marginBottom: 6 },
  a: { color: 'var(--crown)' },
  strong: { color: 'var(--ink)', fontWeight: 600 },
}

export default function Privacidade() {
  return (
    <>
      <Nav />
      <main style={s.main}>
        <span style={s.label}>Legal</span>
        <h1 style={s.h1}>Política de Privacidade</h1>
        <span style={s.date}>Última atualização: maio de 2026</span>

        <p style={s.p}>O aplicativo <strong style={s.strong}>Aprenda com a Fé</strong> respeita sua privacidade. Esta política descreve quais dados coletamos, como os usamos e quais são seus direitos como usuário.</p>

        <h2 style={s.h2}>1. Quem somos</h2>
        <p style={s.p}>O Aprenda com a Fé é um aplicativo de leitura bíblica desenvolvido para ajudar cristãos a lerem a Bíblia inteira com constância e compreensão. Para dúvidas sobre privacidade, entre em contato: <a href="mailto:contato@aprendacomafe.com.br" style={s.a}>contato@aprendacomafe.com.br</a></p>

        <h2 style={s.h2}>2. Dados que coletamos</h2>
        <p style={s.p}>Coletamos apenas os dados necessários para o funcionamento do aplicativo:</p>
        <ul style={s.ul}>
          <li style={s.li}><strong style={s.strong}>Dados de conta:</strong> e-mail e nome (se você criar uma conta ou usar login social)</li>
          <li style={s.li}><strong style={s.strong}>Progresso de leitura:</strong> capítulos lidos, streaks e planos de leitura, armazenados para sincronização entre dispositivos</li>
          <li style={s.li}><strong style={s.strong}>Dados de uso:</strong> informações anônimas sobre como você usa o app, para melhorar a experiência</li>
          <li style={s.li}><strong style={s.strong}>Dispositivo:</strong> modelo, sistema operacional e idioma, para garantir compatibilidade</li>
        </ul>

        <h2 style={s.h2}>3. Como usamos os dados</h2>
        <ul style={s.ul}>
          <li style={s.li}>Salvar e sincronizar seu progresso de leitura</li>
          <li style={s.li}>Personalizar seu plano e enviar lembretes de leitura</li>
          <li style={s.li}>Melhorar o app com base em uso anônimo agregado</li>
          <li style={s.li}>Comunicação sobre atualizações relevantes (somente se você optar por receber)</li>
        </ul>

        <h2 style={s.h2}>4. Compartilhamento de dados</h2>
        <p style={s.p}>Não vendemos seus dados pessoais. Podemos compartilhá-los apenas com:</p>
        <ul style={s.ul}>
          <li style={s.li}><strong style={s.strong}>Supabase:</strong> banco de dados seguro onde seu progresso é armazenado</li>
          <li style={s.li}><strong style={s.strong}>Expo / EAS:</strong> plataforma de publicação do aplicativo</li>
          <li style={s.li}><strong style={s.strong}>Autoridades legais:</strong> quando exigido por lei</li>
        </ul>

        <h2 style={s.h2}>5. Retenção dos dados</h2>
        <p style={s.p}>Seus dados são mantidos enquanto você tiver uma conta ativa. Ao excluir sua conta, removemos seus dados pessoais em até 30 dias, exceto onde obrigados por lei.</p>

        <h2 style={s.h2}>6. Seus direitos (LGPD)</h2>
        <p style={s.p}>Conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018), você tem direito a:</p>
        <ul style={s.ul}>
          <li style={s.li}>Confirmar se tratamos seus dados pessoais</li>
          <li style={s.li}>Acessar seus dados</li>
          <li style={s.li}>Corrigir dados incompletos ou desatualizados</li>
          <li style={s.li}>Solicitar a exclusão dos seus dados</li>
          <li style={s.li}>Revogar o consentimento a qualquer momento</li>
        </ul>
        <p style={s.p}>Para exercer seus direitos: <a href="mailto:contato@aprendacomafe.com.br" style={s.a}>contato@aprendacomafe.com.br</a></p>

        <h2 style={s.h2}>7. Crianças</h2>
        <p style={s.p}>O aplicativo não é destinado a crianças menores de 13 anos. Não coletamos intencionalmente dados de menores.</p>

        <h2 style={s.h2}>8. Segurança</h2>
        <p style={s.p}>Utilizamos criptografia em trânsito (HTTPS/TLS) e em repouso para proteger seus dados.</p>

        <h2 style={s.h2}>9. Alterações nesta política</h2>
        <p style={s.p}>Podemos atualizar esta política periodicamente. Notificaremos sobre mudanças relevantes por e-mail ou via notificação no app.</p>

        <h2 style={s.h2}>10. Contato</h2>
        <p style={s.p}>Dúvidas: <a href="mailto:contato@aprendacomafe.com.br" style={s.a}>contato@aprendacomafe.com.br</a></p>
      </main>
      <Footer />
    </>
  )
}
