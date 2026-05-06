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

export default function Termos() {
  return (
    <>
      <Nav />
      <main style={s.main}>
        <span style={s.label}>Legal</span>
        <h1 style={s.h1}>Termos de Uso</h1>
        <span style={s.date}>Última atualização: maio de 2026</span>

        <p style={s.p}>Ao baixar ou utilizar o aplicativo <strong style={s.strong}>Aprenda com a Fé</strong>, você concorda com estes Termos de Uso.</p>

        <h2 style={s.h2}>1. Sobre o aplicativo</h2>
        <p style={s.p}>O Aprenda com a Fé é um aplicativo de leitura bíblica que oferece planos de leitura, contexto histórico e explicações de palavras em hebraico, grego e aramaico. O conteúdo é de natureza educacional.</p>

        <h2 style={s.h2}>2. Uso permitido</h2>
        <ul style={s.ul}>
          <li style={s.li}>Leitura pessoal e devocional da Bíblia</li>
          <li style={s.li}>Estudo individual ou em grupo (família, célula, comunidade)</li>
          <li style={s.li}>Acompanhar planos de leitura e registrar seu progresso</li>
        </ul>

        <h2 style={s.h2}>3. Uso não permitido</h2>
        <ul style={s.ul}>
          <li style={s.li}>Usar o aplicativo para fins comerciais sem autorização prévia</li>
          <li style={s.li}>Reproduzir, redistribuir ou vender o conteúdo do app</li>
          <li style={s.li}>Tentar acessar, modificar ou danificar a infraestrutura do aplicativo</li>
          <li style={s.li}>Criar contas falsas ou usar o app de forma prejudicial a outros usuários</li>
        </ul>

        <h2 style={s.h2}>4. Conta de usuário</h2>
        <p style={s.p}>Para sincronizar seu progresso entre dispositivos, você pode criar uma conta usando e-mail e senha ou login social. Você é responsável pela segurança das suas credenciais.</p>

        <h2 style={s.h2}>5. Conteúdo bíblico</h2>
        <p style={s.p}>O texto bíblico utilizado é de domínio público ou licenciado para uso. As explicações de palavras, comentários e notas são de autoria do Aprenda com a Fé e têm finalidade educacional.</p>

        <h2 style={s.h2}>6. Disponibilidade do serviço</h2>
        <p style={s.p}>Buscamos manter o aplicativo disponível de forma contínua, mas não garantimos funcionamento ininterrupto. Podemos realizar manutenções ou interromper o serviço a qualquer momento.</p>

        <h2 style={s.h2}>7. Limitação de responsabilidade</h2>
        <p style={s.p}>O Aprenda com a Fé é fornecido "no estado em que se encontra". Não nos responsabilizamos por danos decorrentes do uso ou impossibilidade de uso do aplicativo.</p>

        <h2 style={s.h2}>8. Propriedade intelectual</h2>
        <p style={s.p}>A marca, o logotipo, o design e o conteúdo original do Aprenda com a Fé são protegidos por direitos autorais. É vedado o uso sem autorização expressa por escrito.</p>

        <h2 style={s.h2}>9. Alterações nos termos</h2>
        <p style={s.p}>Podemos atualizar estes termos periodicamente. Quando houver mudanças relevantes, você será notificado por e-mail ou via notificação no app.</p>

        <h2 style={s.h2}>10. Rescisão</h2>
        <p style={s.p}>Você pode encerrar sua conta a qualquer momento pelo aplicativo ou pelo e-mail abaixo. Reservamo-nos o direito de encerrar contas que violem estes termos.</p>

        <h2 style={s.h2}>11. Legislação aplicável</h2>
        <p style={s.p}>Estes termos são regidos pelas leis brasileiras. Qualquer disputa será resolvida no foro da comarca de domicílio do usuário, conforme o Código de Defesa do Consumidor.</p>

        <h2 style={s.h2}>12. Contato</h2>
        <p style={s.p}>Dúvidas: <a href="mailto:contato@aprendacomafe.com.br" style={s.a}>contato@aprendacomafe.com.br</a></p>
      </main>
      <Footer />
    </>
  )
}
