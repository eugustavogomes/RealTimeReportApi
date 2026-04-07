# Meta Ads Dashboard

Dashboard para visualização em tempo real de campanhas Meta Ads.

## Estrutura

```
meta-dashboard/
├── api/
│   └── campaigns.js     # Serverless function (proxy para Meta API)
├── public/
│   └── index.html       # Dashboard do cliente
├── .env.example         # Modelo das variáveis de ambiente
├── .gitignore           # Garante que .env nunca vá pro Git
└── vercel.json          # Configuração do deploy
```

## Como fazer o deploy

### 1. Crie o repositório no GitHub

```bash
git init
git add .
git commit -m "feat: dashboard meta ads"
git remote add origin https://github.com/seu-usuario/meta-dashboard.git
git push -u origin main
```

### 2. Importe no Vercel

1. Acesse [vercel.com](https://vercel.com) e faça login com GitHub
2. Clique em **Add New Project**
3. Selecione o repositório `meta-dashboard`
4. Clique em **Deploy** (sem alterar nada)

### 3. Configure as variáveis de ambiente no Vercel

Após o deploy:

1. Vá em **Settings → Environment Variables**
2. Adicione as duas variáveis:

| Nome | Valor |
|------|-------|
| `META_ACCESS_TOKEN` | Seu token de acesso do Meta |
| `META_AD_ACCOUNT_ID` | `act_991279325276083` |

3. Clique em **Save** e depois em **Redeploy**

### 4. Pronto

O cliente acessa a URL gerada pelo Vercel (ex: `meta-dashboard-xyz.vercel.app`) e vê os dados em tempo real.

---

## Como renovar o token (a cada ~60 dias)

1. Acesse o [Graph API Explorer](https://developers.facebook.com/tools/explorer/)
2. Selecione seu app, gere um novo token com permissão `ads_read`
3. Converta para token de longa duração (opcional mas recomendado)
4. No Vercel: **Settings → Environment Variables → META_ACCESS_TOKEN → Edit**
5. Cole o novo token e clique em **Save → Redeploy**

---

## Variáveis de ambiente necessárias

| Variável | Descrição |
|----------|-----------|
| `META_ACCESS_TOKEN` | Token de acesso da Meta Marketing API |
| `META_AD_ACCOUNT_ID` | ID da conta de anúncios (formato `act_XXXXXXXXX`) |

> ⚠️ Nunca commite o arquivo `.env.local` no Git. O `.gitignore` já está configurado para ignorá-lo.