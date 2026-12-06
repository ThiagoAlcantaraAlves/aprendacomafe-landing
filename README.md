# Landing Aprenda com a Fé

Página de divulgação do app Aprenda com a Fé (React + Vite).

## Como rodar

Pré-requisito: Node.js 18 ou superior.

```bash
npm install
npm run dev
```

O Vite mostra o endereço local no terminal (em geral `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

A pasta gerada é `dist/`.

## Variáveis de ambiente

Copie `.env.example` para `.env` e preencha o que estiver pronto. Valores vazios são o comportamento padrão seguro.

| Variável | O que faz |
| --- | --- |
| `VITE_APP_STORE_URL` | URL da App Store. Vazia: o botão mostra "Em breve" e leva à lista de espera. Preenchida: abre a loja em uma nova aba. |
| `VITE_PLAY_STORE_URL` | URL da Google Play. Mesma regra da App Store. |
| `VITE_META_PIXEL_ID` | ID do pixel da Meta. O script só carrega se este valor existir e for um ID numérico. |
| `VITE_GA4_ID` | ID do GA4 (formato `G-XXXXXXXX`). O script só carrega se este valor existir. |
| `VITE_WAITLIST_ENDPOINT` | URL que recebe o POST da lista de espera. Sem este valor, o formulário mostra um aviso e não finge sucesso. |

Ainda não existem pixel nem GA4 próprios do Aprenda com a Fé. Não use IDs de outros produtos. Quando esses IDs existirem, coloque-os nas variáveis e faça um novo build.

Eventos de medição (somente com os IDs preenchidos):

- `PageView` no carregamento e nas trocas de rota (`/`, `/privacidade`, `/termos`)
- `cta_click` no clique do botão "Começar pelo Gênesis"
- `Lead` (Meta) e `generate_lead` (GA4) no envio bem-sucedido da lista de espera

O POST da lista de espera envia JSON neste formato:

```json
{
  "email": "pessoa@email.com",
  "origem": "landing-aprendacomafe",
  "utm_source": "meta",
  "utm_medium": "cpc",
  "utm_campaign": "exemplo"
}
```

Os campos `utm_*` só entram no JSON se estiverem na URL da visita (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`). Não há segredo no front.

## Onde está publicada

Neste repositório não há CNAME, GitHub Pages, workflow de deploy nem homepage configurada no GitHub. Não foi possível confirmar que o código desta landing está publicado em algum endereço.

O que está no ar hoje, em projetos vizinhos (não é este repositório):

- O site do produto está em [https://aprendacomafe.app.br/](https://aprendacomafe.app.br/). O endereço [https://aprendacomafe.lovable.app/](https://aprendacomafe.lovable.app/) redireciona para esse domínio. É o projeto Lovable "Aprenda com a Fé", um app web mais completo (leitura no navegador, login e entrada pelo WhatsApp), com código diferente desta landing.
- O CRM está em [https://crm.aprendacomafe.app.br/](https://crm.aprendacomafe.app.br/).

## Lista de espera: destino

Foi feita uma inspeção somente leitura no CRM (`crm.aprendacomafe.app.br`, Supabase `rfbydcqcrbtigisktebb`) e no app (`aprendacomafe.app.br`, Supabase `eqdheywwqhygqnlptttd`). Não há um endpoint público confirmado para cadastro só com e-mail.

A função `receive-lead` do CRM exige telefone e um token secreto. Esse token não pode ir para o front. Por isso a landing usa `VITE_WAITLIST_ENDPOINT`. Enquanto a variável estiver vazia, o formulário avisa que a lista ainda não está recebendo cadastros.

## Páginas

- `/` home
- `/privacidade` política de privacidade
- `/termos` termos de uso
