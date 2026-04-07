# Meta Ads Dashboard

Dashboard para monitoramento em tempo real de campanhas ativas no Meta Ads (Facebook/Instagram), com atualização sob demanda e filtros por período.

## Visão geral

A aplicação consome a **Meta Marketing API** via uma serverless function (proxy), exibe os dados em uma interface minimalista e responsiva, e pode ser acessada por qualquer pessoa com o link — sem necessidade de login ou instalação.

**Métricas exibidas por campanha:**
- Valor gasto, Impressões, Alcance, Cliques, CTR
- Leads captados e Custo por Lead (CPL)

**Sumário consolidado** com totais e CPL médio de todas as campanhas ativas.

**Filtros de período:** Hoje / Últimos 7 dias / Últimos 30 dias / Este mês

## Stack

| Camada | Tecnologia |
|---|---|
| Frontend | HTML, CSS e JavaScript puro (vanilla) |
| Backend | Node.js — Serverless Function (Vercel) |
| API externa | Meta Marketing API v19.0 |
| Deploy | Vercel |

## Arquitetura

```
meta-dashboard/
├── api/
│   └── campaigns.js     # Serverless function — proxy seguro para a Meta API
├── public/
│   └── index.html       # SPA com toda a lógica de UI e fetch
├── vercel.json          # Roteamento e configuração do deploy
└── .env.example         # Modelo das variáveis de ambiente necessárias
```

O frontend nunca expõe o token de acesso: todas as chamadas à Meta API passam pela serverless function, que lê as credenciais de variáveis de ambiente seguras no servidor.

## Variáveis de ambiente

| Variável | Descrição |
|---|---|
| `META_ACCESS_TOKEN` | Token de acesso da Meta Marketing API (permissão `ads_read`) |
| `META_AD_ACCOUNT_ID` | ID da conta de anúncios (formato `act_XXXXXXXXX`) |

## Como rodar localmente

```bash
npm i -g vercel
vercel dev
```

Crie um arquivo `.env` com base no `.env.example` antes de iniciar.

## Deploy

O projeto está configurado para deploy direto na Vercel. Basta importar o repositório, configurar as variáveis de ambiente em **Settings → Environment Variables** e fazer deploy.
